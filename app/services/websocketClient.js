/* eslint-disable no-unused-vars */
import {io} from 'socket.io-client';
import settings from '../config/settings';

// Simple event emitter with unsubscribe handle
const listeners = new Map();
const on = (event, cb) => {
  const set = listeners.get(event) || new Set();
  set.add(cb);
  listeners.set(event, set);
  return () => {
    const s = listeners.get(event);
    if (s) s.delete(cb);
  };
};
const emitLocal = (event, data) => {
  const set = listeners.get(event);
  if (!set) return;
  for (const cb of Array.from(set)) {
    try {
      cb(data);
    } catch (e) {
      // swallow listener errors to avoid breaking emitter
      if (process.env.NODE_ENV === 'development')
        console.warn('websocket listener error', e);
    }
  }
};

let socket = null;
// currentToken may be useful for future reconnection logic; keep as underscore-prefixed to avoid linter
let _currentToken = null;

// declare connect/disconnect so we can assign mock or real implementations
let connect;
let disconnect;

const getWsUrl = () => {
  const api = settings.apiUrl || '';
  if (api.startsWith('https://')) return api.replace('https://', 'wss:');
  if (api.startsWith('http://')) return api.replace('http://', 'ws:');
  return api;
};

// If mockMode is enabled (frontend-only), don't attempt socket.io connections.
if (!settings.apiUrl || settings.mockMode) {
  if (process.env.NODE_ENV === 'development')
    console.info('websocketClient: running in mock mode (no remote socket)');
  connect = async () => null;
  disconnect = () => {};
}

// Exponential backoff helper
const wait = ms => new Promise(res => setTimeout(res, ms));

connect = async (token, opts = {}) => {
  _currentToken = token;
  if (socket && socket.connected) return socket;

  const base = getWsUrl();
  const maxAttempts = opts.maxAttempts || 5;
  let attempt = 0;

  while (attempt < maxAttempts) {
    try {
      socket = io(base, {
        path: '/socket.io',
        // allow polling fallback if websocket is not available
        transports: ['websocket', 'polling'],
        auth: {token: token || undefined},
        reconnection: false,
      });

      socket.on('connect', () => {
        emitLocal('connect', {id: socket.id});
        if (process.env.NODE_ENV === 'development')
          console.debug('[ws] connected', socket.id);
      });

      socket.on('disconnect', reason => {
        emitLocal('disconnect', reason);
        if (process.env.NODE_ENV === 'development')
          console.debug('[ws] disconnect', reason);
      });

      socket.on('notification', data => emitLocal('notification', data));
      socket.on('new_message', data => emitLocal('new_message', data));
      socket.on('connect_error', err => {
        emitLocal('connect_error', err);
        if (process.env.NODE_ENV === 'development')
          console.warn('[ws] connect_error', err && err.message);
      });

      // wait briefly to see if it connects synchronously
      await wait(150);
      if (socket && socket.connected) return socket;

      // If not connected, clean up and retry
      try {
        socket?.close?.();
        socket = null;
      } catch (e) {
        if (process.env.NODE_ENV === 'development')
          console.warn('websocket close error', e);
      }
      attempt += 1;
      const backoff = Math.min(1000 * 2 ** attempt, 8000);
      if (process.env.NODE_ENV === 'development')
        console.debug(`[ws] retry attempt ${attempt}, backoff ${backoff}ms`);
      await wait(backoff);
    } catch (e) {
      // swallow and retry
      attempt += 1;
      const backoff = Math.min(1000 * 2 ** attempt, 8000);
      if (process.env.NODE_ENV === 'development')
        console.warn('[ws] connect exception, retrying', e && e.message);
      await wait(backoff);
    }
  }

  // final attempt returned whatever socket is (possibly null)
  return socket;
};

disconnect = () => {
  try {
    socket?.disconnect();
  } catch (e) {
    if (process.env.NODE_ENV === 'development')
      console.warn('websocket disconnect error', e);
  }
  socket = null;
  _currentToken = null;
};

export default {
  connect,
  disconnect,
  on,
  emitLocal,
};
