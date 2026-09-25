"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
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

  const segments = pathname.split("/").filter(Boolean);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          {segments.length === 0 ? (
            <BreadcrumbPage className="font-semibold">
              Dashboard
            </BreadcrumbPage>
          ) : (
            <Link
              href="/"
              className="transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
          )}
        </BreadcrumbItem>

        {segments.map((segment, index) => {
          const href = `/${segments
            .slice(0, index + 1)
            .join("/")}`;

          const isLast = index === segments.length - 1;

          return (
            <React.Fragment key={href}>
              <BreadcrumbSeparator />

              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="font-medium">
                    {formatSegment(segment)}
                  </BreadcrumbPage>
                ) : (
                  <Link
                    href={href}
                    className="transition-colors hover:text-foreground"
                  >
                    {formatSegment(segment)}
                  </Link>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}