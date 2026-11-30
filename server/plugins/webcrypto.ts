import { webcrypto } from "node:crypto";

// Node 18 doesn't expose `globalThis.crypto` without a flag, but
// @azure/storage-blob (via @typespec/ts-http-runtime) calls
// `globalThis.crypto.randomUUID()` for request IDs.
export default defineNitroPlugin(() => {
  if (!globalThis.crypto) {
    Object.defineProperty(globalThis, "crypto", {
      configurable: true,
      enumerable: true,
      value: webcrypto,
      writable: true,
    });
  }
});
