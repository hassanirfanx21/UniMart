import * as React from "react";

// Minimal stub - not used in UNIMART
export const Progress = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value?: number }>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
);
Progress.displayName = "Progress";
