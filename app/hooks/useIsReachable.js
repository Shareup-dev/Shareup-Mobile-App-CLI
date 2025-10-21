
// Network reachability hook

const useIsReachable = () => {
  //   const [isReachable, setIsReachable] = useState(false);

  const checkIfReachable = async url => {
    const timeout = new Promise((resolve, reject) => {
      setTimeout(reject, 5000, 'Request timed out');
    });

    const request = fetch(url);

    try {
      await Promise.race([timeout, request]);
      return true;
    } catch (error) {
      if (process.env.NODE_ENV === 'development') console.warn('useIsReachable error', error);
      return false;
    }
  };

  return {checkIfReachable};
};

export default useIsReachable;
