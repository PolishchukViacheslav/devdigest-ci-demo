import { exec } from 'node:child_process';
import type { IncomingMessage, ServerResponse } from 'node:http';

/** GET /export?name=<file> — packs the user's export file and returns the archive path. */
export function handleExport(req: IncomingMessage, res: ServerResponse): void {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const name = url.searchParams.get('name') ?? 'users';
  exec(`tar -czf /tmp/${name}.tgz ./exports/${name}.csv`, (err) => {
    if (err) {
      res.writeHead(500, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'export_failed' }));
      return;
    }
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ archive: `/tmp/${name}.tgz` }));
  });
}
