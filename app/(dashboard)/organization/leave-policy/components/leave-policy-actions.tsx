"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface LeavePolicyActionsProps {
  isSaving?: boolean;
}

export function LeavePolicyActions({
  isSaving = false,
}: LeavePolicyActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
      <Button
        variant="outline"
        type="button"
        onClick={() => toast.info("No pending changes discarded.")}
      >
        Cancel
      </Button>

      <Button
        type="submit"
        disabled={isSaving}
      >
        {isSaving ? "Saving..." : "Save Changes"}
      </Button>
    </div>
  );
}