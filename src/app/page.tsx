import { HealthStatus } from "@/features/health/HealthStatus";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-zinc-50 p-16 font-sans dark:bg-black">
      <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
        ddorang
      </h1>
      <HealthStatus />
    </div>
  );
}
