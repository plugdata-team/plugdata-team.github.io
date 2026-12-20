// Markdown extras:
//   code blocks    -> <code-box> (../../../code-box.js)
//   `[object args]` -> link to the object's page in the online reference
//   :icon-name:    -> plugdata UI icon from src/icons/name.svg
//   page.md links  -> page URLs
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { resolve } from '../reference.mjs';

const file = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const element = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const textOf = (node) => node.value ?? node.children?.map(textOf).join('') ?? '';

function icons(value) {
  return value.split(/:icon-([a-z-]+):/).map((part, i) => {
    if (i % 2 === 0) return text(part);
    const src = `data:image/svg+xml,${encodeURIComponent(file(`../icons/${part}.svg`))}`;
    return element('img', { className: ['ui-icon'], src, alt: '' });
  });
}

export default function plugdata({ base }) {
  // Screenshots are served from public/ rather than by Astro, to offer the script's own 1x and @2x files
  async function screenshot(properties) {
    const name = properties.src.split('/images/plugdata/')[1].replace('.webp', '');
    const url = `${base}/images/plugdata/${name}`;
    const { width, height } = await sharp(new URL(`../../images/plugdata/${name}.webp`, import.meta.url).pathname).metadata();
    Object.assign(properties, { src: `${url}.webp`, srcSet: `${url}@2x.webp 2x`, width, height, loading: 'lazy', decoding: 'async' });
  }

  function transform(node, linked, images) {
    const { tagName, properties } = node;

    if (tagName === 'pre') {
      const code = node.children[0];
      const source = textOf(code).trimEnd();
      const lang = code.properties?.className?.[0]?.replace('language-', '');
      const label = /^#[XN] /.test(source) ? 'Pd patch' : ({ bash: 'Terminal', json: 'JSON' }[lang] ?? 'Code');
      return element('code-box', { label }, [text(source)]);
    }

    if (tagName === 'code') {
      const object = !linked && textOf(node).match(/^\[([^\]]+)\]$/);
      const target = object && resolve(object[1]);
      return target ? element('a', { className: ['obj-ref'], href: base + target.path }, [node]) : node;
    }

    if (tagName === 'a') {
      const page = properties.href?.match(/^([\w-]+)\.md(#.*)?$/);
      if (page) properties.href = `${base}/${page[1] === 'index' ? '' : `${page[1]}/`}${page[2] ?? ''}`;
    }

    if (tagName === 'img' && properties.src?.includes('/images/plugdata/')) images.push(screenshot(properties));

    if (node.children) {
      // ":icon-x:" can arrive split over several text nodes
      const merged = [];
      for (const child of node.children) {
        if (child.type === 'text' && merged.at(-1)?.type === 'text') merged.at(-1).value += child.value;
        else merged.push(child);
      }
      node.children = merged.flatMap((child) =>
        child.type === 'text' ? icons(child.value) : transform(child, linked || tagName === 'a', images),
      );
    }
    return node;
  }

  return async (tree) => {
    const images = [];
    transform(tree, false, images);
    await Promise.all(images);
  };
}
