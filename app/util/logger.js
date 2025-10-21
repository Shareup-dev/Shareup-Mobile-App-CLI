let Bugsnag;
try {
  // optional dependency in some environments
  // require used to avoid static import errors in test envs
  Bugsnag = require('@bugsnag/expo');
} catch (e) {
  Bugsnag = null;
}

const log = (error) => {
  if (Bugsnag && typeof Bugsnag.notify === 'function') Bugsnag.notify(error);
  else if (process.env.NODE_ENV === 'development') console.warn('Logger:', error);
};
const start = () => {
  if (Bugsnag && typeof Bugsnag.start === 'function') Bugsnag.start();
};

export default {
  log,
  start,
};
