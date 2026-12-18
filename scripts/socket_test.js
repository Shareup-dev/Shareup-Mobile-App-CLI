/* eslint-env node */
/*
  Simple socket.io client test script.
  Usage: node scripts/socket_test.js
  It builds a JWT (HMAC-SHA256) using the env var TEST_JWT_SECRET or default 'shareuptime-secret'
  and attempts to connect to http://localhost:4000 using socket.io-client installed at the repo root.
*/
const crypto = require('crypto');
const path = require('path');

try {
  const header = Buffer.from(
    JSON.stringify({alg: 'HS256', typ: 'JWT'}),
  ).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({userId: 'localtest', iat: Math.floor(Date.now() / 1000)}),
  ).toString('base64url');
  const secret = process.env.TEST_JWT_SECRET || 'shareuptime-secret';
  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${header}.${payload}`)
    .digest('base64url');
  const token = `${header}.${payload}.${signature}`;
  console.log('TOKEN', token);

  const clientPath = path.resolve(
    __dirname,
    '..',
    'node_modules',
    'socket.io-client',
  );
  const io = require(clientPath);

  const socket = io('http://localhost:4000', {
    auth: {token},
    transports: ['websocket', 'polling'],
    reconnection: false,
  });

  socket.on('connect', () => {
    console.log('CLIENT: connected', socket.id);
    socket.close();
    process.exit(0);
  });

  socket.on('connect_error', err => {
    console.error('CLIENT: connect_error', err && err.message);
    if (err && err.stack) console.error(err.stack);
    process.exit(1);
  });

  setTimeout(() => {
    console.error('CLIENT: timeout');
    process.exit(2);
  }, 8000);
} catch (e) {
  console.error('ERR', e && e.stack);
  process.exit(3);
}
