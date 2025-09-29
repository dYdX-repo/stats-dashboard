import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { IAffiliateStats } from "@/constants/affiliates";

const affiliatesBaseUrl = import.meta.env.VITE_FUUL_API_BASE_URL;

export const useEpochLeaderboard = (
  startDate?: string,
  endDate?: string,
  address?: string,
  page: number = 1
) => {
  const [total, setTotal] = useState(0);
  const [affiliatesPages, setAffiliatesPages] = useState<
    Record<number, IAffiliateStats[]>
  >({});

  const fetchEpochLeaderboard = async () => {
    const endpoint = `${affiliatesBaseUrl}/v1/leaderboard/epoch/search`;

    const filters = [
      {
        criteria: "start_date",
        value: [startDate],
      },
      {
        criteria: "end_date",
        value: [endDate],
      },
    ];

    if (address) {
      filters.push({
        criteria: "address",
        value: [address],
      });
    }

    const body = {
      rank_by: "referred_users",
      filters,
      pagination: { page, pageSize: 10 },
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch epoch leaderboard");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["epochLeaderboard", page, startDate, endDate, address],
    queryFn: fetchEpochLeaderboard,
    enabled: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  useEffect(() => {
    // Reset pages when filters change. Page is reset outside.
    setAffiliatesPages({});
  }, [startDate, endDate, address]);

  useEffect(() => {
    // Also reset when page is 1 (indicating a new filter/week selection)
    if (page === 1) {
      setAffiliatesPages({});
    }
  }, [page, startDate, endDate]);

  useEffect(() => {
    if (data?.results) {
      setAffiliatesPages((prev) => ({
        ...prev,
        [data.pagination.page]: data.results,
      }));
      setTotal(data.total);
    }
  }, [data]);

  const affiliates = Object.values(affiliatesPages).flat();

  return { affiliates, total, isLoading, error };
};
