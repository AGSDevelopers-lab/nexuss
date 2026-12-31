"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function FinancialSettingsActions() {
  return (
    <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
      <Button
        type="button"
        variant="outline"
        onClick={() => toast.info("No pending changes discarded.")}
      >
        Cancel
      </Button>

      <Button
        type="button"
        onClick={() => toast.success("Financial settings saved locally.")}
      >
        Save Changes
      </Button>
    </div>
  );
}