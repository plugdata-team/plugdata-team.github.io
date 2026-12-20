// The object documentation from the plugdata repository, fetched by scripts/fetch-docs.mjs
import { readdirSync, readFileSync } from 'node:fs';

const ROOT = '.plugdata/Resources/Documentation';
const ORIGINS = ['vanilla', 'ELSE', 'plugdata', 'cyclone', 'heavylib', 'pdlua', 'Gem'];

export const objects = readdirSync(ROOT)
  .flatMap((origin) =>
    readdirSync(`${ROOT}/${origin}`)
      .filter((file) => file.endsWith('.json'))
      .map((file) => {
        const name = file.slice(0, -'.json'.length);
        const data = JSON.parse(readFileSync(`${ROOT}/${origin}/${file}`, 'utf8'));
        const [display = name, ...aliases] = data.title ?? [];
        const path = `/reference/${origin}/${name.replaceAll(' ', '-')}/`;
        return { key: `${origin}/${name}`, origin, name, display, aliases, path, data };
      }),
  )
  .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()) || a.origin.localeCompare(b.origin));

export const isSignal = (port) => port.messages.some(({ type }) => type.toLowerCase().includes('signal'));

const priority = ({ origin }) => ORIGINS.indexOf(origin) + 1 || ORIGINS.length + 1;
const names = new Map();
const aliases = new Map();
const add = (map, name, object) => name && !map.has(name) && map.set(name, object);
for (const object of [...objects].sort((a, b) => priority(a) - priority(b))) {
  add(names, object.name, object);
  add(names, object.display, object);
  object.aliases.forEach((alias) => add(aliases, alias, object));
  for (const name of [object.name, object.display, ...object.aliases]) add(aliases, `${object.origin.toLowerCase()}/${name}`, object);
}

// Finds the object meant by the text between brackets, library prefix and arguments included
export function resolve(text) {
  const [first, second] = text.trim().replace(/^\w+\//, (library) => library.toLowerCase()).split(/\s+/);
  return (second && names.get(`${first}-${second}`)) || names.get(first) || aliases.get(first);
}
