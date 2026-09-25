import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="space-y-6">
      <Skeleton className="h-10 w-72" />

      <Skeleton className="h-20 w-full rounded-xl" />

      <Skeleton className="h-130 w-full rounded-xl" />
    </main>
  );
}