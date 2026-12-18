import { copyFileSync, globSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, sep } from 'node:path';
import { redirectPage } from '../src/redirect-page.mjs';

const [site] = process.argv.slice(2);
const documentation = join(site, 'documentation');
const legacyRoots = ['docs', 'docs-testing'];

function outputPath(path) {
  const file = join(site, path);
  mkdirSync(dirname(file), { recursive: true });
  return file;
}

function redirect(path, target) {
  writeFileSync(outputPath(path), redirectPage(target), { flag: 'wx' });
}

redirect('docs-testing.html', '/documentation/');

// Give every generated guide and object page an .html alias and keep both old bases.
for (const file of globSync('**/index.html', { cwd: documentation })) {
  const directory = dirname(file);
  const slug = directory === '.' ? '' : directory.split(sep).map(encodeURIComponent).join('/');
  const target = slug ? `/documentation/${slug}/` : '/documentation/';
  if (slug) redirect(join('documentation', directory + '.html'), target);

  for (const root of legacyRoots) {
    redirect(join(root, file), target);
    if (slug) redirect(join(root, directory + '.html'), target);
  }
}

// Reuse the GitBook redirects, including any destination anchors.
for (const file of globSync('book/*.html', { cwd: documentation })) {
  if (file === join('book', 'index.html')) continue;
  const index = join(file.slice(0, -'.html'.length), 'index.html');
  copyFileSync(join(documentation, file), outputPath(join('documentation', index)));
  for (const root of legacyRoots) {
    copyFileSync(join(documentation, file), outputPath(join(root, file)));
    copyFileSync(join(documentation, file), outputPath(join(root, index)));
  }
}
