import {
  GitBranch,
  Mail,
  MessageSquare,
} from "lucide-react";

import { Switch } from "@/components/ui/switch";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function IntegrationsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Integrations</CardTitle>

        <CardDescription>
          Connect external services with your HRMS.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">

        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">
              Google Workspace
            </h4>

            <p className="text-sm text-muted-foreground">
              Sync users and calendar.
            </p>
          </div>

          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <GitBranch className="h-5 w-5" />

            <div>
              <h4 className="font-medium">
                GitHub
              </h4>

              <p className="text-sm text-muted-foreground">
                Connect repositories.
              </p>
            </div>
          </div>

          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-5 w-5" />

            <div>
              <h4 className="font-medium">
                Slack
              </h4>

              <p className="text-sm text-muted-foreground">
                Send notifications.
              </p>
            </div>
          </div>

          <Switch />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5" />

            <div>
              <h4 className="font-medium">
                Microsoft 365
              </h4>

              <p className="text-sm text-muted-foreground">
                Outlook & Teams integration.
              </p>
            </div>
          </div>

          <Switch />
        </div>

      </CardContent>
    </Card>
  );
}