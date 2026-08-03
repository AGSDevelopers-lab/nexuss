"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { useState } from "react";

import { navigation } from "@/constants/navigation";
import { cn } from "@/lib/utils";

export function NavMain() {
  const pathname = usePathname();

  const [openMenus, setOpenMenus] = useState<
    Record<string, boolean>
  >({
    Organization: true,
  });

  const toggleMenu = (title: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <nav className="flex flex-col gap-1">
      {navigation.map((item) => {
        const Icon = item.icon;

        const hasChildren =
          item.children &&
          item.children.length > 0;

        if (hasChildren) {
          return (
            <div key={item.title}>
              <button
                onClick={() =>
                  toggleMenu(item.title)
                }
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-accent"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5" />

                  {item.title}
                </div>

                {openMenus[item.title] ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>

              {openMenus[item.title] && (
                <div className="ml-9 mt-1 flex flex-col gap-1">
                  {item.children!.map((child) => {
                    const active =
                      pathname === child.href;

                    return (
                      <Link
                        key={child.href}
                        href={child.href!}
                        className={cn(
                          "rounded-lg px-3 py-2 text-sm transition-colors",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-accent"
                        )}
                      >
                        {child.title}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        const active =
          pathname === item.href ||
          (item.href &&
            item.href !== "/dashboard" &&
            pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href!}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent"
            )}
          >
            <Icon className="h-5 w-5" />

            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}