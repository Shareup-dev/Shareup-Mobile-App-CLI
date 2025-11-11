// Simple unauthorized event registry.
// Other modules can register a callback to be invoked when a 401 occurs.

const listeners = new Set();

export const onUnauthorized = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const triggerUnauthorized = () => {
  for (const cb of Array.from(listeners)) {
    try {
      cb();
    } catch (error) {
      // swallow errors from listeners
      // console.debug('unauthorized listener error', error);
    }
  }
};

export default { onUnauthorized, triggerUnauthorized };
