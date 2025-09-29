import { useEffect, useState } from "react";

import { useQuery } from "@tanstack/react-query";

import { IAffiliateStats } from "@/constants/affiliates";
import { useDateRange } from "@/contexts/DateRangeContext";

const affiliatesBaseUrl = import.meta.env.VITE_FUUL_API_BASE_URL;

export const useAffiliatesLeaderboard = () => {
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [affiliatesPages, setAffiliatesPages] = useState<
    Record<number, IAffiliateStats[]>
  >({});
  const { startDate, endDate, isCustomDateRange } = useDateRange();

  const fetchAffiliateStats = async () => {
    // Determine which endpoint to use based on date selection
    const endpoint =
      isCustomDateRange && startDate && endDate
        ? `${affiliatesBaseUrl}/v1/leaderboard/epoch/search`
        : `${affiliatesBaseUrl}/v1/leaderboard/search`;

    // Prepare request body based on endpoint
    const body =
      isCustomDateRange && startDate && endDate
        ? {
            filters: [
              {
                criteria: "start_date",
                value: [startDate.toISOString().split("T")[0]],
              },
              {
                criteria: "end_date",
                value: [endDate.toISOString().split("T")[0]],
              },
            ],
            pagination: { page, pageSize: 10 },
          }
        : {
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

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const { data } = useQuery({
    queryKey: [
      "affiliatesLeaderboard",
      page,
      startDate,
      endDate,
      isCustomDateRange,
    ],
    queryFn: fetchAffiliateStats,
    enabled: Boolean(page),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (data?.results) {
      setAffiliatesPages((prev) => ({
        ...prev,
        [data.pagination.page]: data.results,
      }));
      setTotal(data.total);
    }
  }, [data]);

  // merge all the affiliatesPages into a single array
  const affiliates = Object.values(affiliatesPages).flat();

  return { affiliates, total, page, setPage };
};
