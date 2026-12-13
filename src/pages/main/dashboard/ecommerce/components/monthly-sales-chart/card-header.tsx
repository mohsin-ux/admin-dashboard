import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { ReportGranularity } from "@/types/dashboard.types";
import { cn } from "@/utils";

interface CardHeaderProps {
  granularity: ReportGranularity;
  onGranularityChange: (granularity: ReportGranularity) => void;
}

const granularities: { value: ReportGranularity; label: string }[] = [
  { value: "month", label: "Monthly" },
  { value: "day", label: "Daily" },
];

export default function CardHeader({
  granularity,
  onGranularityChange,
}: CardHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
        Sales Percentage
      </h3>

      <div className="flex items-center gap-3">
        <ButtonGroup className="gap-0.5 rounded-lg bg-gray-100 p-0.5 *:data-slot:rounded-md! dark:bg-gray-900">
          {granularities.map((option) => (
            <Button
              key={option.value}
              variant="ghost"
              size="sm"
              onClick={() => onGranularityChange(option.value)}
              className={cn(
                "h-8 px-3 text-sm font-medium transition-colors",
                granularity === option.value
                  ? "bg-white text-gray-900 shadow-theme-xs hover:bg-white hover:text-gray-900 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-800 dark:hover:text-white"
                  : "text-gray-500 hover:bg-transparent hover:text-gray-900 dark:text-gray-400 dark:hover:bg-transparent dark:hover:text-white",
              )}
            >
              {option.label}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </div>
  );
}
