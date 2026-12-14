import { Button } from "@/components/ui/button";
import { PencilIcon } from "@/icons";

interface CardHeaderProps {
  monthLabel: string;
  onEditTarget: () => void;
}

export default function CardHeader({
  monthLabel,
  onEditTarget,
}: CardHeaderProps) {
  return (
    <div className="flex justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Monthly Target
        </h3>
        <p className="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">
          for {monthLabel}
        </p>
      </div>

      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Edit monthly target"
        onClick={onEditTarget}
      >
        <PencilIcon />
      </Button>
    </div>
  );
}
