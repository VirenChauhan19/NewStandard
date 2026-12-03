const fs = require('node:fs');
const path = require('node:path');

const repository = path.dirname(__dirname);
const publicMedia = path.join(__dirname, 'pages-media');
const output = path.join(repository, '_site');

let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')
  .replaceAll('../assets/', 'assets/');

// The localhost demo can contain private presentation assets. Pages can only
// publish files added explicitly to pages-media.
if (!fs.existsSync(path.join(publicMedia, 'new-standard-logo.jpg'))) {
  html = html
    .replace(/<img class="ns-demo-wordmark__image"[^>]*>\s*/g, '')
    .replace('type="image/png" sizes="64x64" href="media/new-standard-favicon.png"', 'type="image/svg+xml" href="media/concept-icon.svg"')
    .replace(/<link rel="apple-touch-icon"[^>]*>\s*/, '')
    .replace('media/new-standard-track-photo.jpg" width="2560" height="1440" alt="Three New Standard Track Club runners standing together on a track"', 'media/running-hero.jpg" width="1700" height="1133" alt="Runners on an outdoor track in the evening"')
    .replace('media/new-standard-race-photo.jpg" width="1280" height="720" alt="New Standard runners racing in a cross-country pack"', 'media/training-story.jpg" width="1700" height="1133" alt="Athletes training together on an outdoor running track"')
    .replace('.ns-story__media .ns-demo-story-photo{object-view-box:inset(18% 0 0);', '.ns-story__media .ns-demo-story-photo{')
    .replace('media/getting-faster-thumbnail.jpg" width="1280" height="720"', 'media/film-poster.jpg" width="1700" height="1133"');
}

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
fs.writeFileSync(path.join(output, 'index.html'), html);
fs.writeFileSync(path.join(output, 'media', 'credits.txt'), fs.readFileSync(path.join(__dirname, 'pages-media-credits.txt')));
console.log(`Built the storefront preview in ${output}`);
