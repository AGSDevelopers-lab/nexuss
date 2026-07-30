"use client";

import { ReactNode } from "react";

import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";
import { PageContainer } from "./page-container";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({
  children,
}: AppShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="bg-background">
        <AppHeader />

        <PageContainer>
          {children}
        </PageContainer>
      </SidebarInset>
    </SidebarProvider>
  );
}