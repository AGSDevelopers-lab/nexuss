import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
}

export function PageContainer({
  children,
}: PageContainerProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-background">
      <div className="mx-auto h-full w-full p-6">
        {children}
      </div>
    </main>
  );
}