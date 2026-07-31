import { Button } from "@/components/ui/button";

export function AttendancePolicyActions() {
  return (
    <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
      <Button variant="outline">
        Cancel
      </Button>

      <Button>
        Save Changes
      </Button>
    </div>
  );
}