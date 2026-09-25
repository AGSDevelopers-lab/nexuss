"use client";

import {
  Save,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface CompanyActionsProps {
  onCancel: () => void;

  onSave: () => void;

  saving?: boolean;
}

export function CompanyActions({
  onCancel,
  onSave,
  saving = false,
}: CompanyActionsProps) {
  return (
    <div className="sticky bottom-4 z-10 flex items-center justify-end gap-3 rounded-xl border bg-background/95 p-3 shadow-sm backdrop-blur">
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