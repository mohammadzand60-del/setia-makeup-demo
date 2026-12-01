import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const prefix = '/setia-makeup-demo';
const extensions = new Set(['.html', '.js', '.css', '.json', '.txt']);
let updated = 0;

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(path);
    } else if (extensions.has(extname(entry.name))) {
      const source = await readFile(path, 'utf8');
      const result = source
        .replaceAll('/images/', `${prefix}/images/`)
        .replaceAll('/brand/', `${prefix}/brand/`);
      if (result !== source) {
        await writeFile(path, result);
        updated++;
      }
    }
  }
}

await visit(root);
console.log(`Prepared ${updated} asset files for GitHub Pages.`);
