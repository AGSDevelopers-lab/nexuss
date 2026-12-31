"use client";

import {
  Building2,
  Bell,
  Shield,
  Palette,
  PlugZap,
  Database,
  KeyRound,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const sections = [
  {
    icon: Building2,
    title: "General",
    targetId: "settings-general",
  },
  {
    icon: Shield,
    title: "Security",
    targetId: "settings-security",
  },
  {
    icon: Bell,
    title: "Notifications",
    targetId: "settings-notifications",
  },
  {
    icon: Palette,
    title: "Appearance",
    targetId: "settings-appearance",
  },
  {
    icon: PlugZap,
    title: "Integrations",
    targetId: "settings-integrations",
  },
  {
    icon: Database,
    title: "Backup",
    targetId: "settings-backup",
  },
  {
    icon: KeyRound,
    title: "API Keys",
    targetId: "settings-api-keys",
  },
];

export function SettingsNavigation() {
  const handleNavigate = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <Card className="p-4">

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">

        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <button
              key={section.title}
              type="button"
              onClick={() => handleNavigate(section.targetId)}
              className="flex flex-col items-center gap-3 rounded-xl border p-4 transition hover:bg-accent"
            >
              <Icon className="h-6 w-6 text-primary" />

              <span className="text-sm font-medium">
                {section.title}
              </span>
            </button>
          );
        })}

      </div>

    </Card>
  );
}