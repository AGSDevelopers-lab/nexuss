"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NotificationHeader,
  NotificationToolbar,
  NotificationTable,
} from "./components";

import { notifications as initialNotifications } from "./constants/notifications";

import type {
  Notification,
  NotificationCategory,
  NotificationPriority,
} from "./types/notification";

export default function NotificationsPage() {
  const [notificationList, setNotificationList] =
    useState<Notification[]>(initialNotifications);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    "all" | "read" | "unread"
  >("all");

  const [categoryFilter, setCategoryFilter] = useState<
    "all" | NotificationCategory
  >("all");

  const [priorityFilter, setPriorityFilter] = useState<
    "all" | NotificationPriority
  >("all");

  const filteredNotifications = useMemo(() => {
    return notificationList.filter((notification) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        notification.title.toLowerCase().includes(query) ||
        notification.message.toLowerCase().includes(query) ||
        notification.category.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        notification.status.toLowerCase() === statusFilter;

      const matchesCategory =
        categoryFilter === "all" ||
        notification.category === categoryFilter;

      const matchesPriority =
        priorityFilter === "all" ||
        notification.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority
      );
    });
  }, [
    notificationList,
    search,
    statusFilter,
    categoryFilter,
    priorityFilter,
  ]);

  const handleToggleRead = (id: string) => {
    setNotificationList((current) =>
      current.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              status:
                notification.status === "Unread"
                  ? "Read"
                  : "Unread",
            }
          : notification
      )
    );
  };

  const handleDelete = (id: string) => {
    setNotificationList((current) =>
      current.filter(
        (notification) => notification.id !== id
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotificationList((current) =>
      current.map((notification) => ({
        ...notification,
        status: "Read",
      }))
    );
  };

  return (
    <main className="space-y-6">
      <NotificationHeader />

      <NotificationToolbar
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
      />

      <div className="relative">
        <NotificationTable
          notifications={filteredNotifications}
          onToggleRead={handleToggleRead}
          onDelete={handleDelete}
        />

        <div className="absolute right-6 top-5">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMarkAllRead}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Mark all as read
          </Button>
        </div>
      </div>
    </main>
  );
}