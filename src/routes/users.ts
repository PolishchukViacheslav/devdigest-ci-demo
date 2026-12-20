import type { IncomingMessage, ServerResponse } from 'node:http';
import { findUserById, searchUsers } from '../db.js';

function send(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

/** GET /users/:id and GET /users?q=text */
export function handleUsers(req: IncomingMessage, res: ServerResponse): void {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const match = /^\/users\/(\d+)$/.exec(url.pathname);
  if (match) {
    const user = findUserById(Number(match[1]));
    if (!user) return send(res, 404, { error: 'not_found' });
    return send(res, 200, user);
  }
  if (url.pathname === '/users') {
    const q = url.searchParams.get('q') ?? '';
    return send(res, 200, searchUsers(q));
  }
  send(res, 404, { error: 'not_found' });
}
