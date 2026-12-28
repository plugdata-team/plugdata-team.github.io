// Markdown extras:
//   code blocks    -> <code-box> (../../../code-box.js)
//   `[object args]` -> link to the object's page in the online reference
//   :icon-name:    -> plugdata UI icon from icons/name.svg in the documentation
//   page.md links  -> page URLs
//   <kbd data-command="Save patch">Cmd+S</kbd> -> separate keys; the app shows the reader's own shortcut for that command instead
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import { resolve } from '../reference.mjs';

const file = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

const element = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const textOf = (node) => node.value ?? node.children?.map(textOf).join('') ?? '';

function icons(value) {
  return value.split(/:icon-([a-z-]+):/).map((part, i) => {
    if (i % 2 === 0) return text(part);
    const src = `data:image/svg+xml,${encodeURIComponent(file(`../content/docs/icons/${part}.svg`))}`;
    return element('img', { className: ['ui-icon'], src, alt: '' });
  });
}

const keys = (shortcut) => !shortcut ? '<kbd class="unset">no shortcut</kbd>' : shortcut
  .split(' or ').map((keys) => keys.split('+').map((key) => `<kbd>${key}</kbd>`).join('+')).join(' or ')
  // MarkdownContent.astro keeps the one for the reader's system
  .replaceAll('<kbd>Cmd</kbd>', '$&/<kbd>Ctrl</kbd>')
  // A Mac's Delete key is the Backspace of other keyboards
  .replace('<kbd>Backspace</kbd> or ', '<span class="pc-only">$&</span>');

// Where the other styles of ShortcutSelect.astro differ from the Pure Data (QWERTY) shortcuts in the pages; '' is none.
// From getCommandInfo() in plugdata's PluginEditor.cpp and resetKeyMappingsToMaxCallback() in KeyMappingSettingsPanel.h
const azerty = { 'New object': 'Cmd+&amp;', 'New msg': 'Cmd+é', 'New floatbox': 'Cmd+"', 'New listbox': "Cmd+'", 'New comment': 'Cmd+(' };
const max = {
  'New object': 'N', 'New msg': 'M', 'New floatbox': 'F', 'New comment': 'C', 'New bng': 'B', 'New tgl': 'T', 'New nbx': 'I', 'New vsl': 'S',
  'New listbox': '', 'New hsl': '', 'New vradio': '', 'New hradio': '', 'New vu': '', 'New garray': '', 'New graph': '', 'New cnv': '',
};

function shortcut(command, pd) {
  const styles = { pd, azerty: azerty[command] ?? pd, max: max[command] ?? pd };
  if (styles.azerty === pd && styles.max === pd) return keys(pd);
  return Object.entries(styles).map(([style, shortcut]) => `<span class="shortcut ${style}">${keys(shortcut)}</span>`).join('');
}

export default function plugdata({ base }) {
  // Screenshots are served from public/ rather than by Astro, to offer the script's own 1x and @2x files.
  // Those in other themes are in a folder per theme, which ThemeProvider.astro switches to
  async function screenshot(properties) {
    const name = properties.src.split('/images/plugdata/')[1].replace('.webp', '');
    const url = `${base}/images/plugdata/${name}`;
    const folder = new URL('../content/docs/images/plugdata/', import.meta.url).pathname;
    const { width, height } = await sharp(`${folder}${name}.webp`).metadata();
    const themes = readdirSync(folder).filter((theme) => existsSync(`${folder}${theme}/${name}.webp`));
    Object.assign(properties, { src: `${url}.webp`, srcSet: `${url}@2x.webp 2x`, width, height, loading: 'lazy', decoding: 'async' });
    if (themes.length) properties.dataThemes = themes.join(' ');
  }

  function transform(node, linked, images) {
    const { tagName, properties } = node;

    if (tagName === 'pre') {
      const code = node.children[0];
      const source = textOf(code).trimEnd();
      const lang = code.properties?.className?.[0]?.replace('language-', '');
      if (/^#[XN] /.test(source)) return element('code-box', { label: 'Pd patch', collapsible: true }, [text(source)]);
      // plugdata can't paste "[object args]", so Copy gives it patch text
      const object = source.match(/^\[(.+)\]$/);
      if (object) return element('code-box', { label: 'Object', copy: `#X obj 0 0 ${object[1].replace(/[$,;]/g, '\\$&')};` }, [text(source)]);
      return element('code-box', { label: { bash: 'Terminal', json: 'JSON' }[lang] ?? 'Code' }, [text(source)]);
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
        if (child.value === '</kbd>' && merged.at(-2)?.value?.startsWith('<kbd data-command=')) {
          merged.splice(-2, 2, { type: 'raw', value: shortcut(merged.at(-2).value.split('"')[1], merged.at(-1).value) });
        } else if (child.type === 'text' && merged.at(-1)?.type === 'text') merged.at(-1).value += child.value;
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
    const blocks = tree.children.filter((node) => node.type === 'element');
    blocks.forEach((node, i) => {
      const image = blocks[i - 1]?.children[0];
      if (node.properties.collapsible && image?.tagName === 'img') node.properties['image-width'] = image.properties.width;
    });
  };
}
