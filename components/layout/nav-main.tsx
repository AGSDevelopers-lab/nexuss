"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import {
  useState,
  useSyncExternalStore,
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
            "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2",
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

            <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
          </div>

          {isOpen ? (
            <ChevronDown className="h-4 w-4 shrink-0 group-data-[collapsible=icon]:hidden" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 group-data-[collapsible=icon]:hidden" />
          )}
        </button>

        {isOpen && (
          <div
            className={cn(
              "mt-1 flex flex-col gap-1 group-data-[collapsible=icon]:hidden",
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
      title={item.title}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-2",
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-accent",
      )}
    >
      <item.icon className="h-5 w-5 shrink-0" />

      <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
    </Link>
  );
}

const emptySubscribe = () => () => {};

function collectActiveMenus(
  items: NavigationItem[],
  pathname: string,
  parentKey = "",
  acc: Record<string, boolean> = {},
): Record<string, boolean> {
  for (const item of items) {
    if (!item.children || item.children.length === 0) {
      continue;
    }

    const key = parentKey ? `${parentKey}-${item.title}` : item.title;

    if (hasActiveChild(item, pathname)) {
      acc[key] = true;
    }

    collectActiveMenus(item.children, pathname, key, acc);
  }

  return acc;
}

export function NavMain() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [menuToggles, setMenuToggles] = useState<Record<string, boolean>>({});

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

  const defaultMenus: Record<string, boolean> = {
    Organization: true,
    "Organization-Overview": true,
    ...collectActiveMenus(navigation, pathname),
  };

  const openMenus: Record<string, boolean> = { ...defaultMenus };
  const routePrefix = `${pathname}::`;
  for (const [compositeKey, value] of Object.entries(menuToggles)) {
    if (compositeKey.startsWith(routePrefix)) {
      openMenus[compositeKey.slice(routePrefix.length)] = value;
    }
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
          toggleMenu={(key) => {
            const compositeKey = `${pathname}::${key}`;
            const current = openMenus[key] ?? false;
            setMenuToggles((prev) => ({
              ...prev,
              [compositeKey]: !current,
            }));
          }}
        />
      ))}
    </nav>
  );
}