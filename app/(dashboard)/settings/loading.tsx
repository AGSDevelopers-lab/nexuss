import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="space-y-6">

      <Skeleton className="h-10 w-64" />

      <Skeleton className="h-28 w-full rounded-xl" />

      <Skeleton className="h-225 w-full rounded-xl" />

    </main>
  );
}