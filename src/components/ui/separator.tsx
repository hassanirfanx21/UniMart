import * as React from "react";

// Minimal stub - not used in UNIMART
export const Separator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { orientation?: "horizontal" | "vertical", decorative?: boolean }>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
);
Separator.displayName = "Separator";
