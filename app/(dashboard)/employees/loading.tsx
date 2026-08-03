import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="space-y-6">
      <Skeleton className="h-10 w-72" />

      <Skeleton className="h-20 w-full rounded-xl" />

      <Skeleton className="h-162.5 w-full rounded-xl" />
    </main>
  );
}