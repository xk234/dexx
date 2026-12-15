/**
 * n3xn Dexx runtime bridge.
 * The root n3xn service worker owns fetch interception; /dexx/ owns the
 * controller assets, Bare-Mux worker, browser UI, and app-facing APIs.
 */
export const DEFAULT_WISP = "wss://hurt-agata-liventcord-api-7072e9a6.koyeb.app/";
const BARE_MUX_SCRIPT = new URL("../bare-mux/bare-mux.js", import.meta.url).href;
const EPOXY_URL = new URL("../transport/libcurl.mjs?rev=wasm-init-1", import.meta.url).href;
const BASE = new URL("../dexx/", import.meta.url);
// Each browser UI owns a matching visible proxy route. The shared root SW
// normalizes both prefixes only at the engine boundary.
const WASM_URL = new URL("../scramjet.wasm.wasm", BASE).href;