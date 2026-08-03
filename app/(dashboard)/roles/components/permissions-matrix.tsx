import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { permissionGroups } from "../constants/permissions";

export function PermissionsMatrix() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Permissions</CardTitle>
      </CardHeader>

      <CardContent className="space-y-8">
        {permissionGroups.map((group) => (
          <div key={group.title}>
            <h4 className="mb-4 font-semibold">
              {group.title}
            </h4>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {group.permissions.map((permission) => (
                <div
                  key={permission}
                  className="flex items-center space-x-2 rounded-lg border p-3"
                >
                  <Checkbox
                    id={`${group.title}-${permission}`}
                  />

                  <Label
                    htmlFor={`${group.title}-${permission}`}
                  >
                    {permission}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}