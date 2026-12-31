import Image from "next/image";
import { Cake, PartyPopper, UserCircle2 } from "lucide-react";
import type { Celebration } from "../types/dashboard";

type CelebrationItemProps = {
  celebration: Celebration;
};

export function CelebrationItem({
  celebration,
}: CelebrationItemProps) {
  const isBirthday = celebration.type === "birthday";

  return (
    <div className="flex items-center gap-4 rounded-xl border p-4 transition-colors hover:bg-accent/40">
      {celebration.avatar ? (
        <Image
          src={celebration.avatar}
          alt={`${celebration.firstName} ${celebration.lastName}`}
          width={48}
          height={48}
          unoptimized
          className="h-12 w-12 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <UserCircle2 className="h-7 w-7 text-primary" />
        </div>
      )}

      <div className="flex-1">
        <p className="font-medium">
          {celebration.firstName} {celebration.lastName}
        </p>

        <p className="text-sm text-muted-foreground">
          {celebration.designation}
        </p>

        <p className="text-xs text-muted-foreground">
          {celebration.department}
        </p>
      </div>

      {isBirthday ? (
        <div className="flex items-center gap-2 rounded-full bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-500">
          <Cake className="h-4 w-4" />
          Birthday
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
          <PartyPopper className="h-4 w-4" />
          {celebration.years} Years
        </div>
      )}
    </div>
  );
}