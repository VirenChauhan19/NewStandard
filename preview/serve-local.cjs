const http = require('node:http');
const { createReadStream } = require('node:fs');
const { stat } = require('node:fs/promises');
const path = require('node:path');

require('./build-pages.cjs');

const host = '127.0.0.1';
const port = Number(process.env.NS_PREVIEW_PORT || 4173);
const output = path.resolve(__dirname, '../_site');
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  const pathname = request.url.split('?')[0];
  const resource = /^\/((?:assets\/|media\/)?[\w-][\w.-]*\.(?:html|css|js|jpg|png|svg|webp|woff2|txt))$/.exec(pathname);
  const file = pathname === '/'
    ? path.join(output, 'index.html')
    : resource && path.join(output, resource[1]);
  const contentType = file && contentTypes[path.extname(file)];
  const info = contentType && await stat(file).catch(() => null);

  if (!info?.isFile()) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    return;
  }

  response.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': info.size,
    'Cache-Control': 'no-cache',
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(file).on('error', () => response.destroy()).pipe(response);
});

server.on('error', (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => {
  console.log(`New Standard preview: http://${host}:${port}/`);
});
