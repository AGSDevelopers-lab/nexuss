"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const THEME_LABELS: Record<string, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

const emptySubscribe = () => () => {};

export function AppearanceSettingsCard() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const activeTheme = mounted ? (theme ?? "system") : "system";

  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Appearance
        </CardTitle>

        <CardDescription>
          Customize the application interface.
        </CardDescription>

      </CardHeader>

      <CardContent className="space-y-6">

        <Select
          value={activeTheme}
          items={THEME_LABELS}
          onValueChange={(value) => {
            if (value) {
              setTheme(value);
            }
          }}
        >

          <SelectTrigger>

            <SelectValue />

          </SelectTrigger>

          <SelectContent>

            <SelectItem value="light">
              Light
            </SelectItem>

            <SelectItem value="dark">
              Dark
            </SelectItem>

            <SelectItem value="system">
              System
            </SelectItem>

          </SelectContent>

        </Select>

      </CardContent>

    </Card>
  );
}