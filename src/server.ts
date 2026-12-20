import { createServer } from 'node:http';
import { handleUsers } from './routes/users.js';
import { handleExport } from './routes/export.js';

const port = Number(process.env.PORT ?? 8080);

createServer((req, res) => {
  if (req.url?.startsWith('/users')) return handleUsers(req, res);
  if (req.url?.startsWith('/export')) return handleExport(req, res);
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end('ok');
}).listen(port, () => {
  console.log(`listening on :${port}`);
});
