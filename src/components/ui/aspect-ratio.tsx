import * as React from "react";

// Minimal stub - not used in UNIMART
export const AspectRatio = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { ratio?: number }>(
  ({ ratio = 1, ...props }, ref) => <div ref={ref} {...props} />
);
AspectRatio.displayName = "AspectRatio";
