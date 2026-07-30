"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

function formatSegment(segment: string) {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function AppBreadcrumb() {
  const pathname = usePathname();

  const segments = pathname
    .split("/")
    .filter(Boolean)
    .filter((segment) => segment !== "dashboard");

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          {segments.length === 0 ? (
            <BreadcrumbPage className="font-semibold">
              Dashboard
            </BreadcrumbPage>
          ) : (
            <Link href="/dashboard">
              <BreadcrumbLink>Dashboard</BreadcrumbLink>
            </Link>
          )}
        </BreadcrumbItem>

        {segments.map((segment, index) => {
          const href = `/dashboard/${segments
            .slice(0, index + 1)
            .join("/")}`;

          const isLast = index === segments.length - 1;

          return (
            <div
              key={href}
              className="flex items-center"
            >
              <BreadcrumbSeparator />

              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="font-medium">
                    {formatSegment(segment)}
                  </BreadcrumbPage>
                ) : (
                  <Link href={href}>
                    <BreadcrumbLink>
                      {formatSegment(segment)}
                    </BreadcrumbLink>
                  </Link>
                )}
              </BreadcrumbItem>
            </div>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}