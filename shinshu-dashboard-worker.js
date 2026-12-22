--31a1538a505b33aa980a6819815626f006d085515b74c6ac3b011a95b7d5
Content-Disposition: form-data; name="dashboard-worker.js"

var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var isWorkerdProcessV2 = globalThis.Cloudflare.compatibilityFlags.enable_nodejs_process_v2;
var unenvProcess = new Process({
  env: globalProcess.env,
  // `hrtime` is only available from workerd process v2
  hrtime: isWorkerdProcessV2 ? workerdProcess.hrtime : hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  // Always implemented by workerd
  env,
  // Only implemented in workerd v2
  hrtime: hrtime3,
  // Always implemented by workerd
  nextTick
} = unenvProcess;
var {
  _channel,
  _disconnect,
  _events,
  _eventsCount,
  _handleQueue,
  _maxListeners,
  _pendingMessage,
  _send,
  assert,
  disconnect,
  mainModule
} = unenvProcess;
var {
  // @ts-expect-error `_debugEnd` is missing typings
  _debugEnd,
  // @ts-expect-error `_debugProcess` is missing typings
  _debugProcess,
  // @ts-expect-error `_exiting` is missing typings
  _exiting,
  // @ts-expect-error `_fatalException` is missing typings
  _fatalException,
  // @ts-expect-error `_getActiveHandles` is missing typings
  _getActiveHandles,
  // @ts-expect-error `_getActiveRequests` is missing typings
  _getActiveRequests,
  // @ts-expect-error `_kill` is missing typings
  _kill,
  // @ts-expect-error `_linkedBinding` is missing typings
  _linkedBinding,
  // @ts-expect-error `_preload_modules` is missing typings
  _preload_modules,
  // @ts-expect-error `_rawDebug` is missing typings
  _rawDebug,
  // @ts-expect-error `_startProfilerIdleNotifier` is missing typings
  _startProfilerIdleNotifier,
  // @ts-expect-error `_stopProfilerIdleNotifier` is missing typings
  _stopProfilerIdleNotifier,
  // @ts-expect-error `_tickCallback` is missing typings
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  availableMemory,
  // @ts-expect-error `binding` is missing typings
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  // @ts-expect-error `domain` is missing typings
  domain,
  emit,
  emitWarning,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  // @ts-expect-error `initgroups` is missing typings
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  memoryUsage,
  // @ts-expect-error `moduleLoadList` is missing typings
  moduleLoadList,
  off,
  on,
  once,
  // @ts-expect-error `openStdin` is missing typings
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  // @ts-expect-error `reallyExit` is missing typings
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = isWorkerdProcessV2 ? workerdProcess : unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// ../../.nvm/versions/node/v20.19.6/lib/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// src/dashboard-worker.js
var ASSET_MIME = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "application/javascript; charset=utf-8",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  ico: "image/x-icon",
  svg: "image/svg+xml",
  json: "application/json",
  woff2: "font/woff2"
};
var EDITABLE_SCHEMA = {
  "index.html": [
    { id: "hero_title", label: "Hero Headline", type: "text", selector: 'data-editable="hero_title"' },
    { id: "hero_subtitle", label: "Hero Description", type: "textarea", selector: 'data-editable="hero_subtitle"' },
    { id: "hero_image", label: "Hero Image URL", type: "image", selector: 'data-editable="hero_image"', attr: "src" }
  ],
  "about.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "page_subtitle", label: "Subtitle / Tagline", type: "textarea", selector: 'data-editable="page_subtitle"' },
    { id: "hero_image", label: "Hero / Header Image", type: "image", selector: 'data-editable="hero_image"', attr: "src" },
    { id: "main_content", label: "Main Content", type: "textarea", selector: 'data-editable="main_content"' }
  ],
  "services.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "page_subtitle", label: "Subtitle", type: "textarea", selector: 'data-editable="page_subtitle"' },
    { id: "hero_image", label: "Hero Image", type: "image", selector: 'data-editable="hero_image"', attr: "src" },
    { id: "main_content", label: "Intro Content", type: "textarea", selector: 'data-editable="main_content"' }
  ],
  "contact.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "page_subtitle", label: "Subtitle", type: "textarea", selector: 'data-editable="page_subtitle"' },
    { id: "contact_email", label: "Contact Email", type: "text", selector: 'data-editable="contact_email"' },
    { id: "contact_phone", label: "Contact Phone", type: "text", selector: 'data-editable="contact_phone"' },
    { id: "contact_location", label: "Location", type: "text", selector: 'data-editable="contact_location"' },
    { id: "contact_areas", label: "Service Areas", type: "text", selector: 'data-editable="contact_areas"' }
  ],
  "login.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "page_subtitle", label: "Subtitle", type: "textarea", selector: 'data-editable="page_subtitle"' },
    { id: "hero_image", label: "Background Image", type: "image", selector: 'data-editable="hero_image"', attr: "src" }
  ],
  "gallery.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "page_subtitle", label: "Subtitle / Tagline", type: "textarea", selector: 'data-editable="page_subtitle"' },
    { id: "meta_description", label: "Meta Description", type: "textarea", selector: 'data-editable="meta_description"' }
  ],
  "terms.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "main_content", label: "Main Content", type: "textarea", selector: 'data-editable="main_content"' }
  ],
  "privacy.html": [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "main_content", label: "Main Content", type: "textarea", selector: 'data-editable="main_content"' }
  ]
};
function getSchemaForPage(name) {
  return EDITABLE_SCHEMA[name] || [
    { id: "page_title", label: "Page Title", type: "text", selector: 'data-editable="page_title"' },
    { id: "main_content", label: "Main Content", type: "textarea", selector: 'data-editable="main_content"' }
  ];
}
__name(getSchemaForPage, "getSchemaForPage");
function getMime(path) {
  const ext = (path.split(".").pop() || "").toLowerCase();
  return ASSET_MIME[ext] || "application/octet-stream";
}
__name(getMime, "getMime");
async function serveFromR2(bucket, path) {
  const key = path.startsWith("/") ? path.slice(1) : path;
  if (!key) return null;
  const obj = await bucket.get(key);
  if (!obj) return null;
  const body = await obj.arrayBuffer();
  return new Response(body, {
    headers: {
      "Content-Type": getMime(path),
      "Cache-Control": "no-cache, max-age=0"
      // Dashboard: updates must show immediately
    }
  });
}
__name(serveFromR2, "serveFromR2");
function jsonResponse(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      ...headers
    }
  });
}
__name(jsonResponse, "jsonResponse");
async function handleAuthCheck(request, env2) {
  const cookies = request.headers.get("Cookie") || "";
  const sessionMatch = cookies.match(/session_id=([^;]+)/);
  if (!sessionMatch) {
    return jsonResponse({ authenticated: false }, 401);
  }
  const sessionId = sessionMatch[1];
  try {
    const session = await env2.DB.prepare(
      "SELECT s.*, u.email, u.name, u.role FROM sessions s JOIN users u ON s.user_id = u.id WHERE s.id = ? AND s.expires_at > ?"
    ).bind(sessionId, Date.now()).first();
    if (!session) {
      return jsonResponse({ authenticated: false }, 401);
    }
    return jsonResponse({
      authenticated: true,
      user: { id: session.user_id, email: session.email, name: session.name, role: session.role }
    });
  } catch (e) {
    console.error("Auth check error:", e);
    return jsonResponse({ authenticated: false, error: e.message }, 401);
  }
}
__name(handleAuthCheck, "handleAuthCheck");
async function handleOAuthInit(request, env2) {
  const url = new URL(request.url);
  const clientId = env2.GOOGLE_OAUTH_CLIENT_ID;
  if (!clientId) {
    console.error("OAuth client ID not configured");
    return jsonResponse({ error: "OAuth not configured" }, 500);
  }
  const redirectUri = `${url.origin}/api/auth/google/callback`;
  const state = crypto.randomUUID();
  const oauthUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  oauthUrl.searchParams.set("client_id", clientId);
  oauthUrl.searchParams.set("redirect_uri", redirectUri);
  oauthUrl.searchParams.set("response_type", "code");
  oauthUrl.searchParams.set("scope", "openid email profile");
  oauthUrl.searchParams.set("state", state);
  oauthUrl.searchParams.set("access_type", "offline");
  oauthUrl.searchParams.set("prompt", "consent");
  return new Response(null, {
    status: 302,
    headers: {
      "Location": oauthUrl.toString(),
      "Set-Cookie": `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`
    }
  });
}
__name(handleOAuthInit, "handleOAuthInit");
async function handleOAuthCallback(request, env2) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");
  if (error) {
    return Response.redirect(`${url.origin}/login?error=${encodeURIComponent(error)}`, 302);
  }
  if (!code) {
    return Response.redirect(`${url.origin}/login?error=missing_code`, 302);
  }
  if (!env2.GOOGLE_OAUTH_CLIENT_ID || !env2.GOOGLE_OAUTH_CLIENT_SECRET) {
    return Response.redirect(`${url.origin}/login?error=oauth_not_configured`, 302);
  }
  const redirectUri = `${url.origin}/api/auth/google/callback`;
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: env2.GOOGLE_OAUTH_CLIENT_ID,
        client_secret: env2.GOOGLE_OAUTH_CLIENT_SECRET,
        redirect_uri: redirectUri,
        grant_type: "authorization_code"
      })
    });
    if (!tokenRes.ok) {
      const errText = await tokenRes.text();
      console.error("Token exchange failed:", errText);
      return Response.redirect(`${url.origin}/login?error=token_exchange_failed`, 302);
    }
    const tokens = await tokenRes.json();
    if (!tokens.access_token) {
      return Response.redirect(`${url.origin}/login?error=no_access_token`, 302);
    }
    const userRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { "Authorization": `Bearer ${tokens.access_token}` }
    });
    if (!userRes.ok) {
      return Response.redirect(`${url.origin}/login?error=user_info_failed`, 302);
    }
    const user = await userRes.json();
    if (!user.email) {
      return Response.redirect(`${url.origin}/login?error=no_email`, 302);
    }
    await env2.DB.prepare(`
      INSERT INTO users (email, name, oauth_provider, password_hash, role, created_at, updated_at)
      VALUES (?, ?, 'google', 'oauth-google-user', 'admin', ?, ?)
      ON CONFLICT(email) DO UPDATE SET name = excluded.name, updated_at = excluded.updated_at
    `).bind(user.email, user.name || user.email.split("@")[0], Date.now(), Date.now()).run();
    const dbUser = await env2.DB.prepare("SELECT id FROM users WHERE email = ?").bind(user.email).first();
    if (!dbUser) {
      return Response.redirect(`${url.origin}/login?error=user_creation_failed`, 302);
    }
    const sessionId = crypto.randomUUID();
    const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1e3;
    await env2.DB.prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)").bind(sessionId, dbUser.id, expiresAt).run();
    return new Response(null, {
      status: 302,
      headers: {
        "Location": url.origin + "/",
        "Set-Cookie": `session_id=${sessionId}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`
      }
    });
  } catch (e) {
    console.error("OAuth callback error:", e);
    return Response.redirect(`${url.origin}/login?error=internal_error`, 302);
  }
}
__name(handleOAuthCallback, "handleOAuthCallback");
async function handleEmailLogin(request, env2) {
  try {
    let email, password;
    const ct = request.headers.get("Content-Type") || "";
    if (ct.includes("application/json")) {
      const body = await request.json();
      email = body.email;
      password = body.password;
    } else {
      const form = await request.formData();
      email = form.get("email") || "";
      password = form.get("password") || "";
    }
    if (!email || !password) {
      return jsonResponse({ success: false, error: "Email and password required" }, 400);
    }
    const user = await env2.DB.prepare("SELECT id, email, password_hash FROM users WHERE email = ?").bind(email).first();
    if (!user || !user.password_hash || user.password_hash === "oauth-google-user") {
      return jsonResponse({ success: false, error: "Invalid email or password" }, 401);
    }
    const hashHex = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)).then((b) => Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join(""));
    if (hashHex !== user.password_hash) {
      return jsonResponse({ success: false, error: "Invalid email or password" }, 401);
    }
    const sessionId = crypto.randomUUID();
    const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1e3;
    await env2.DB.prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)").bind(sessionId, user.id, expiresAt).run();
    const origin = request.headers.get("Origin") || "";
    const allowOrigin = origin === "https://shinshusolutions.com" || origin === "https://www.shinshusolutions.com" ? origin : "*";
    const acceptHeader = request.headers.get("Accept") || "";
    if (acceptHeader.includes("application/json") || request.headers.get("Content-Type")?.includes("application/json")) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": allowOrigin,
          "Access-Control-Allow-Credentials": "true",
          "Set-Cookie": `session_id=${sessionId}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`
        }
      });
    }
    return new Response(null, {
      status: 302,
      headers: {
        "Location": new URL(request.url).origin + "/",
        "Set-Cookie": `session_id=${sessionId}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`
      }
    });
  } catch (e) {
    return jsonResponse({ success: false, error: e.message }, 500);
  }
}
__name(handleEmailLogin, "handleEmailLogin");
async function handleLogout(request, env2) {
  const url = new URL(request.url);
  const cookies = request.headers.get("Cookie") || "";
  const sessionMatch = cookies.match(/session_id=([^;]+)/);
  if (sessionMatch) {
    try {
      await env2.DB.prepare("DELETE FROM sessions WHERE id = ?").bind(sessionMatch[1]).run();
    } catch (e) {
    }
  }
  return new Response(null, {
    status: 302,
    headers: {
      "Location": url.origin + "/login",
      "Set-Cookie": "session_id=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0"
    }
  });
}
__name(handleLogout, "handleLogout");
function extractEditable(html, schema) {
  const values = {};
  for (const field of schema) {
    if (field.attr) {
      const re = new RegExp(`<[^>]+${field.selector}[^>]+${field.attr}=["']([^"']*)["']`, "i");
      const m = html.match(re);
      values[field.id] = m ? m[1] : "";
    } else {
      const tagRe = new RegExp(`<([a-zA-Z0-9]+)[^>]*${field.selector}[^>]*>([\\s\\S]*?)</\\1>`, "i");
      const m = html.match(tagRe);
      values[field.id] = m ? m[2].replace(/^\s+|\s+$/g, "") : "";
    }
  }
  return values;
}
__name(extractEditable, "extractEditable");
function applyEditable(html, schema, values) {
  let out = html;
  for (const field of schema) {
    const val = values[field.id] || "";
    if (field.attr) {
      const re = new RegExp(`(<[^>]+${field.selector}[^>]+${field.attr}=)(["'])([^"']*)\\2`, "i");
      out = out.replace(re, `$1$2${val.replace(/\\/g, "\\\\").replace(/"/g, "&quot;")}$2`);
    } else {
      const tagRe = new RegExp(`(<([a-zA-Z0-9]+)[^>]*${field.selector}[^>]*>)([\\s\\S]*?)(</\\2>)`, "i");
      out = out.replace(tagRe, (_, open, tag, __, close) => open + val + close);
    }
  }
  return out;
}
__name(applyEditable, "applyEditable");
var dashboard_worker_default = {
  async fetch(request, env2, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (path.startsWith("/api/")) {
      if (request.method === "OPTIONS") {
        const origin = request.headers.get("Origin") || url.origin;
        const allowOrigin = origin.includes("shinshusolutions.com") ? origin : url.origin;
        return new Response(null, {
          headers: {
            "Access-Control-Allow-Origin": allowOrigin,
            "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Credentials": "true"
          }
        });
      }
      if (path === "/api/auth/check" || path === "/api/auth/check/") {
        return await handleAuthCheck(request, env2);
      }
      if (path === "/api/auth/google" || path === "/api/auth/google/") {
        return await handleOAuthInit(request, env2);
      }
      if (path === "/api/auth/google/callback" || path === "/api/auth/callback") {
        return await handleOAuthCallback(request, env2);
      }
      if ((path === "/api/auth/login" || path === "/api/auth/login/") && request.method === "POST" && env2.DB) {
        return await handleEmailLogin(request, env2);
      }
      if (path === "/api/auth/logout") {
        return await handleLogout(request, env2);
      }
      if (path === "/api/clients" && request.method === "GET" && env2.DB) {
        try {
          const r = await env2.DB.prepare("SELECT * FROM clients ORDER BY created_at DESC LIMIT 100").all();
          return jsonResponse({ success: true, data: r.results || [] });
        } catch (e) {
          return jsonResponse({ success: true, data: [] });
        }
      }
      if (path === "/api/clients" && request.method === "POST" && env2.DB) {
        try {
          const { name, email, country, status, phone, notes } = await request.json();
          if (!name || !email) return jsonResponse({ success: false, error: "Name and email required" }, 400);
          const res2 = await env2.DB.prepare(
            "INSERT INTO clients (name, email, country, status, phone, notes) VALUES (?, ?, ?, ?, ?, ?)"
          ).bind(name, email, country || null, status || "active", phone || null, notes || null).run();
          return jsonResponse({ success: true, data: { id: res2.meta.last_row_id, name, email } });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if (path.startsWith("/api/clients/") && env2.DB) {
        const id = path.replace("/api/clients/", "").replace(/\/$/, "");
        if (request.method === "PUT") {
          try {
            const { name, email, country, status, phone, notes } = await request.json();
            await env2.DB.prepare(
              'UPDATE clients SET name=?, email=?, country=?, status=?, phone=?, notes=?, updated_at=strftime("%s","now") WHERE id=?'
            ).bind(name, email, country || null, status || "active", phone || null, notes || null, id).run();
            return jsonResponse({ success: true });
          } catch (e) {
            return jsonResponse({ success: false, error: e.message }, 500);
          }
        }
        if (request.method === "DELETE") {
          try {
            await env2.DB.prepare("DELETE FROM clients WHERE id=?").bind(id).run();
            return jsonResponse({ success: true });
          } catch (e) {
            return jsonResponse({ success: false, error: e.message }, 500);
          }
        }
      }
      if (path === "/api/properties" && request.method === "GET" && env2.DB) {
        try {
          const r = await env2.DB.prepare("SELECT * FROM properties ORDER BY created_at DESC LIMIT 100").all();
          return jsonResponse({ success: true, data: r.results || [] });
        } catch (e) {
          return jsonResponse({ success: true, data: [] });
        }
      }
      if (path === "/api/properties" && request.method === "POST" && env2.DB) {
        try {
          const { name, address, city, property_type, status, price, notes } = await request.json();
          if (!name || !address) return jsonResponse({ success: false, error: "Name and address required" }, 400);
          const res2 = await env2.DB.prepare(
            "INSERT INTO properties (name, address, city, property_type, status, price, notes) VALUES (?, ?, ?, ?, ?, ?, ?)"
          ).bind(name, address, city || null, property_type || null, status || "available", price || null, notes || null).run();
          return jsonResponse({ success: true, data: { id: res2.meta.last_row_id, name, address } });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if (path.startsWith("/api/properties/") && env2.DB) {
        const id = path.replace("/api/properties/", "").replace(/\/$/, "");
        if (request.method === "PUT") {
          try {
            const { name, address, city, property_type, status, price, notes } = await request.json();
            await env2.DB.prepare(
              'UPDATE properties SET name=?, address=?, city=?, property_type=?, status=?, price=?, notes=?, updated_at=strftime("%s","now") WHERE id=?'
            ).bind(name, address, city || null, property_type || null, status || "available", price || null, notes || null, id).run();
            return jsonResponse({ success: true });
          } catch (e) {
            return jsonResponse({ success: false, error: e.message }, 500);
          }
        }
        if (request.method === "DELETE") {
          try {
            await env2.DB.prepare("DELETE FROM properties WHERE id=?").bind(id).run();
            return jsonResponse({ success: true });
          } catch (e) {
            return jsonResponse({ success: false, error: e.message }, 500);
          }
        }
      }
      if (path === "/api/projects" && request.method === "GET" && env2.DB) {
        try {
          const r = await env2.DB.prepare("SELECT * FROM projects ORDER BY created_at DESC LIMIT 100").all();
          return jsonResponse({ success: true, data: r.results || [] });
        } catch (e) {
          return jsonResponse({ success: true, data: [] });
        }
      }
      if (path === "/api/projects" && request.method === "POST" && env2.DB) {
        try {
          const { name, project_type, status, budget, client_id, property_id, notes } = await request.json();
          if (!name || !project_type) return jsonResponse({ success: false, error: "Name and type required" }, 400);
          const res2 = await env2.DB.prepare(
            "INSERT INTO projects (name, project_type, status, budget, client_id, property_id, notes) VALUES (?, ?, ?, ?, ?, ?, ?)"
          ).bind(name, project_type, status || "planning", budget || null, client_id || null, property_id || null, notes || null).run();
          return jsonResponse({ success: true, data: { id: res2.meta.last_row_id, name } });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if (path.startsWith("/api/projects/") && env2.DB) {
        const id = path.replace("/api/projects/", "").replace(/\/$/, "");
        if (request.method === "PUT") {
          try {
            const { name, project_type, status, budget, client_id, property_id, notes } = await request.json();
            await env2.DB.prepare(
              'UPDATE projects SET name=?, project_type=?, status=?, budget=?, client_id=?, property_id=?, notes=?, updated_at=strftime("%s","now") WHERE id=?'
            ).bind(name, project_type, status || "planning", budget || null, client_id || null, property_id || null, notes || null, id).run();
            return jsonResponse({ success: true });
          } catch (e) {
            return jsonResponse({ success: false, error: e.message }, 500);
          }
        }
        if (request.method === "DELETE") {
          try {
            await env2.DB.prepare("DELETE FROM projects WHERE id=?").bind(id).run();
            return jsonResponse({ success: true });
          } catch (e) {
            return jsonResponse({ success: false, error: e.message }, 500);
          }
        }
      }
      if (path === "/api/site/pages" || path === "/api/site/pages/") {
        let pages = [
          { id: "index.html", name: "Home", path: "/", visible: true, sort_order: 0 },
          { id: "about.html", name: "About", path: "/about", visible: true, sort_order: 1 },
          { id: "services.html", name: "Services", path: "/services", visible: true, sort_order: 2 },
          { id: "contact.html", name: "Contact", path: "/contact", visible: true, sort_order: 3 },
          { id: "gallery.html", name: "Gallery", path: "/gallery", visible: true, sort_order: 4 },
          { id: "login.html", name: "Login", path: "/login", visible: true, sort_order: 5 },
          { id: "terms.html", name: "Terms", path: "/terms", visible: true, sort_order: 6 },
          { id: "privacy.html", name: "Privacy", path: "/privacy", visible: true, sort_order: 7 }
        ];
        if (env2.SITE) {
          try {
            const list = await env2.SITE.list({ limit: 200 });
            const htmlKeys = (list.objects || []).filter((o) => o.key.endsWith(".html") && !o.key.includes("/") && !o.key.startsWith("dashboard-") && o.key !== "index.html.backup").map((o) => o.key);
            const byId = {};
            pages.forEach((p) => {
              byId[p.id] = { ...p };
            });
            htmlKeys.forEach((k, i) => {
              if (!byId[k]) byId[k] = {
                id: k,
                name: k.replace(".html", "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
                path: "/" + k.replace(".html", ""),
                visible: true,
                sort_order: 50 + i
              };
            });
            pages = Object.values(byId);
          } catch (e) {
          }
        }
        if (env2.DB) {
          try {
            const rows = await env2.DB.prepare("SELECT file_name as id, display_name as name, path, visible, sort_order FROM site_pages ORDER BY sort_order").all();
            if (rows.results?.length) {
              const byId = {};
              pages.forEach((p) => {
                byId[p.id] = { ...p };
              });
              rows.results.forEach((r) => {
                byId[r.id] = {
                  id: r.id,
                  name: r.name || r.id.replace(".html", ""),
                  path: r.path || "/" + r.id.replace(".html", ""),
                  visible: r.visible !== 0,
                  sort_order: r.sort_order ?? 99
                };
              });
              pages = Object.values(byId);
            }
          } catch (e) {
          }
        }
        const CORE_PAGES = [
          { id: "index.html", name: "Home", path: "/", visible: true, sort_order: 0 },
          { id: "about.html", name: "About", path: "/about", visible: true, sort_order: 1 },
          { id: "services.html", name: "Services", path: "/services", visible: true, sort_order: 2 },
          { id: "contact.html", name: "Contact", path: "/contact", visible: true, sort_order: 3 },
          { id: "gallery.html", name: "Gallery", path: "/gallery", visible: true, sort_order: 4 },
          { id: "login.html", name: "Login", path: "/login", visible: true, sort_order: 5 },
          { id: "terms.html", name: "Terms", path: "/terms", visible: true, sort_order: 6 },
          { id: "privacy.html", name: "Privacy", path: "/privacy", visible: true, sort_order: 7 }
        ];
        const byIdFinal = {};
        CORE_PAGES.forEach((p) => {
          byIdFinal[p.id] = { ...p };
        });
        pages.forEach((p) => {
          byIdFinal[p.id] = { ...byIdFinal[p.id], ...p };
        });
        pages = Object.values(byIdFinal).sort((a, b) => (a.sort_order || 99) - (b.sort_order || 99));
        return jsonResponse({ success: true, pages });
      }
      if ((path === "/api/site/pages/scan" || path === "/api/site/pages/scan/") && env2.SITE) {
        try {
          const list = await env2.SITE.list({ limit: 200 });
          const htmlKeys = (list.objects || []).filter((o) => o.key.endsWith(".html") && !o.key.includes("/") && o.key !== "index.html.backup").map((o) => o.key);
          const known = /* @__PURE__ */ new Set(["index.html", "about.html", "services.html", "contact.html", "gallery.html", "login.html", "terms.html", "privacy.html"]);
          const discovered = htmlKeys.filter((k) => !known.has(k)).map((k) => ({
            id: k,
            name: k.replace(".html", "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
            path: "/" + k.replace(".html", ""),
            visible: true,
            sort_order: 99
          }));
          let pages = [
            { id: "index.html", name: "Home", path: "/", visible: true, sort_order: 0 },
            { id: "about.html", name: "About", path: "/about", visible: true, sort_order: 1 },
            { id: "services.html", name: "Services", path: "/services", visible: true, sort_order: 2 },
            { id: "contact.html", name: "Contact", path: "/contact", visible: true, sort_order: 3 },
            { id: "gallery.html", name: "Gallery", path: "/gallery", visible: true, sort_order: 4 },
            { id: "login.html", name: "Login", path: "/login", visible: true, sort_order: 5 },
            { id: "terms.html", name: "Terms", path: "/terms", visible: true, sort_order: 6 },
            { id: "privacy.html", name: "Privacy", path: "/privacy", visible: true, sort_order: 7 }
          ];
          discovered.forEach((d) => {
            if (!pages.find((p) => p.id === d.id)) pages.push(d);
          });
          if (env2.DB) {
            const rows = await env2.DB.prepare("SELECT file_name as id, display_name as name, path, visible, sort_order FROM site_pages").all();
            if (rows.results?.length) {
              const byId = {};
              pages.forEach((p) => {
                byId[p.id] = { ...p };
              });
              rows.results.forEach((r) => {
                byId[r.id] = { id: r.id, name: r.name || r.id.replace(".html", ""), path: r.path || "/" + r.id.replace(".html", ""), visible: r.visible !== 0, sort_order: r.sort_order ?? 99 };
              });
              pages = Object.values(byId).sort((a, b) => (a.sort_order || 99) - (b.sort_order || 99));
            }
          }
          return jsonResponse({ success: true, pages, discovered: discovered.map((d) => d.id) });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if ((path === "/api/site/pages" || path === "/api/site/pages/") && request.method === "PATCH" && env2.DB) {
        try {
          const body = await request.json();
          const { id, visible, display_name, path: pagePath, sort_order } = body;
          if (!id) return jsonResponse({ success: false, error: "Page id required" }, 400);
          const vis = visible !== false ? 1 : 0;
          const disp = display_name || id.replace(".html", "");
          const pth = pagePath || "/" + id.replace(".html", "");
          const ord = sort_order ?? 99;
          await env2.DB.prepare(`
            INSERT INTO site_pages (file_name, display_name, path, visible, sort_order) VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(file_name) DO UPDATE SET display_name = excluded.display_name, path = excluded.path, visible = excluded.visible, sort_order = excluded.sort_order
          `).bind(id, disp, pth, vis, ord).run();
          return jsonResponse({ success: true });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if ((path === "/api/site/pages" || path === "/api/site/pages/") && request.method === "DELETE" && env2.DB) {
        try {
          const url2 = new URL(request.url);
          const id = url2.searchParams.get("id");
          if (!id) return jsonResponse({ success: false, error: "Page id required" }, 400);
          await env2.DB.prepare("INSERT INTO site_pages (file_name, display_name, path, visible, sort_order) VALUES (?, ?, ?, 0, 99) ON CONFLICT(file_name) DO UPDATE SET visible = 0").bind(id, id.replace(".html", ""), "/" + id.replace(".html", "")).run();
          return jsonResponse({ success: true });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if ((path === "/api/site/page/init" || path === "/api/site/page/init/") && request.method === "POST" && env2.SITE) {
        try {
          const { page } = await request.json();
          const name = page || "index.html";
          const schema = getSchemaForPage(name);
          const obj = await env2.SITE.get(name);
          if (!obj) return jsonResponse({ success: false, error: "Page not found in storage" }, 404);
          let html = await obj.text();
          const initTags = { text: ["h1", "h2", "h3"], textarea: ["p", "div"], image: ["img"] };
          for (const field of schema) {
            const tags = field.attr === "src" ? ["img"] : initTags[field.type] || ["p", "div"];
            for (const tag of tags) {
              const re = new RegExp(`<(${tag})(\\s[^>]*?)?>`, "i");
              const m = html.match(re);
              if (m && !m[0].includes("data-editable")) {
                const insert = m[2] ? ` ${m[2].trim()} data-editable="${field.id}"` : ` data-editable="${field.id}"`;
                html = html.replace(m[0], `<${tag}${insert}>`);
                break;
              }
            }
          }
          await env2.SITE.put(name, html, { httpMetadata: { contentType: "text/html; charset=utf-8" } });
          return jsonResponse({ success: true, message: "Page initialized for editing" });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if ((path === "/api/site/page" || path === "/api/site/page/") && env2.SITE) {
        const name = url.searchParams.get("name") || "index.html";
        const obj = await env2.SITE.get(name);
        if (!obj) return jsonResponse({ success: false, error: "Page not found" }, 404);
        const html = await obj.text();
        const schema = getSchemaForPage(name);
        const values = extractEditable(html, schema);
        return jsonResponse({
          success: true,
          page: name,
          schema,
          values
        });
      }
      if ((path === "/api/site/page" || path === "/api/site/page/") && request.method === "PUT" && env2.SITE) {
        try {
          const { page, values } = await request.json();
          const name = page || "index.html";
          const schema = getSchemaForPage(name);
          const obj = await env2.SITE.get(name);
          if (!obj) return jsonResponse({ success: false, error: "Page not found" }, 404);
          let html = await obj.text();
          html = applyEditable(html, schema, values || {});
          await env2.SITE.put(name, html, {
            httpMetadata: { contentType: "text/html; charset=utf-8" }
          });
          return jsonResponse({ success: true, page: name, message: "Saved" });
        } catch (e) {
          return jsonResponse({ success: false, error: String(e.message) }, 500);
        }
      }
      if ((path === "/api/site/page/apply-image" || path === "/api/site/page/apply-image/") && request.method === "POST" && env2.SITE) {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        if (!env2.DB || !sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const session = await env2.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires_at > ?").bind(sessionMatch[1], Date.now()).first();
        if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        try {
          const { page, field, url: url2 } = await request.json();
          if (!page || !field || !url2) return jsonResponse({ success: false, error: "page, field, url required" }, 400);
          const name = page.endsWith(".html") ? page : page + ".html";
          const schema = getSchemaForPage(name);
          const hasField = schema.some((s) => s.id === field);
          if (!hasField) return jsonResponse({ success: false, error: "Field not editable on this page" }, 400);
          const obj = await env2.SITE.get(name);
          if (!obj) return jsonResponse({ success: false, error: "Page not found" }, 404);
          let html = await obj.text();
          const currentValues = extractEditable(html, schema);
          html = applyEditable(html, schema, { ...currentValues, [field]: url2 });
          await env2.SITE.put(name, html, { httpMetadata: { contentType: "text/html; charset=utf-8" } });
          return jsonResponse({ success: true, page: name, field, message: "Image applied" });
        } catch (e) {
          return jsonResponse({ success: false, error: String(e.message) }, 500);
        }
      }
      if ((path === "/api/site/media" || path === "/api/site/media/") && env2.SITE) {
        const requireAuth = /* @__PURE__ */ __name(async () => {
          const cookies = request.headers.get("Cookie") || "";
          const sessionMatch = cookies.match(/session_id=([^;]+)/);
          if (!env2.DB || !sessionMatch) return false;
          const session = await env2.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires_at > ?").bind(sessionMatch[1], Date.now()).first();
          return !!session;
        }, "requireAuth");
        if (request.method === "GET") {
          const prefixes = ["gallery/", "jakewaalkimages/", "mountain-hiking/"];
          const seen = /* @__PURE__ */ new Set();
          const assets = [];
          for (const p of prefixes) {
            try {
              const list = await env2.SITE.list({ prefix: p, limit: 200 });
              for (const o of list.objects || []) {
                if (!/\.(jpg|jpeg|png|webp|gif)$/i.test(o.key) || seen.has(o.key)) continue;
                seen.add(o.key);
                assets.push({
                  key: o.key,
                  name: o.key.split("/").pop(),
                  url: `https://pub-c341cc62c3274ccba5aa77286b26fb90.r2.dev/${o.key}`,
                  onGallery: o.key.startsWith("gallery/")
                });
              }
            } catch (_) {
            }
          }
          assets.sort((a, b) => (b.key || "").localeCompare(a.key || ""));
          return jsonResponse({ success: true, assets });
        }
        if (request.method === "POST") {
          if (!await requireAuth()) return jsonResponse({ success: false, error: "Sign in required" }, 401);
          const contentType = request.headers.get("Content-Type") || "";
          if (!contentType.includes("multipart/form-data")) {
            return jsonResponse({ success: false, error: "Expect multipart/form-data" }, 400);
          }
          const formData = await request.formData();
          const file = formData.get("file");
          const name = (formData.get("name") || file?.name || "image").replace(/[^a-zA-Z0-9._-]/g, "_");
          if (!file || !file.size) return jsonResponse({ success: false, error: "No file" }, 400);
          const ext = (name.split(".").pop() || "jpg").toLowerCase();
          const key = `gallery/${Date.now()}-${name}`;
          const buffer = await file.arrayBuffer();
          const mime = file.type || (ext === "webp" ? "image/webp" : ext === "png" ? "image/png" : "image/jpeg");
          await env2.SITE.put(key, buffer, { httpMetadata: { contentType: mime } });
          const url2 = `https://pub-c341cc62c3274ccba5aa77286b26fb90.r2.dev/${key}`;
          return jsonResponse({ success: true, key, url: url2, name });
        }
        if (request.method === "DELETE") {
          if (!await requireAuth()) return jsonResponse({ success: false, error: "Sign in required" }, 401);
          const key = url.searchParams.get("key");
          const allowed = ["gallery/", "jakewaalkimages/", "mountain-hiking/"];
          if (!key || !allowed.some((p) => key.startsWith(p))) {
            return jsonResponse({ success: false, error: "Valid key required (gallery/..., jakewaalkimages/..., mountain-hiking/...)" }, 400);
          }
          await env2.SITE.delete(key);
          if (env2.DB) {
            try {
              await env2.DB.prepare("DELETE FROM assets WHERE r2_key = ?").bind(key).run();
            } catch (e) {
            }
          }
          return jsonResponse({ success: true, message: "Deleted" });
        }
      }
      if (path === "/api/site/media/usage" && request.method === "GET" && env2.SITE) {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        if (!env2.DB || !sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const session = await env2.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires_at > ?").bind(sessionMatch[1], Date.now()).first();
        if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const imageUrl = url.searchParams.get("url");
        if (!imageUrl) return jsonResponse({ success: false, error: "url param required" }, 400);
        const pages = ["index.html", "about.html", "services.html", "contact.html", "gallery.html"];
        const usedOn = [];
        for (const p of pages) {
          try {
            const obj = await env2.SITE.get(p);
            if (obj) {
              const html = await obj.text();
              if (html.includes(imageUrl)) usedOn.push(p.replace(".html", ""));
            }
          } catch (_) {
          }
        }
        return jsonResponse({ success: true, usedOn });
      }
      if ((path === "/api/ai/help" || path === "/api/ai/help/" || path === "/api/ai/agent" || path === "/api/ai/agent/") && request.method === "POST") {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        let session = null;
        if (env2.DB) {
          if (!sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
          session = await env2.DB.prepare(
            "SELECT s.id, s.user_id, u.email FROM sessions s LEFT JOIN users u ON s.user_id = u.id WHERE s.id = ? AND s.expires_at > ?"
          ).bind(sessionMatch[1], Date.now()).first();
          if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        }
        try {
          const { question, conversationId } = await request.json();
          if (!question) return jsonResponse({ success: false, error: "No question" }, 400);
          let convId = conversationId ? parseInt(conversationId, 10) : null;
          const userId = session?.user_id;
          if (env2.DB && userId) {
            if (!convId) {
              const title2 = String(question).slice(0, 50) + (question.length > 50 ? "\u2026" : "");
              const now = Date.now();
              const r = await env2.DB.prepare(
                "INSERT INTO agent_conversations (user_id, title, created_at, updated_at) VALUES (?, ?, ?, ?)"
              ).bind(userId, title2, now, now).run();
              convId = r.meta?.last_row_id ?? null;
            } else {
              const owner = await env2.DB.prepare("SELECT id FROM agent_conversations WHERE id = ? AND user_id = ?").bind(convId, userId).first();
              if (!owner) convId = null;
            }
          }
          let ragContext = "";
          if (env2.DB) {
            try {
              const q = (question || "").toLowerCase();
              const topics = [];
              if (/\b(deploy|deployment|publish|upload)\b/.test(q)) topics.push("deployment");
              if (/\b(wrangler|cli|command|terminal)\b/.test(q)) topics.push("wrangler");
              if (/\b(edit|content|page|field)\b/.test(q)) topics.push("editing");
              if (/\b(media|image|gallery|upload|duplicate|live|r2)\b/.test(q)) topics.push("editing");
              if (/\b(error|fix|trouble|problem|fail|broken)\b/.test(q)) topics.push("troubleshooting");
              if (/\b(login|auth|session|401)\b/.test(q)) topics.push("troubleshooting");
              if (/\b(binding|R2|D1|bucket)\b/.test(q)) topics.push("bindings");
              if (/\b(free|limit|cost)\b/.test(q)) topics.push("cloudflare");
              if (topics.length === 0) topics.push("deployment", "editing", "troubleshooting", "agent");
              const placeholders = topics.map(() => "?").join(",");
              const rows = await env2.DB.prepare(
                `SELECT topic, title, content FROM agent_knowledge WHERE topic IN (${placeholders}) ORDER BY sort_order ASC LIMIT 8`
              ).bind(...topics).all();
              if (rows.results?.length) {
                ragContext = "\n\nRELEVANT KNOWLEDGE (use this to give accurate, project-specific answers):\n" + rows.results.map((r) => `[${r.topic}] ${r.title}: ${r.content}`).join("\n\n");
              }
            } catch (e) {
              console.warn("RAG fetch failed:", e.message);
            }
          }
          const systemPrompt = `You are Agent Sam, the in-dashboard devops assistant for Shinshu Solutions. You help Sam (developer) and Jake (business owner, non-technical) reliably deploy, troubleshoot, and manage their sites. Be extremely smart, strategic, and concise.

PERSONALITY: Proactive, clear, step-by-step. Jake has little Cloudflare/AI knowledge\u2014explain like a patient expert. Never expose API tokens or secrets. Minimize Workers AI usage (free tier)\u2014keep answers focused.

SITES:
- shinshusolutions.com: Public site (Home, About, Services, Contact, Gallery). HTML in R2 shinshu-solutions.
- dashboard.shinshusolutions.com: Admin dashboard. OAuth secure\u2014only dev + owner. All editing here.

KEY WORKFLOWS:
1. Deploy dashboard: bash deploy-dashboard.sh (needs CLOUDFLARE_API_TOKEN or wrangler login)
2. Deploy main site: wrangler deploy -c wrangler.remote.toml; HTML to R2: wrangler r2 object put "shinshu-solutions/X.html" --file X.html --content-type "text/html" --remote -c wrangler.remote.toml
3. Edit pages: Edit Pages \u2192 select page \u2192 Initialize if empty \u2192 edit \u2192 Save/Publish
4. D1: wrangler d1 execute shinshu-solutions --remote --file=X.sql -c wrangler.remote.toml
5. Media: Media Library for uploads; Select Image in editor to pick from gallery

BINDINGS: Dashboard=ASSETS(R2), SITE(R2), DB(D1), AI. Main=R2, D1, KV. No new API keys\u2014use wrangler env.
${ragContext}

Respond with actionable steps. If deploying, give exact commands. If troubleshooting, suggest checks (R2 files, D1 tables, login). Stay up to date\u2014knowledge comes from the injected context above.`;
          const messages = [
            { role: "system", content: systemPrompt },
            { role: "user", content: question }
          ];
          const aiResponse = await env2.AI.run("@cf/meta/llama-3.1-8b-instruct", {
            messages,
            max_tokens: 1024
          });
          const answer = aiResponse?.response || "I'm not sure\u2014try asking about deployments, editing pages, wrangler commands, or troubleshooting.";
          const inputChars = (systemPrompt?.length || 0) + (question?.length || 0);
          const outputChars = answer?.length || 0;
          const inputTokens = Math.ceil(inputChars / 4);
          const outputTokens = Math.ceil(outputChars / 4);
          const neurons = Math.round(inputTokens / 1e6 * 25608 + outputTokens / 1e6 * 75147);
          const neuronsUsed = Math.max(1, neurons);
          if (env2.DB) {
            try {
              await env2.DB.prepare(
                "INSERT INTO ai_usage (created_at, user_id, user_email, source, model, neurons_est, input_chars, output_chars) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
              ).bind(Date.now(), session?.user_id ?? null, session?.email ?? null, "agent_sam", "@cf/meta/llama-3.1-8b-instruct", neuronsUsed, inputChars, outputChars).run();
            } catch (e) {
              console.warn("AI usage log failed:", e.message);
            }
          }
          if (env2.DB && convId) {
            try {
              const now = Date.now();
              await env2.DB.prepare(
                "INSERT INTO agent_messages (conversation_id, role, content, created_at) VALUES (?, ?, ?, ?)"
              ).bind(convId, "user", question, now).run();
              await env2.DB.prepare(
                "INSERT INTO agent_messages (conversation_id, role, content, created_at) VALUES (?, ?, ?, ?)"
              ).bind(convId, "bot", answer, now).run();
              await env2.DB.prepare("UPDATE agent_conversations SET updated_at = ? WHERE id = ?").bind(now, convId).run();
            } catch (e) {
              console.warn("Conversation save failed:", e.message);
            }
          }
          return jsonResponse({ success: true, answer, conversationId: convId, neurons: neuronsUsed });
        } catch (e) {
          console.error("Agent Sam AI error:", e);
          return jsonResponse({ success: true, answer: "I'm having trouble right now. Check your connection and try again." });
        }
      }
      if (path.startsWith("/api/ai/conversations") && env2.DB) {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        if (!sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const session = await env2.DB.prepare(
          "SELECT id, user_id FROM sessions WHERE id = ? AND expires_at > ?"
        ).bind(sessionMatch[1], Date.now()).first();
        if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const userId = session.user_id;
        const match = path.match(/^\/api\/ai\/conversations\/?(\d*)$/);
        const convId = match ? match[1] ? parseInt(match[1], 10) : null : null;
        if (request.method === "GET") {
          if (!convId) {
            const rows = await env2.DB.prepare(
              "SELECT id, title, created_at, updated_at FROM agent_conversations WHERE user_id = ? ORDER BY updated_at DESC LIMIT 50"
            ).bind(userId).all();
            return jsonResponse({ success: true, conversations: rows.results || [] });
          }
          const conv = await env2.DB.prepare(
            "SELECT id, title, created_at FROM agent_conversations WHERE id = ? AND user_id = ?"
          ).bind(convId, userId).first();
          if (!conv) return jsonResponse({ success: false, error: "Not found" }, 404);
          const msgs = await env2.DB.prepare(
            "SELECT role, content, created_at FROM agent_messages WHERE conversation_id = ? ORDER BY created_at ASC"
          ).bind(convId).all();
          return jsonResponse({ success: true, conversation: conv, messages: msgs.results || [] });
        }
        if (request.method === "DELETE" && convId) {
          await env2.DB.prepare("DELETE FROM agent_conversations WHERE id = ? AND user_id = ?").bind(convId, userId).run();
          return jsonResponse({ success: true, message: "Deleted" });
        }
      }
      if ((path === "/api/ai/usage" || path === "/api/ai/usage/") && request.method === "GET" && env2.DB) {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        if (!sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const session = await env2.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires_at > ?").bind(sessionMatch[1], Date.now()).first();
        if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        try {
          const FREE_NEURONS_DAILY = 1e4;
          const COST_PER_1K_NEURONS = 0.011;
          const now = Date.now();
          const dayMs = 24 * 60 * 60 * 1e3;
          const startOfToday = new Date((/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).getTime();
          const startOfWeek = startOfToday - 6 * dayMs;
          const todayResult = await env2.DB.prepare(
            "SELECT COALESCE(SUM(neurons_est), 0) as total, COUNT(*) as requests FROM ai_usage WHERE created_at >= ?"
          ).bind(startOfToday).first();
          const weekResult = await env2.DB.prepare(
            'SELECT date(created_at/1000, "unixepoch", "localtime") as day, COALESCE(SUM(neurons_est), 0) as total FROM ai_usage WHERE created_at >= ? GROUP BY day ORDER BY day'
          ).bind(startOfWeek).all();
          const byUserResult = await env2.DB.prepare(
            'SELECT COALESCE(user_email, "anonymous") as email, SUM(neurons_est) as total FROM ai_usage WHERE created_at >= ? GROUP BY user_id ORDER BY total DESC'
          ).bind(startOfToday).all();
          const bySourceResult = await env2.DB.prepare(
            "SELECT source, SUM(neurons_est) as total FROM ai_usage WHERE created_at >= ? GROUP BY source"
          ).bind(startOfToday).all();
          const todayNeurons = Number(todayResult?.total) ?? 0;
          const todayRequests = Number(todayResult?.requests) ?? 0;
          const overFree = Math.max(0, todayNeurons - FREE_NEURONS_DAILY);
          const estCost = overFree / 1e3 * COST_PER_1K_NEURONS;
          return jsonResponse({
            success: true,
            today: { neurons: todayNeurons, requests: todayRequests, freeLimit: FREE_NEURONS_DAILY, remaining: Math.max(0, FREE_NEURONS_DAILY - todayNeurons), overFree, estCostUsd: Math.round(estCost * 100) / 100 },
            week: (weekResult?.results || []).map((r) => ({ day: r.day, neurons: r.total })),
            byUser: (byUserResult?.results || []).map((r) => ({ email: r.email, neurons: r.total })),
            bySource: (bySourceResult?.results || []).map((r) => ({ source: r.source, neurons: r.total })),
            note: "Neurons = AI compute units. 10k free/day. $0.011 per 1k beyond."
          });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if ((path === "/api/ai/knowledge" || path === "/api/ai/knowledge/") && env2.DB) {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        if (!sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const session = await env2.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires_at > ?").bind(sessionMatch[1], Date.now()).first();
        if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        if (request.method === "GET") {
          const rows = await env2.DB.prepare("SELECT id, topic, title, content, keywords, sort_order, updated_at FROM agent_knowledge ORDER BY sort_order, topic").all();
          return jsonResponse({ success: true, items: rows.results || [] });
        }
        if (request.method === "POST") {
          const { topic, title: title2, content, keywords, sort_order } = await request.json();
          if (!topic || !title2 || !content) return jsonResponse({ success: false, error: "topic, title, content required" }, 400);
          await env2.DB.prepare(
            'INSERT INTO agent_knowledge (topic, title, content, keywords, sort_order, updated_at) VALUES (?, ?, ?, ?, ?, strftime("%s","now"))'
          ).bind(topic, title2, content, keywords || null, sort_order ?? 0).run();
          return jsonResponse({ success: true, message: "Added" });
        }
        if (request.method === "PUT") {
          const { id, topic, title: title2, content, keywords, sort_order } = await request.json();
          if (!id) return jsonResponse({ success: false, error: "id required" }, 400);
          await env2.DB.prepare(
            'UPDATE agent_knowledge SET topic=COALESCE(?,topic), title=COALESCE(?,title), content=COALESCE(?,content), keywords=?, sort_order=COALESCE(?,sort_order), updated_at=strftime("%s","now") WHERE id=?'
          ).bind(topic || null, title2 || null, content || null, keywords ?? null, sort_order ?? null, id).run();
          return jsonResponse({ success: true, message: "Updated" });
        }
        if (request.method === "DELETE") {
          const id = url.searchParams.get("id");
          if (!id) return jsonResponse({ success: false, error: "id required" }, 400);
          await env2.DB.prepare("DELETE FROM agent_knowledge WHERE id=?").bind(id).run();
          return jsonResponse({ success: true, message: "Deleted" });
        }
      }
      if ((path === "/api/ai/knowledge/sync" || path === "/api/ai/knowledge/sync/") && request.method === "POST" && env2.DB && env2.SITE) {
        const cookies = request.headers.get("Cookie") || "";
        const sessionMatch = cookies.match(/session_id=([^;]+)/);
        if (!sessionMatch) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const session = await env2.DB.prepare("SELECT id FROM sessions WHERE id = ? AND expires_at > ?").bind(sessionMatch[1], Date.now()).first();
        if (!session) return jsonResponse({ success: false, error: "Sign in required" }, 401);
        const defaultKnowledge = [
          { topic: "deployment", title: "Dashboard deployment", content: "To deploy: bash deploy-dashboard.sh. Config: wrangler.dashboard.toml.", keywords: "deploy dashboard wrangler", sort_order: 1 },
          { topic: "deployment", title: "Main site deployment", content: "wrangler deploy -c wrangler.remote.toml. HTML in R2 shinshu-solutions.", keywords: "deploy main site R2", sort_order: 2 },
          { topic: "wrangler", title: "Wrangler commands", content: "wrangler whoami, wrangler d1 execute, wrangler r2 object put. Use -c wrangler.dashboard.toml or wrangler.remote.toml.", keywords: "wrangler d1 r2", sort_order: 3 },
          { topic: "bindings", title: "Dashboard bindings", content: "ASSETS (R2 dashboard), SITE (R2 shinshu-solutions), DB (D1), AI (Workers AI).", keywords: "bindings R2 D1", sort_order: 4 },
          { topic: "editing", title: "Edit Pages flow", content: "Select page, Initialize if empty, edit, Save Draft or Publish. Uses credentials include.", keywords: "edit initialize save", sort_order: 5 },
          { topic: "editing", title: "Media library", content: 'Upload in Media Library. Images in R2 gallery/, jakewaalkimages/, mountain-hiking/. All appear on public /gallery. Click image for lightbox to add to Hero on Home/About. Delete removes from R2. Images in gallery/ prefix = shown on public gallery. "Live" = used on a page (index, about, etc). To find duplicates: compare filenames in Media Library, or ask Agent Sam "which images might be duplicates" - he can guide by filename/size. R2-only = in storage but not yet placed on a page.', keywords: "media gallery R2 duplicate live", sort_order: 6 },
          { topic: "troubleshooting", title: "Edit shows nothing", content: "Ensure logged in, run Initialize, verify page in R2, check data-editable in HTML.", keywords: "empty edit initialize", sort_order: 7 },
          { topic: "troubleshooting", title: "Auth and login", content: "Google OAuth. Session cookie session_id. 401: re-login.", keywords: "login OAuth 401", sort_order: 8 },
          { topic: "troubleshooting", title: "Rate limits and errors", content: "10429: wait. 10000: wrong token. D1: run create-*.sql. R2 404: upload file.", keywords: "rate limit auth D1 R2", sort_order: 9 },
          { topic: "cloudflare", title: "Free tier awareness", content: "Workers 100k/day, D1 5M reads, R2 10M ops. Use --remote.", keywords: "free tier limits", sort_order: 10 },
          { topic: "architecture", title: "Project structure", content: "Two workers: dashboard + main site. Two R2: dashboard + shinshu-solutions. One D1 shared.", keywords: "architecture workers R2", sort_order: 11 },
          { topic: "agent", title: "Agent Sam capabilities", content: "In-dashboard AI assistant. Workers AI + D1. Sync from docs/agent-knowledge.json in R2.", keywords: "agent sam AI", sort_order: 12 }
        ];
        try {
          let items = [];
          const obj = await env2.SITE.get("docs/agent-knowledge.json");
          if (obj) {
            const data = await obj.json();
            items = Array.isArray(data) ? data : data.items || [];
          } else {
            items = defaultKnowledge;
          }
          await env2.DB.prepare("DELETE FROM agent_knowledge").run();
          let count = 0;
          for (const it of items) {
            if (!it.topic || !it.title || !it.content) continue;
            await env2.DB.prepare(
              'INSERT INTO agent_knowledge (topic, title, content, keywords, sort_order, updated_at) VALUES (?, ?, ?, ?, ?, strftime("%s","now"))'
            ).bind(it.topic, it.title, it.content, it.keywords || null, it.sort_order ?? 0).run();
            count++;
          }
          return jsonResponse({ success: true, message: `Synced ${count} items${obj ? " from R2" : " (defaults)"}` });
        } catch (e) {
          return jsonResponse({ success: false, error: e.message }, 500);
        }
      }
      if (path === "/api/assets" || path === "/api/assets/") {
        if (env2.SITE) {
          const list = await env2.SITE.list({ prefix: "gallery/", limit: 100 });
          const assets = (list.objects || []).map((o) => ({
            key: o.key,
            url: `https://pub-c341cc62c3274ccba5aa77286b26fb90.r2.dev/${o.key}`
          }));
          return jsonResponse({ success: true, assets });
        }
        return jsonResponse({ success: true, assets: [] });
      }
      if (path === "/api/messages" || path === "/api/messages/") {
        let messages = [];
        if (env2.DB) {
          try {
            const rows = await env2.DB.prepare(
              "SELECT id, name, email, subject, message, status, created_at FROM contact_submissions ORDER BY created_at DESC LIMIT 50"
            ).all();
            messages = (rows.results || []).map((r) => ({
              id: r.id,
              subject: r.subject || "Contact form",
              name: r.name,
              email: r.email,
              status: r.status || "unread",
              created_at: r.created_at
            }));
          } catch (e) {
          }
        }
        return jsonResponse({ success: true, messages });
      }
      if (path === "/api/notifications" || path === "/api/notifications/") {
        let notifications = [];
        if (env2.DB) {
          try {
            const rows = await env2.DB.prepare(
              "SELECT id, title, text, link, read, created_at FROM notifications ORDER BY created_at DESC LIMIT 20"
            ).all();
            notifications = (rows.results || []).map((r) => ({
              id: r.id,
              title: r.title,
              text: r.text,
              link: r.link,
              read: r.read === 1,
              created_at: r.created_at
            }));
          } catch (e) {
          }
        }
        return jsonResponse({ success: true, notifications });
      }
      return jsonResponse({ error: "Not found" }, 404);
    }
    if (path.startsWith("/iconography/") && env2.SITE) {
      const imgRes = await serveFromR2(env2.SITE, path);
      if (imgRes) return imgRes;
    }
    const cleanUrlMap = {
      "/": "/index.html",
      "/dashboard-content": "/dashboard-content.html",
      "/dashboard-media": "/dashboard-media.html",
      "/dashboard-agent": "/dashboard-agent.html",
      "/dashboard-clients": "/dashboard-clients.html",
      "/dashboard-properties": "/dashboard-properties.html",
      "/dashboard-projects": "/dashboard-projects.html",
      "/dashboard-inbox": "/dashboard-inbox.html",
      "/dashboard-settings": "/dashboard-settings.html",
      "/settings": "/dashboard-settings.html",
      "/login": "/login.html"
    };
    let assetPath = cleanUrlMap[path] || path;
    if (path === "/" || path === "") assetPath = "/index.html";
    if (!assetPath.includes(".") && assetPath !== "/") assetPath = assetPath + ".html";
    const res = await serveFromR2(env2.ASSETS, assetPath);
    if (res) return res;
    if (assetPath.endsWith(".html")) {
      const withoutHtml = await serveFromR2(env2.ASSETS, assetPath);
      if (withoutHtml) return withoutHtml;
    }
    const idx = await serveFromR2(env2.ASSETS, "/index.html");
    if (idx) return idx;
    return new Response("Not Found", { status: 404, headers: { "Content-Type": "text/plain" } });
  }
};
export {
  dashboard_worker_default as default
};
//# sourceMappingURL=dashboard-worker.js.map

--31a1538a505b33aa980a6819815626f006d085515b74c6ac3b011a95b7d5--
