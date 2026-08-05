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

export function AppearanceSettingsCard() {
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

        <Select defaultValue="system">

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