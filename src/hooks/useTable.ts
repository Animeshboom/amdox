import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

interface UseTableOptions<T> {
  queryKey: unknown[];
  queryFn: (params: { page: number; limit: number; search?: string }) => Promise<{ data: T[]; total: number }>;
  initialPage?: number;
  initialLimit?: number;
}

export function useTable<T>({
  queryKey,
  queryFn,
  initialPage = 1,
  initialLimit = 10,
}: UseTableOptions<T>) {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [search, setSearch] = useState("");

  const { data, isLoading, error, isFetching, refetch } = useQuery({
    queryKey: [...queryKey, { page, limit, search }],
    queryFn: () => queryFn({ page, limit, search }),
    placeholderData: (previousData) => previousData, // keep previous data while fetching
  });

  const pagination = useMemo(() => {
    const total = data?.total || 0;
    const totalPages = Math.ceil(total / limit);
    return {
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }, [data?.total, limit, page]);

  return {
    data: data?.data || [],
    isLoading,
    isFetching,
    error,
    page,
    limit,
    search,
    setPage,
    setLimit,
    setSearch,
    pagination,
    refetch,
  };
}
