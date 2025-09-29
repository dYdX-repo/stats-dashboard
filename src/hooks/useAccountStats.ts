import { useQuery } from "@tanstack/react-query";
import { IAffiliateStats } from "@/constants/affiliates";

const affiliatesBaseUrl = import.meta.env.VITE_FUUL_API_BASE_URL;

export const useAccountStats = (address: string) => {
  const fetchAccountStats = async () => {
    if (!address || !address.trim()) {
      throw new Error("Address is required");
    }

    const endpoint = `${affiliatesBaseUrl}/v1/leaderboard/account/${address}`;

    try {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch account stats: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const { data, isLoading, error, refetch } = useQuery<IAffiliateStats>({
    queryKey: ["accountStats", address],
    queryFn: fetchAccountStats,
    enabled: Boolean(address && address.trim()),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    retry: 2,
  });

  return {
    accountStats: data,
    isLoading,
    error,
    refetch,
  };
};
