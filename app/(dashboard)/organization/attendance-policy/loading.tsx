export default function Loading() {
  return (
    <main className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-72 rounded-md bg-muted" />
        <div className="h-4 w-96 rounded-md bg-muted" />
      </div>

      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-52 rounded-xl border bg-muted/30"
        />
      ))}
    </main>
  );
}