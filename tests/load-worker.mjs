import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
// Emulate Wrangler Data modules using the exact asset bytes.
registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith('.webp') && !url.endsWith('.png')) return nextLoad(url, context);
    return { format: 'module', shortCircuit: true,
      source: 'export default Uint8Array.from(Buffer.from(' +
        JSON.stringify(readFileSync(new URL(url)).toString('base64')) + ', "base64")).buffer;' };
  },
});
export const worker = (await import('../worker.js')).default;
