/**
 * Shinshu Solutions MCP Server
 * CF Worker — JSON-RPC 2.0 over HTTP (stateless)
 * Tools: page meta, site content blocks, site settings, site_pages visibility
 */

export interface Env {
  DB: D1Database;
  MCP_SECRET: string; // set via wrangler secret put MCP_SECRET
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
}

interface ToolDef {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

// ─── Tool Definitions ─────────────────────────────────────────────────────────

const TOOLS: ToolDef[] = [
  {
    name: "ss_list_pages",
    description: "List all pages in the Shinshu Solutions site. Returns id, slug, title, meta_description, meta_keywords for each page.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "ss_get_page",
    description: "Get full page details by slug, including all content blocks associated with the page.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Page slug, e.g. 'home', 'about', 'services'" },
      },
      required: ["slug"],
    },
  },
  {
    name: "ss_update_page_meta",
    description: "Update a page's metadata (title, meta_description, meta_keywords) by slug. Only provided fields are updated.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Page slug to update" },
        title: { type: "string", description: "New page title" },
        meta_description: { type: "string", description: "New meta description (160 chars max recommended)" },
        meta_keywords: { type: "string", description: "Comma-separated meta keywords" },
      },
      required: ["slug"],
    },
  },
  {
    name: "ss_list_content",
    description: "List all site_content rows, optionally filtered by page_slug or section. Returns id, page_slug, section, key, content_type, content, and sort_order.",
    inputSchema: {
      type: "object",
      properties: {
        page_slug: { type: "string", description: "Filter by page slug, e.g. 'home'" },
        section: { type: "string", description: "Filter by section name, e.g. 'hero', 'features'" },
      },
    },
  },
  {
    name: "ss_update_content",
    description: "Update a site_content block by its id. Provide the new content value. Use ss_list_content first to find the id.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "number", description: "Content block id from ss_list_content" },
        content: { type: "string", description: "New content value (text, HTML, or JSON depending on content_type)" },
      },
      required: ["id", "content"],
    },
  },
  {
    name: "ss_get_settings",
    description: "Get all site_settings key-value pairs. Common keys include site_name, tagline, contact_email, phone, address, social links.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "ss_update_setting",
    description: "Update a single site setting by key. Use ss_get_settings first to discover available keys.",
    inputSchema: {
      type: "object",
      properties: {
        key: { type: "string", description: "Setting key, e.g. 'contact_email', 'tagline'" },
        value: { type: "string", description: "New value for the setting" },
      },
      required: ["key", "value"],
    },
  },
  {
    name: "ss_list_site_pages",
    description: "List site_pages rows — page visibility, display order, and nav label config. Separate from the pages table.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "ss_update_site_page",
    description: "Update a site_page's visibility, sort_order, or nav_label by page_slug.",
    inputSchema: {
      type: "object",
      properties: {
        page_slug: { type: "string", description: "Page slug to update" },
        is_visible: { type: "boolean", description: "Whether the page appears in nav/site" },
        sort_order: { type: "number", description: "Display order (lower = first)" },
        nav_label: { type: "string", description: "Label shown in navigation" },
      },
      required: ["page_slug"],
    },
  },
  {
    name: "ss_schema_inspect",
    description: "Inspect the actual column names for any table. Useful for discovering the real schema before making edits. Pass table name: pages, site_content, site_settings, or site_pages.",
    inputSchema: {
      type: "object",
      properties: {
        table: {
          type: "string",
          enum: ["pages", "site_content", "site_settings", "site_pages"],
          description: "Table to inspect",
        },
      },
      required: ["table"],
    },
  },
];

// ─── Tool Handlers ─────────────────────────────────────────────────────────────

type ToolArgs = Record<string, unknown>;

async function runTool(name: string, args: ToolArgs, db: D1Database): Promise<unknown> {
  switch (name) {

    case "ss_list_pages": {
      const { results } = await db.prepare("SELECT id, slug, title, meta_description, meta_keywords FROM pages ORDER BY id").all();
      return { pages: results, count: results.length };
    }

    case "ss_get_page": {
      const slug = assertString(args.slug, "slug");
      const page = await db.prepare("SELECT * FROM pages WHERE slug = ?").bind(slug).first();
      if (!page) return { error: `No page found with slug '${slug}'` };

      // Try to join content — graceful if site_content doesn't have page_slug column
      let content: unknown[] = [];
      try {
        const { results } = await db
          .prepare("SELECT * FROM site_content WHERE page_slug = ? ORDER BY sort_order ASC, id ASC")
          .bind(slug)
          .all();
        content = results;
      } catch {
        try {
          // fallback: maybe it uses page_id
          const { results } = await db
            .prepare("SELECT * FROM site_content WHERE page_id = ? ORDER BY id ASC")
            .bind((page as Record<string, unknown>).id)
            .all();
          content = results;
        } catch {
          content = [];
        }
      }
      return { page, content, content_count: content.length };
    }

    case "ss_update_page_meta": {
      const slug = assertString(args.slug, "slug");
      const sets: string[] = [];
      const bindings: unknown[] = [];

      if (typeof args.title === "string") { sets.push("title = ?"); bindings.push(args.title); }
      if (typeof args.meta_description === "string") { sets.push("meta_description = ?"); bindings.push(args.meta_description); }
      if (typeof args.meta_keywords === "string") { sets.push("meta_keywords = ?"); bindings.push(args.meta_keywords); }

      if (sets.length === 0) return { error: "No fields provided to update. Provide title, meta_description, or meta_keywords." };

      sets.push("updated_at = datetime('now')");
      bindings.push(slug);

      const sql = `UPDATE pages SET ${sets.join(", ")} WHERE slug = ?`;
      const result = await db.prepare(sql).bind(...bindings).run();

      if (result.meta.changes === 0) return { error: `No page found with slug '${slug}'. Use ss_list_pages to see valid slugs.` };
      return { success: true, slug, updated_fields: sets.filter(s => !s.includes("updated_at")), changes: result.meta.changes };
    }

    case "ss_list_content": {
      const conditions: string[] = [];
      const bindings: unknown[] = [];

      if (typeof args.page_slug === "string") {
        // try page_slug column first; if missing, the catch below covers it
        conditions.push("page_slug = ?");
        bindings.push(args.page_slug);
      }
      if (typeof args.section === "string") {
        conditions.push("section = ?");
        bindings.push(args.section);
      }

      const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
      try {
        const { results } = await db
          .prepare(`SELECT * FROM site_content ${where} ORDER BY sort_order ASC, id ASC`)
          .bind(...bindings)
          .all();
        return { content: results, count: results.length };
      } catch (e) {
        return { error: `site_content query failed: ${(e as Error).message}. Try ss_schema_inspect to check columns.` };
      }
    }

    case "ss_update_content": {
      const id = assertNumber(args.id, "id");
      const content = assertString(args.content, "content");

      // try updated_at column, fall back if not present
      let result: D1Result;
      try {
        result = await db
          .prepare("UPDATE site_content SET content = ?, updated_at = datetime('now') WHERE id = ?")
          .bind(content, id)
          .run();
      } catch {
        result = await db
          .prepare("UPDATE site_content SET content = ? WHERE id = ?")
          .bind(content, id)
          .run();
      }

      if (result.meta.changes === 0) return { error: `No content block found with id ${id}. Use ss_list_content to find valid ids.` };
      return { success: true, id, changes: result.meta.changes };
    }

    case "ss_get_settings": {
      try {
        const { results } = await db.prepare("SELECT * FROM site_settings ORDER BY key").all();
        return { settings: results, count: results.length };
      } catch (e) {
        return { error: `site_settings query failed: ${(e as Error).message}` };
      }
    }

    case "ss_update_setting": {
      const key = assertString(args.key, "key");
      const value = assertString(args.value, "value");

      try {
        // upsert pattern
        const result = await db
          .prepare(`INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
                    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`)
          .bind(key, value)
          .run();
        return { success: true, key, value, changes: result.meta.changes };
      } catch {
        // fallback plain UPDATE
        const result = await db
          .prepare("UPDATE site_settings SET value = ? WHERE key = ?")
          .bind(value, key)
          .run();
        if (result.meta.changes === 0) return { error: `No setting with key '${key}'. Use ss_get_settings to see valid keys.` };
        return { success: true, key, value, changes: result.meta.changes };
      }
    }

    case "ss_list_site_pages": {
      try {
        const { results } = await db.prepare("SELECT * FROM site_pages ORDER BY sort_order ASC, id ASC").all();
        return { site_pages: results, count: results.length };
      } catch (e) {
        return { error: `site_pages query failed: ${(e as Error).message}` };
      }
    }

    case "ss_update_site_page": {
      const pageSlug = assertString(args.page_slug, "page_slug");
      const sets: string[] = [];
      const bindings: unknown[] = [];

      if (typeof args.is_visible === "boolean") { sets.push("is_visible = ?"); bindings.push(args.is_visible ? 1 : 0); }
      if (typeof args.sort_order === "number") { sets.push("sort_order = ?"); bindings.push(args.sort_order); }
      if (typeof args.nav_label === "string") { sets.push("nav_label = ?"); bindings.push(args.nav_label); }

      if (sets.length === 0) return { error: "No fields to update. Provide is_visible, sort_order, or nav_label." };

      bindings.push(pageSlug);
      const sql = `UPDATE site_pages SET ${sets.join(", ")} WHERE page_slug = ?`;
      try {
        const result = await db.prepare(sql).bind(...bindings).run();
        if (result.meta.changes === 0) return { error: `No site_page found with page_slug '${pageSlug}'.` };
        return { success: true, page_slug: pageSlug, changes: result.meta.changes };
      } catch (e) {
        return { error: `Update failed: ${(e as Error).message}. Try ss_schema_inspect on site_pages to check column names.` };
      }
    }

    case "ss_schema_inspect": {
      const table = assertString(args.table, "table");
      const allowed = ["pages", "site_content", "site_settings", "site_pages"];
      if (!allowed.includes(table)) return { error: `Table must be one of: ${allowed.join(", ")}` };
      const { results } = await db.prepare(`PRAGMA table_info(${table})`).all();
      return { table, columns: results };
    }

    default:
      throw { code: -32601, message: `Unknown tool: ${name}` };
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function assertString(val: unknown, field: string): string {
  if (typeof val !== "string" || val.trim() === "") throw { code: -32602, message: `'${field}' must be a non-empty string` };
  return val;
}

function assertNumber(val: unknown, field: string): number {
  if (typeof val !== "number") throw { code: -32602, message: `'${field}' must be a number` };
  return val;
}

function jsonRpcError(id: string | number | null, code: number, message: string): JsonRpcResponse {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function jsonRpcOk(id: string | number | null, result: unknown): JsonRpcResponse {
  return { jsonrpc: "2.0", id, result };
}

// ─── MCP Protocol Handler ──────────────────────────────────────────────────────

async function handleMcp(req: JsonRpcRequest, db: D1Database): Promise<JsonRpcResponse> {
  const { id, method, params } = req;

  if (method === "initialize") {
    return jsonRpcOk(id, {
      protocolVersion: "2024-11-05",
      serverInfo: { name: "shinshu-solutions-mcp", version: "1.0.0" },
      capabilities: { tools: {} },
    });
  }

  if (method === "tools/list") {
    return jsonRpcOk(id, { tools: TOOLS });
  }

  if (method === "tools/call") {
    const p = (params ?? {}) as Record<string, unknown>;
    const toolName = p.name as string;
    const toolArgs = (p.arguments ?? {}) as Record<string, unknown>;

    try {
      const result = await runTool(toolName, toolArgs, db);
      return jsonRpcOk(id, {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      });
    } catch (e: unknown) {
      const err = e as { code?: number; message?: string };
      const msg = err.message ?? String(e);
      return jsonRpcOk(id, {
        content: [{ type: "text", text: `Error: ${msg}` }],
        isError: true,
      });
    }
  }

  if (method === "notifications/initialized") {
    return jsonRpcOk(id, {});
  }

  return jsonRpcError(id ?? null, -32601, `Method not found: ${method}`);
}

// ─── Worker Entry ─────────────────────────────────────────────────────────────

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      });
    }

    // Health check
    if (url.pathname === "/health" && request.method === "GET") {
      return Response.json({ status: "ok", server: "shinshu-solutions-mcp" });
    }

    // Only handle POST /mcp
    if (url.pathname !== "/mcp" || request.method !== "POST") {
      return new Response("Not Found", { status: 404 });
    }

    // Auth check — bearer token must match MCP_SECRET
    const auth = request.headers.get("Authorization") ?? "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (env.MCP_SECRET && token !== env.MCP_SECRET) {
      return new Response(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32001, message: "Unauthorized" } }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    let body: JsonRpcRequest;
    try {
      body = await request.json() as JsonRpcRequest;
    } catch {
      return Response.json(jsonRpcError(null, -32700, "Parse error"), { status: 400 });
    }

    const response = await handleMcp(body, env.DB);

    return new Response(JSON.stringify(response), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
};
