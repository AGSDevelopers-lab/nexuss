"use client";

import {
  RotateCcw,
  Save,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface BusinessHoursActionsProps {
  onCancel: () => void;
  onSave: () => void;
  saving?: boolean;
  hasChanges?: boolean;
}

export function BusinessHoursActions({
  onCancel,
  onSave,
  saving = false,
  hasChanges = false,
}: BusinessHoursActionsProps) {
  if (!hasChanges) {
    return null;
  }

  return (
    <div className="sticky bottom-4 z-10 flex items-center justify-end gap-3 rounded-xl border bg-background/95 p-3 shadow-sm backdrop-blur">
      <span className="mr-auto hidden text-sm text-muted-foreground sm:block">
        Unsaved changes
      </span>

      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={saving}
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        Cancel
      </Button>

      <Button
        type="button"
        onClick={onSave}
        disabled={saving}
      >
        <Save className="mr-2 h-4 w-4" />
        {saving
          ? "Saving..."
          : "Save Changes"}
      </Button>
    </div>
  );
}