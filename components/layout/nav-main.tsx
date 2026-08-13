"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import {
  useEffect,
  useState,
} from "react";

import {
  navigation,
  type NavigationItem,
} from "@/constants/navigation";

import { cn } from "@/lib/utils";

function isPathActive(
  href: string | undefined,
  pathname: string,
) {
  if (!href) {
    return false;
  }

  return (
    pathname === href ||
    (href !== "/dashboard" &&
      pathname.startsWith(`${href}/`))
  );
}

function hasActiveChild(
  item: NavigationItem,
  pathname: string,
): boolean {
  if (isPathActive(item.href, pathname)) {
    return true;
  }

  return (
    item.children?.some((child) =>
      hasActiveChild(child, pathname),
    ) ?? false
  );
}

interface NavigationNodeProps {
  item: NavigationItem;
  pathname: string;
  level: number;
  menuKey: string;
  openMenus: Record<string, boolean>;
  toggleMenu: (key: string) => void;
}

function NavigationNode({
  item,
  pathname,
  level,
  menuKey,
  openMenus,
  toggleMenu,
}: NavigationNodeProps) {
  const hasChildren =
    !!item.children &&
    item.children.length > 0;

  const active = isPathActive(
    item.href,
    pathname,
  );

  const childActive =
    hasActiveChild(item, pathname);

  if (hasChildren) {
    const isOpen =
      openMenus[menuKey] ?? false;

    return (
      <div>
        <button
          type="button"
          onClick={() =>
            toggleMenu(menuKey)
          }
          className={cn(
            "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
            childActive
              ? "text-foreground"
              : "text-muted-foreground",
            "hover:bg-accent",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-3",
              level > 0 && "pl-2",
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />

            <span>{item.title}</span>
          </div>

          {isOpen ? (
            <ChevronDown className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0" />
          )}
        </button>

        {isOpen && (
          <div
            className={cn(
              "mt-1 flex flex-col gap-1",
              level === 0
                ? "ml-9"
                : "ml-7 border-l pl-3",
            )}
          >
            {item.children!.map(
              (child) => {
                const childKey = `${menuKey}-${child.title}`;

                return (
                  <NavigationNode
                    key={childKey}
                    item={child}
                    pathname={pathname}
                    level={level + 1}
                    menuKey={childKey}
                    openMenus={openMenus}
                    toggleMenu={
                      toggleMenu
                    }
                  />
                );
              },
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href ?? "#"}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-accent",
      )}
    >
      <item.icon className="h-5 w-5 shrink-0" />

      <span>{item.title}</span>
    </Link>
  );
}

export function NavMain() {
  const pathname = usePathname();

  const [mounted, setMounted] =
    useState(false);

  const [openMenus, setOpenMenus] =
    useState<Record<string, boolean>>({
      Organization: true,
      "Organization-Overview": true,
    });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    navigation.forEach((item) => {
      if (!item.children) {
        return;
      }

      const itemKey = item.title;

      if (
        hasActiveChild(
          item,
          pathname,
        )
      ) {
        setOpenMenus((prev) => ({
          ...prev,
          [itemKey]: true,
        }));
      }

      item.children.forEach(
        (child) => {
          if (!child.children) {
            return;
          }

          const childKey =
            `${itemKey}-${child.title}`;

          if (
            hasActiveChild(
              child,
              pathname,
            )
          ) {
            setOpenMenus((prev) => ({
              ...prev,
              [itemKey]: true,
              [childKey]: true,
            }));
          }
        },
      );
    });
  }, [pathname, mounted]);

  // Critical hydration protection.
  // Server and first client render both return
  // the exact same markup.
  if (!mounted) {
    return (
      <nav
        className="flex flex-col gap-1"
        aria-hidden="true"
      >
        <div className="h-10 rounded-xl" />
        <div className="h-10 rounded-xl" />
        <div className="h-10 rounded-xl" />
      </nav>
    );
  }

  return (
    <nav className="flex flex-col gap-1">
      {navigation.map((item) => (
        <NavigationNode
          key={item.title}
          item={item}
          pathname={pathname}
          level={0}
          menuKey={item.title}
          openMenus={openMenus}
          toggleMenu={(key) =>
            setOpenMenus((prev) => ({
              ...prev,
              [key]: !prev[key],
            }))
          }
        />
      ))}
    </nav>
  );
}