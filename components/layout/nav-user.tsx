"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ChevronsUpDown,
  LogOut,
  Settings,
  UserCircle,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { User } from "@/types/user";

export function NavUser() {
  const router = useRouter();
  // TODO: Replace with Zustand auth store
  const user: User = {
    id: "1",
    name: "User Name",
    email: "user@example.com",
    avatar: "",
    role: "Administrator",
  };

  const userInitials = user.name
    .split(" ")
    .map((part) =>
      part.charAt(0),
    )
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full">
        <div className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-2 text-left transition-colors hover:bg-accent focus-visible:outline-none">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={user.avatar}
              alt={user.name}
            />

            <AvatarFallback>
              {userInitials}
            </AvatarFallback>
          </Avatar>

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-foreground">
              {user.name}
            </span>

            <span className="truncate text-xs text-muted-foreground">
              {user.role}
            </span>
          </div>

          <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="top"
        align="start"
        className="w-64 rounded-xl"
      >
        {/* User information must be inside a Menu Group */}
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <span className="text-sm font-medium">
                {user.name}
              </span>

              <span className="text-xs text-muted-foreground">
                {user.email}
              </span>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => router.push("/organization/company")}>
            <UserCircle className="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push("/settings")}>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() =>
            toast.info("Session sign-out will connect to backend auth.")
          }
          className="text-destructive focus:text-destructive"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}