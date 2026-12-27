// For the preview: adds the differences with the live documentation to every page, which DiffToggle.astro shows
import { existsSync, globSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { diffArrays, diffLines } from 'diff';
import { fromHtml } from 'hast-util-from-html';
import { select, selectAll } from 'hast-util-select';
import { toHtml } from 'hast-util-to-html';

const LIVE = '/documentation/';

const element = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const classes = (node) => node.properties?.className ?? [];
const isAnchor = (node) => classes(node).includes('sl-anchor-link');
const textOf = (node) => node.type === 'text' ? node.value : isAnchor(node) ? '' : (node.children ?? []).map(textOf).join('');

const isBlock = ({ tagName }) => /^(p|ul|ol|li|table|thead|tbody|tr|aside|div|section|details|dl|dt|dd|blockquote|figure|code-box|hr)$/.test(tagName);
const isContainer = (node) => node.tagName !== 'code-box' && node.children.some(isBlock);

// The children as blocks. Text next to a block, like in an item with a nested list, is grouped into one
function blocks(node) {
  const out = [];
  for (const child of node.children) {
    if (isBlock(child)) out.push(child);
    else if (out.at(-1)?.inline) out.at(-1).children.push(child);
    else if (child.type !== 'text' || child.value.trim()) out.push({ ...element('div', {}, [child]), inline: true });
  }
  out.forEach((block, i) => (block.number = (node.properties.start ?? 1) + i));
  return out;
}

const parts = (node) => node.tagName === 'code-box'
  ? textOf(node).split('\n')
  : [textOf(node), ...selectAll('img', node).map((img) => img.properties.alt)].join(' ').toLowerCase().match(/[\p{L}\p{N}~]+/gu) ?? [];

// 2 for identical blocks, otherwise the share of words they have in common, or 0 if they're too different to compare
function similarity(a, b) {
  if (toHtml(a) === toHtml(b)) return 2;
  if (a.tagName !== b.tagName) return 0;
  const left = parts(a), right = parts(b), total = left.length + right.length;
  const common = left.filter((word) => right.includes(word) && right.splice(right.indexOf(word), 1)).length;
  const share = (2 * common) / total;
  return share >= 0.4 ? share : 0;
}

// Pairs up two lists of blocks in order, with the highest total similarity
function align(a, b) {
  const score = a.map((x) => b.map((y) => similarity(x, y)));
  const best = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], score[i][j] && score[i][j] + best[i + 1][j + 1]);
  const pairs = [];
  for (let i = 0, j = 0; i < a.length || j < b.length;) {
    if (score[i]?.[j] && best[i][j] === score[i][j] + best[i + 1][j + 1]) pairs.push([a[i++], b[j++]]);
    else if (i < a.length && best[i][j] === best[i + 1][j]) pairs.push([a[i++], null]);
    else pairs.push([null, b[j++]]);
  }
  return pairs;
}

function mark(node, kind) {
  if (/^(thead|tbody)$/.test(node.tagName)) node.children.filter(isBlock).forEach((row) => mark(row, kind));
  else if (/^(li|tr)$/.test(node.tagName)) node.properties.className = [...classes(node), `diff-${kind}`];
  else return element('div', { className: [`diff-${kind}`] }, node.inline ? node.children : [node]);
  return node;
}

// Splits the text into words and lists them, with the formatting and link they're in
function words(node, context = '', list = []) {
  node.children = node.children.flatMap((child) => {
    if (child.type === 'text') {
      if (/^(tr|ul|ol)$/.test(node.tagName)) return child;
      return child.value.match(/\s+|[\p{L}\p{N}]+|./gu)?.map((value) => {
        const word = text(value);
        list.push({ node: word, key: context + value, length: value.trim().length });
        return word;
      }) ?? child;
    }
    if (/^(kbd|code|img)$/.test(child.tagName)) list.push({ node: child, key: context + toHtml(child), length: 9 });
    else if (child.children && !isAnchor(child)) words(child, `${context}${child.tagName}${child.properties.href ?? ''} `, list);
    return child;
  });
  return list;
}

function emphasise(a, b, base) {
  const lists = { removed: words(a), added: words(b) }, at = { removed: 0, added: 0 };
  for (const run of diffArrays(lists.removed.map((w) => w.key), lists.added.map((w) => w.key)))
    for (const [side, other] of [['removed', 'added'], ['added', 'removed']]) {
      if (run[other]) continue;
      if (run[side]) lists[side].slice(at[side], at[side] + run.count).forEach((word) => (word.changed = true));
      at[side] += run.count;
    }

  for (const list of Object.values(lists)) {
    // Bridge the spaces and short words between two changes
    let last = -1;
    list.forEach((word, i) => {
      if (!word.changed) return;
      const gap = last < 0 ? [] : list.slice(last + 1, i);
      if (gap.reduce((sum, { length }) => sum + length, 0) <= 3) gap.forEach((skipped) => (skipped.changed = true));
      last = i;
    });
    list.forEach((word, i) => (word.changed &&= word.length > 0 || (list[i - 1]?.changed && list[i + 1]?.changed)));
    for (const { node, changed } of list) {
      if (!changed) continue;
      if (node.type === 'text') Object.assign(node, element('span', { className: ['diff-word'] }, [text(node.value)]));
      else node.properties.className = [...classes(node), 'diff-word'];
    }
  }

  // Show the target of links where nothing else changed
  const links = [a, b].map((node) => selectAll('a[href]', node).filter((link) => !isAnchor(link)));
  for (const [own, others] of [links, links.toReversed()])
    for (const link of own) {
      const twins = others.filter((other) => textOf(other) === textOf(link)).map((other) => other.properties.href);
      if (twins.length && !twins.includes(link.properties.href)) link.properties.dataHref = link.properties.href.replace(base, '');
    }
}

function change(a, b, base) {
  if ((isContainer(a) || isContainer(b)) && JSON.stringify(a.properties) === JSON.stringify(b.properties)) {
    b.children = merge(blocks(a), blocks(b), base);
    if (b.tagName === 'ol') b.children.forEach((item) => (item.properties.value = item.number));
    return [b];
  }
  if (b.tagName === 'code-box') {
    b.children = diffLines(textOf(a), textOf(b)).map(({ value, added, removed }) =>
      added || removed ? element('span', { className: [added ? 'diff-ins' : 'diff-del'] }, [text(value)]) : text(value));
    if (b.properties.collapsible !== undefined && b.children.some(({ type }) => type === 'element')) b.properties.open = true;
    return [b];
  }
  emphasise(a, b, base);
  return [mark(a, 'del'), mark(b, 'ins')];
}

function merge(a, b, base) {
  const out = [];
  for (const [x, y] of align(a, b)) {
    const result = x && y ? (toHtml(x) === toHtml(y) ? (y.inline ? y.children : [y]) : change(x, y, base)) : [mark(x ?? y, x ? 'del' : 'ins')];
    for (const node of result) {
      const previous = out.at(-1), [kind] = classes(node);
      if (node.tagName === 'div' && /^diff-/.test(kind) && previous?.tagName === 'div' && classes(previous)[0] === kind) previous.children.push(...node.children);
      else out.push(node);
    }
  }
  return out;
}

// The parts of a page that differ, by their selector
function changes(oldHtml, html, base) {
  const [before, after] = [oldHtml, html].map((source) => fromHtml(source));
  const parts = ['.sl-markdown-content', 'starlight-toc > nav > ul', 'mobile-starlight-toc .dropdown > ul']
    .map((selector) => [selector, select(selector, before), select(selector, after)])
    .filter(([, old, node]) => old && node)
    .map(([selector, old, node]) => [selector, merge(blocks(old), blocks(node), base)]);

  const titles = [before, after].map((page) => textOf(select('h1', page)));
  if (titles[0] !== titles[1]) {
    const [del, ins] = titles.map((title, i) => element('span', { className: [i ? 'diff-ins' : 'diff-del'] }, [text(title)]));
    parts.push(['h1', [del, text(' '), ins]]);
  }

  // Removed headings whose id is still in use
  const ids = new Set(selectAll('[id]', after).map(({ properties }) => properties.id));
  const all = { type: 'root', children: parts.flatMap(([, children]) => children) };
  const removed = selectAll('.diff-del [id]', all).filter(({ properties }) => ids.has(properties.id));
  const renamed = new Set(removed.map(({ properties }) => `#${properties.id}`));
  for (const { properties } of removed) properties.id = `old-${properties.id}`;
  for (const { properties } of selectAll('.diff-del a', all))
    if (renamed.has(properties.href)) properties.href = `#old-${properties.href.slice(1)}`;

  return parts.map(([selector, children]) => [selector, { type: 'root', children }])
    .filter(([, root]) => select('.diff-ins, .diff-del', root));
}

// Lines in code boxes, otherwise blocks
const count = (kind, parts) => parts.filter(([selector]) => !selector.includes('toc'))
  .flatMap(([, root]) => selectAll(`.diff-${kind}`, root))
  .flatMap((node) => node.tagName === 'div' ? node.children.filter(({ type }) => type === 'element') : node.tagName === 'span' ? textOf(node).trimEnd().split('\n') : node)
  .length;

// Runs right after the content, before any other script has seen it
const show = `<script>
  if (document.documentElement.classList.contains('diff')) {
    for (const part of document.querySelectorAll('template[data-diff]')) document.querySelector(part.dataset.diff).replaceChildren(part.content);
  }
</script>`;

function addDiff(liveDir, dir, base) {
  const pagesOf = (cwd) => globSync('**/index.html', { cwd }).filter((page) => /<main/.test(readFileSync(join(cwd, page), 'utf8')));
  const urlOf = (page) => (page === 'index.html' ? '' : `${dirname(page)}/`);
  // The end of an Astro image's name depends on the base path
  const imageOf = (file) => file.replace(/_[^_.]+(?=\.webp$)/, '');
  const assets = new Map(readdirSync(join(dir, '_astro')).map((file) => [`_astro/${imageOf(file)}`, `_astro/${file}`]));
  const sameFile = (path) => existsSync(join(dir, path)) && readFileSync(join(liveDir, path)).equals(readFileSync(join(dir, path)));
  // The live page as if it was in the preview, except that images that changed stay the live ones
  const livePage = (page) => existsSync(join(liveDir, page)) && readFileSync(join(liveDir, page), 'utf8')
    .replace(/(?<=[" ])\/documentation\/([^" ]*)/g, (url, path) => {
      const twin = path.startsWith('_astro/') ? assets.get(imageOf(path)) : !path.startsWith('images/') || sameFile(path) ? path : undefined;
      return twin === undefined ? url : base + twin;
    });
  const main = (html) => html.match(/<main[^]*<\/main>/)[0].replace(/\/_astro\/[^"]+\.(js|css)/g, '');

  const pages = pagesOf(dir), changed = new Map();
  for (const page of pages) {
    const html = readFileSync(join(dir, page), 'utf8'), old = livePage(page);
    if ((old && main(old) === main(html)) || html.includes('<form class="ref')) continue;
    const parts = changes(old || html.replace(/<div class="sl-markdown-content">[^]*<\/main>/, '<div class="sl-markdown-content"></div></main>'), html, base);
    if (!parts.length) continue;
    changed.set(base + urlOf(page), `data-added="${count('ins', parts)}" data-removed="${count('del', parts)}"`);
    const { end } = select('.sl-markdown-content', fromHtml(html)).position;
    const templates = parts.map(([selector, root]) => `<template data-diff="${selector}">${toHtml(root)}</template>`).join('');
    writeFileSync(join(dir, page), html.slice(0, end.offset) + templates + show + html.slice(end.offset));
  }

  const removed = pagesOf(liveDir).filter((page) => !pages.includes(page));
  const removedLinks = removed.map((page) => {
    const [, title] = readFileSync(join(liveDir, page), 'utf8').match(/<h1[^>]*>([^<]*)/);
    return `<li class="diff-removed"><a href="${LIVE}${urlOf(page)}">${title}</a></li>`;
  }).join('');
  for (const page of [...pages, '404.html']) {
    const html = readFileSync(join(dir, page), 'utf8');
    writeFileSync(join(dir, page), html
      .replace(/(<a [^>]*?)href="([^"]+)"/g, (link, start, url) => changed.has(url) ? `${link} ${changed.get(url)}` : link)
      .replace('</ul><script aria-hidden="true">', (end) => removedLinks + end)
      .replace('<small class="diff-pages"></small>', `<small class="diff-pages">${changed.size + removed.length}</small>`));
  }
  return `${changed.size} pages changed, ${removed.length} removed`;
}

export default (liveDir, base) => ({
  name: 'diff',
  hooks: { 'astro:build:done': ({ dir, logger }) => logger.info(addDiff(liveDir, fileURLToPath(dir), `${base}/`)) },
});
