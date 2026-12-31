"use client";

import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";

import { notifications } from "@/app/(dashboard)/dashboard/constants/notifications";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NOTIFICATION_ROUTES: Record<string, string> = {
  leave: "/leave",
  attendance: "/attendance",
  payroll: "/organization/financial-settings",
  birthday: "/organization/holiday-calendar",
};

export function NotificationDropdown() {
  const router = useRouter();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-accent">
        <Bell className="h-5 w-5" />

        <Badge className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px]">
          {notifications.length}
        </Badge>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-80 max-h-105 overflow-y-auto rounded-xl p-1"
      >
        <div className="flex items-center justify-between px-3 py-2">
            <div>
                <p className="font-semibold">Notifications</p>
                <p className="text-xs text-muted-foreground">
                    {notifications.length} unread notifications
                </p>
            </div>

            <Badge variant="secondary">
                {notifications.length}
            </Badge>
        </div>

        <DropdownMenuSeparator />

        {notifications.map((notification) => {
          const Icon = notification.icon;

          return (
            <DropdownMenuItem
              key={notification.id}
              onClick={() =>
                router.push(
                  NOTIFICATION_ROUTES[notification.id] ?? "/notifications",
                )
              }
              className="flex cursor-pointer items-start gap-3 rounded-lg px-3 py-3"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${notification.color}`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium leading-none">
                    {notification.title}
                  </p>

                  <Badge
                    variant="secondary"
                    className="h-5 px-1.5 text-[10px]"
                  >
                    New
                  </Badge>
                </div>

                <p className="text-xs text-muted-foreground">
                  {notification.description}
                </p>
              </div>
            </DropdownMenuItem>
          );
        })}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => router.push("/notifications")}
          className="justify-center rounded-lg py-2 font-semibold text-primary"
        >
          View All Notifications
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}