import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Check } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DatePickerWithRangeProps extends React.HTMLAttributes<HTMLDivElement> {
  date: DateRange | undefined;
  setDate: (date: DateRange | undefined) => void;
  disabledDates?: (date: Date) => boolean;
  minDays?: number;
}

export function DatePickerWithRange({
  className,
  date,
  setDate,
  disabledDates,
  minDays
}: DatePickerWithRangeProps) {
  const [open, setOpen] = React.useState(false);

  const selectedDaysCount =
    date?.from && date?.to
      ? Math.ceil((date.to.getTime() - date.from.getTime()) / (1000 * 3600 * 24)) + 1
      : date?.from
        ? 1
        : 0;

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id="date"
            type="button"
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal rounded-xl border-border bg-foreground/5",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
            disabled={disabledDates}
            min={minDays}
          />
          <div className="flex items-center justify-between gap-2 border-t border-border/50 px-3 py-2.5 bg-foreground/[0.02]">
            <span className="text-xs text-muted-foreground font-medium">
              {selectedDaysCount > 0
                ? `${selectedDaysCount} day${selectedDaysCount > 1 ? "s" : ""} selected`
                : "Select start & end date"}
            </span>
            <div className="flex items-center gap-2">
              {date?.from && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setDate(undefined)}
                  className="h-8 px-2.5 text-xs font-semibold"
                >
                  Clear
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                onClick={() => setOpen(false)}
                className="h-8 px-3.5 text-xs font-bold bg-brand-deep text-white hover:bg-brand gap-1"
              >
                <Check size={14} />
                OK
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
