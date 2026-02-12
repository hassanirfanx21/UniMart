import * as React from "react";

// Minimal stub - not used in UNIMART
export const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: string }>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
);
Badge.displayName = "Badge";
