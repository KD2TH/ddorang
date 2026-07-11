import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/axios";

interface HealthResponse {
  status: string;
  timestamp: string;
}

async function fetchHealth(): Promise<HealthResponse> {
  const { data } = await api.get<HealthResponse>("/health");
  return data;
}

export function useHealthQuery() {
  return useQuery({
    queryKey: ["health"],
    queryFn: fetchHealth,
  });
}
