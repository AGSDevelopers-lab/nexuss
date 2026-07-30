"use client";
import { Bell, Search } from "lucide-react";
import { AppBreadcrumb } from "./app-breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-xl">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <SidebarTrigger className="-ml-1" />

        <SidebarSeparator
          orientation="vertical"
          className="h-5"
        />
        <AppBreadcrumb />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search employees, projects..."
            className="h-10 w-80 rounded-xl pl-10"
          />
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-xl"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
        </Button>
        <Button
          variant="ghost"
          className="h-10 rounded-xl px-2"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage />
            <AvatarFallback>AU</AvatarFallback>
          </Avatar>
        </Button>
      </div>
    </header>
  );
}