import { useQuery } from "@tanstack/react-query";

const affiliatesBaseUrl = import.meta.env.VITE_FUUL_API_BASE_URL;

export const useAffiliatesInfo = () => {
  const fetchProgramStats = async () => {
    const endpoint = `${affiliatesBaseUrl}/v1/community/program-stats`;

    try {
      const res = await fetch(endpoint, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      const data = await res.json();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const fetchLastUpdated = async () => {
    const endpoint = `${affiliatesBaseUrl}/v1/last-updated`;

    try {
      const res = await fetch(endpoint, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      const data = await res.json();

      return data;
    } catch (error) {
      throw error;
    }
  };

  const programStatsQuery = useQuery({
    queryKey: ["programStats"],
    queryFn: fetchProgramStats,
  });

  const lastUpdatedQuery = useQuery({
    queryKey: ["lastUpdated"],
    queryFn: fetchLastUpdated,
  });

  return {
    programStatsQuery,
    lastUpdatedQuery,
  };
};
