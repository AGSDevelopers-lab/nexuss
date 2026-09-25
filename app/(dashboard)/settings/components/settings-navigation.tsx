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
  },
  {
    icon: Shield,
    title: "Security",
  },
  {
    icon: Bell,
    title: "Notifications",
  },
  {
    icon: Palette,
    title: "Appearance",
  },
  {
    icon: PlugZap,
    title: "Integrations",
  },
  {
    icon: Database,
    title: "Backup",
  },
  {
    icon: KeyRound,
    title: "API Keys",
  },
];

export function SettingsNavigation() {
  return (
    <Card className="p-4">

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">

        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <button
              key={section.title}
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