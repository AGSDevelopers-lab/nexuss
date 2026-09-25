import { Eye, KeyRound, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

export function ApiKeysCard() {
  return (
    <Card>

      <CardHeader>

        <CardTitle>
          API Keys
        </CardTitle>

        <CardDescription>
          Manage API access tokens.
        </CardDescription>

      </CardHeader>

      <CardContent className="space-y-4">

        <Input
          value="sk_live_**********************"
          readOnly
        />

        <div className="flex flex-wrap gap-3">

          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Generate Key
          </Button>

          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Reveal
          </Button>

          <Button variant="destructive">
            <KeyRound className="mr-2 h-4 w-4" />
            Revoke
          </Button>

        </div>

      </CardContent>

    </Card>
  );
}