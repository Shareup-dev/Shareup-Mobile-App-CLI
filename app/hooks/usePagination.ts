import {useEffect, useState} from 'react';

const usePagination = (
  pageSize: number,
  initPageNumber: number,
  paginationService: (
    pageNo: number,
    pageSize: number,
  ) => Promise<{data: unknown[]}>,
) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [pageNo, setPageNo] = useState<number>(initPageNumber);
  const [endReached, setEndReached] = useState<boolean>(false);
  const [data, setData] = useState<unknown[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const {data} = await paginationService(pageNo, pageSize);
        setData(data);
        if (data.length < pageSize) setEndReached(true);
        else if (endReached) setEndReached(false);
      } catch (e) {
        console.error(e);
      }

      setLoading(false);
    };

    fetchData();
    // Note: if `paginationService` is re-created frequently by a parent component,
    // consider wrapping that function in useCallback to avoid refetch loops.
  }, [pageNo, pageSize, endReached, paginationService]);

  const onBeforeReachEnd = () => {
    if (endReached) return;
    else {
      setPageNo(prev => prev + 1);
    }
  };

  return {
    data,
    endReached,
    loading,
    onBeforeReachEnd,
    pageNo,
  };
};

export type paginationType = {
  data: unknown[];
  endReached: boolean;
  loading: boolean;
  onBeforeReachEnd: () => void;
  pageNo: number;
};

export default usePagination;
