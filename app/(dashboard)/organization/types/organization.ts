import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";

export interface SettingsNavigationItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: ComponentType<LucideProps>;
}