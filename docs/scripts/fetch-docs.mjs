import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';

// The pages, screenshots and object reference are a release of plugdata-documentation: the latest one, unless DOCS_RELEASE names another
const release = process.env.DOCS_RELEASE;
const url = `https://github.com/plugdata-team/plugdata-documentation/releases/${release ? `download/${release}` : 'latest/download'}/documentation.tar.gz`;
const unpack = (archive, folder) => execFileSync('tar', ['-xzf', '-', '-C', folder], { input: archive });

async function download() {
  // A release is without its archive for a moment while that is replaced. Offline, there's no use in waiting
  for (let attempt = 0; attempt < 5; attempt++) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 5000));
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return Buffer.from(await response.arrayBuffer());
    if (!response) return;
  }
}

const archive = await download();
if (existsSync('documentation/.git')) {
  // A checkout of plugdata-documentation, for working on the pages. It only gets the screenshots it doesn't have
  if (archive) {
    const folder = mkdtempSync(`${tmpdir()}/documentation-`);
    unpack(archive, folder);
    cpSync(`${folder}/content/images/plugdata`, 'documentation/content/images/plugdata', { recursive: true, force: false });
    rmSync(folder, { recursive: true });
  }
} else if (archive) {
  rmSync('documentation', { recursive: true, force: true });
  mkdirSync('documentation');
  unpack(archive, 'documentation');
} else if (!existsSync('documentation/content')) {
  throw new Error(`Can't download ${url}, and docs/documentation is empty`);
}
if (!archive) console.warn(`Can't download ${url}: docs/documentation stays as it is`);
