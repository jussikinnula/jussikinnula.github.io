// Copies the parts of reveal.js that the presentations use into vendor/,
// because GitHub Pages serves this repository as is, without a build step.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = join(root, 'node_modules/reveal.js');
const to = join(root, 'vendor/reveal.js');

const files = [
  'LICENSE',
  'dist/reset.css',
  'dist/reveal.css',
  'dist/reveal.js',
  'dist/theme/beige.css',
  'dist/theme/black.css',
  'dist/theme/moon.css',
  'dist/plugin/highlight.js',
  'dist/plugin/highlight/zenburn.css',
  'dist/plugin/markdown.js',
  'dist/plugin/notes.js',
  'dist/plugin/zoom.js',
];

rmSync(to, { recursive: true, force: true });
for (const file of files) {
  const target = join(to, file.replace(/^dist\//, ''));
  mkdirSync(dirname(target), { recursive: true });
  cpSync(join(from, file), target);
}
console.log(`Copied ${files.length} files to vendor/reveal.js`);
