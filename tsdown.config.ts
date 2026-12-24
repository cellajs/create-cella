import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Rolldown } from 'tsdown';

/** Ships the license text of each package the bundle inlines, as their MIT, ISC and Apache-2.0 licenses ask. */
const thirdPartyLicenses: Rolldown.Plugin = {
  name: 'third-party-licenses',
  generateBundle(_, bundle) {
    const packageDirs = new Set<string>();
    for (const output of Object.values(bundle)) {
      if (output.type !== 'chunk') continue;
      for (const id of Object.keys(output.modules)) {
        const packageDir = /^(.*\/node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(id)?.[1];
        if (packageDir) packageDirs.add(packageDir);
      }
    }
    const sections = [...packageDirs].sort().map((dir) => {
      const { name, version, license, repository } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
      const file = readdirSync(dir).find((entry) => /^(licen[cs]e|copying)/i.test(entry));
      const text = file
        ? readFileSync(join(dir, file), 'utf8').trim()
        : `${license}, as its package.json states; the package ships no license file (${repository?.url ?? repository}).`;
      return `## ${name}@${version} (${license})\n\n${text}\n`;
    });
    this.emitFile({ type: 'asset', fileName: 'THIRD-PARTY-LICENSES.md', source: sections.join('\n') });
  },
};

export default defineConfig({
  entry: { index: 'src/create-cella-cli.ts' },
  // The bin shim imports dist/index.js
  fixedExtension: false,
  dts: false,
  // Every dependency is a devDependency and inlines: a `pnpm create` resolves no package beside this one
  deps: { onlyBundle: false },
  plugins: [thirdPartyLicenses],
  // An unresolved import only warns, and the bundle then crashes at start
  failOnWarn: true,
});
