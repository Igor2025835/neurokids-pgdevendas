const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname);
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { 'Allow': 'GET, HEAD' });
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }

  const relativePath = pathname === '/' ? 'index.html' : /^\/2\/?$/.test(pathname) ? 'version-2.html' : pathname.replace(/^\/+/, '');
  const filePath = path.resolve(root, relativePath);
  if (!filePath.startsWith(root + path.sep) || !contentTypes[path.extname(filePath).toLowerCase()]) {
    response.writeHead(404);
    response.end();
    return;
  }

  fs.readFile(filePath, (error, contents) => {
    if (error) {
      response.writeHead(404);
      response.end();
      return;
    }
    const range=request.headers.range;
    if(range&&path.extname(filePath).toLowerCase()==='.mp4'){
      const match=/^bytes=(\d+)-(\d*)$/.exec(range);
      const start=match?Number(match[1]):NaN;
      const end=match&&match[2]?Math.min(Number(match[2]),contents.length-1):contents.length-1;
      if(!Number.isSafeInteger(start)||start<0||start>=contents.length||end<start){response.writeHead(416,{'Content-Range':`bytes */${contents.length}`});response.end();return;}
      response.writeHead(206,{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${contents.length}`,'Content-Length':end-start+1,'X-Content-Type-Options':'nosniff'});
      response.end(request.method==='HEAD'?undefined:contents.subarray(start,end+1));return;
    }
    response.writeHead(200, {
      'Accept-Ranges':path.extname(filePath).toLowerCase()==='.mp4'?'bytes':'none',
      'Content-Length':contents.length,
      'Cache-Control': 'no-store',
      'Content-Type': contentTypes[path.extname(filePath).toLowerCase()],
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    });
    response.end(request.method === 'HEAD' ? undefined : contents);
  });
}).listen(4173, '127.0.0.1', () => console.log('Local preview: http://localhost:4173'));
