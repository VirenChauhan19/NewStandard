const fs = require('node:fs');
const path = require('node:path');
const { renderPages } = require('./pages.cjs');

const repository = path.dirname(__dirname);
const publicMedia = path.join(__dirname, 'pages-media');
const output = path.join(repository, '_site');

const source = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
  .replaceAll('../assets/', 'assets/');
const pages = renderPages(source);
const html = [...pages.values()].join('\n');

const assets = new Set([...html.matchAll(/(?:src|href)="assets\/([\w.-]+)"/g)].map((match) => match[1]));
for (const file of assets) {
  if (path.extname(file) !== '.css') continue;
  const stylesheet = fs.readFileSync(path.join(repository, 'assets', file), 'utf8');
  for (const match of stylesheet.matchAll(/url\(['"]?([\w.-]+\.woff2)['"]?\)/g)) assets.add(match[1]);
}

const media = new Set([...html.matchAll(/(?:src|href)="media\/([\w.-]+)"/g)].map((match) => match[1]));
fs.mkdirSync(output, { recursive: true });
for (const [folder, source, files] of [
  ['assets', path.join(repository, 'assets'), assets],
  ['media', publicMedia, media],
]) {
  const target = path.join(output, folder);
  fs.mkdirSync(target, { recursive: true });
  for (const file of files) fs.copyFileSync(path.join(source, file), path.join(target, file));
}
for (const [file, content] of pages) fs.writeFileSync(path.join(output, file), content);
for (const file of ['preview-pages.css', 'storefront.js']) {
  fs.copyFileSync(path.join(__dirname, file), path.join(output, file));
}
fs.writeFileSync(path.join(output, 'media', 'credits.txt'), fs.readFileSync(path.join(__dirname, 'pages-media-credits.txt')));
console.log(`Built the storefront preview in ${output}`);
