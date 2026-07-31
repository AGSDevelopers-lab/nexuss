import { Button } from "@/components/ui/button";

export function BusinessHoursActions() {
  return (
    <div className="flex items-center justify-end gap-3">
      <Button variant="outline">
        Cancel
      </Button>

      <Button>
        Save Changes
      </Button>
    </div>
  );
}