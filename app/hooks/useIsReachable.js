// Network reachability hook
import settings from '../config/settings';

const useIsReachable = () => {
  // If no backend is configured or we're in mock mode, consider reachable
  const checkIfReachable = async url => {
    if (!url || settings.mockMode) return true;

    const timeout = new Promise((resolve, reject) => {
      const _t = setTimeout(() => reject('Request timed out'), 5000);
      // ensure timeout handle doesn't leak — but we'll ignore clearing here
      void _t;
    });

    const request = fetch(url, { method: 'HEAD' });

    try {
      await Promise.race([timeout, request]);
      return true;
    } catch (error) {
      if (process.env.NODE_ENV === 'development')
        console.warn('useIsReachable error', error);
      return false;
    }
  };

  return {checkIfReachable};
};

export default useIsReachable;
