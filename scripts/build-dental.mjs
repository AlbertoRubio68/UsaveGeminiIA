import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'tailwindcss';
import { content } from '../src/dental/content.mjs';
import { renderPage } from '../src/dental/page.mjs';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'src/dental/generated');
const pages = Object.keys(content).map(lang => [content[lang].slug, renderPage(lang)]);
const styles = await compile('@import "tailwindcss";', {
  base: root,
  loadStylesheet: async (id, base) => {
    const file = id.startsWith('.') ? path.resolve(base, id) : require.resolve(id + '/index.css');
    return {path: file, base: path.dirname(file), content: await readFile(file, 'utf8')};
  },
});
const portraitStyles = await readFile(path.join(root, 'src/dental/portraits.css'), 'utf8');
const utilities = new Set(pages.flatMap(([,html]) =>
  [...html.matchAll(/\bclass="([^"]+)"/g)].flatMap(([,classes]) => classes.split(/\s+/))));
await mkdir(path.join(output, 'assets'), {recursive: true});
await Promise.all([
  ...pages.map(([name, page]) => writeFile(path.join(output, name), page)),
  writeFile(path.join(output, 'assets/dental.css'), styles.build([...utilities].sort()) + '\n' + portraitStyles),
]);
