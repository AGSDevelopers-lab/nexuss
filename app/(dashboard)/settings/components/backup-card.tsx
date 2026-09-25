import { Database, Download, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function BackupCard() {
  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Backup & Restore
        </CardTitle>

        <CardDescription>
          Manage application backups.
        </CardDescription>

      </CardHeader>

      <CardContent className="flex flex-wrap gap-4">

        <Button>
          <Download className="mr-2 h-4 w-4" />
          Create Backup
        </Button>

        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Restore Backup
        </Button>

        <Button variant="secondary">
          <Database className="mr-2 h-4 w-4" />
          View History
        </Button>

      </CardContent>

    </Card>
  );
}