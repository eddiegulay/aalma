// Fetches the parts of the page. It says how far it is, notices when a download stalls or is cut off, tries again,
// and keeps each part on this computer where the browser allows it, so the next visit does not fetch it again.
const STORE = 'aalma-parts-1', STALL = 15000, TRIES = 3;
const wait = ms => new Promise(r => setTimeout(r, ms)), store = async () => { try { return await globalThis.caches?.open(STORE); } catch { return null; } };
async function once(url, size, heard) {
  const stop = new AbortController(); let timer; const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(new Error('stalled')), STALL); }; alive();
  try {
    const r = await fetch(url, { signal: stop.signal }); if (!r.ok) throw Object.assign(new Error('answer ' + r.status), { gone: r.status === 404 });
    let bytes; if (r.body?.getReader) { const reader = r.body.getReader(), got = []; let n = 0; for (;;) { alive(); const { done, value } = await reader.read(); if (done) break; got.push(value); heard(n += value.length); } bytes = new Uint8Array(n); let o = 0; for (const g of got) { bytes.set(g, o); o += g.length; } }
    else { bytes = new Uint8Array(await r.arrayBuffer()); heard(bytes.length); }
    if (size && bytes.length !== size) throw new Error(`cut off at ${bytes.length} of ${size}`); return bytes;
  } finally { clearTimeout(timer); }
}
// sizes: { path: bytes }. tell(share from 0 to 1, 'again' when a download had to restart)
export function fetcher(root, sizes, tell = () => {}) {
  const got = {}, all = Object.values(sizes).reduce((a, b) => a + b, 0), say = again => tell(Math.min(1, Object.values(got).reduce((a, b) => a + b, 0) / all), again);
  return async path => {
    const size = sizes[path], key = root + path + '?size=' + size, keep = await store(), old = await keep?.match(key).catch(() => null); if (old) { const b = await old.arrayBuffer().catch(() => null); if (b && b.byteLength === size) { got[path] = size; say(); return b; } }
    for (let k = 1; ; k++) try { const b = await once(root + path, size, n => { got[path] = n; say(); }); keep?.put(key, new Response(b)).catch(() => {}); return b.buffer; } catch (e) { got[path] = 0; if (k >= TRIES || e.gone) throw new Error(`${path.split('/').pop()} did not arrive (${e.message})`); say(true); await wait(800 * k); }
  };
}
