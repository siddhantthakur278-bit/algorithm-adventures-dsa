import esbuild from 'esbuild';
import { createRequire } from 'node:module';
import { rmSync } from 'node:fs';

const require = createRequire(import.meta.url);
const out = '/tmp/ada_os_selfcheck.cjs';

await esbuild.build({
  entryPoints: ['src/os/selfcheck.ts'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: out,
});

const mod = require(out);
const failures = await mod.runSelfCheck();
rmSync(out, { force: true });

if (failures.length > 0) {
  console.error('Agent OS Self-Check FAILED:', failures);
  process.exit(1);
}
console.log('Agent OS Self-Check PASSED (0 failures).');
