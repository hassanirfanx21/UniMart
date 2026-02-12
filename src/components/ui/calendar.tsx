"use client";

import * as React from "react";
import { cn } from "./utils";

// Stub implementation - calendar not used in UNIMART
// This prevents react-day-picker WebAssembly loading

type CalendarProps = {
  className?: string;
  classNames?: Record<string, string>;
  showOutsideDays?: boolean;
  [key: string]: any;
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <div className={cn("p-3", className)} {...props}>
      <div className="text-center text-sm text-muted-foreground">
        Calendar component (stub)
      </div>
    </div>
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
