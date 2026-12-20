import { copyFileSync, globSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, sep } from 'node:path';
import { redirectPage } from '../src/redirect-page.mjs';

const [site] = process.argv.slice(2);
const documentation = join(site, 'documentation');

function outputPath(path) {
  const file = join(site, path);
  mkdirSync(dirname(file), { recursive: true });
  return file;
}

function redirect(path, target) {
  writeFileSync(outputPath(path), redirectPage(target), { flag: 'wx' });
}

for (const page of ['documentation', 'docs']) redirect(`${page}.html`, '/documentation/');
redirect('reference.html', '/documentation/reference/');

// Give every generated guide and object page an .html alias and keep the old /docs base.
for (const file of globSync('**/index.html', { cwd: documentation })) {
  const directory = dirname(file);
  const slug = directory === '.' ? '' : directory.split(sep).map(encodeURIComponent).join('/');
  const target = slug ? `/documentation/${slug}/` : '/documentation/';
  redirect(join('docs', file), target);
  if (slug) {
    redirect(join('documentation', directory + '.html'), target);
    redirect(join('docs', directory + '.html'), target);
  }
}

// Reuse the GitBook redirects, including any destination anchors.
for (const file of globSync('book/*.html', { cwd: documentation })) {
  if (file === join('book', 'index.html')) continue;
  const index = join(file.slice(0, -'.html'.length), 'index.html');
  copyFileSync(join(documentation, file), outputPath(join('documentation', index)));
  copyFileSync(join(documentation, file), outputPath(join('docs', file)));
  copyFileSync(join(documentation, file), outputPath(join('docs', index)));
}
