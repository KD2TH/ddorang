"use client";

import { useHealthQuery } from "./useHealthQuery";

export function HealthStatus() {
  const { data, isLoading, isError, error } = useHealthQuery();

  if (isLoading) return <p>Checking API health...</p>;
  if (isError) return <p>Health check failed: {(error as Error).message}</p>;

  return (
    <p>
      API status: <strong>{data?.status}</strong> (checked at {data?.timestamp})
    </p>
  );
}
