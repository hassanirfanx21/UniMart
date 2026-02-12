"use client";

import * as React from "react";

// Stub implementation - sonner/toaster not used in UNIMART
// This prevents next-themes and sonner WebAssembly loading

type ToasterProps = {
  theme?: "light" | "dark" | "system";
  className?: string;
  style?: React.CSSProperties;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center";
  expand?: boolean;
  richColors?: boolean;
  duration?: number;
  visibleToasts?: number;
  closeButton?: boolean;
  toastOptions?: any;
  offset?: string | number;
  dir?: "ltr" | "rtl" | "auto";
  hotkey?: string[];
  invert?: boolean;
  pauseWhenPageIsHidden?: boolean;
  cn?: any;
  gap?: number;
  loadingIcon?: React.ReactNode;
  icons?: any;
};

const Toaster = ({ ...props }: ToasterProps) => {
  return null; // Stub - not rendering anything
};

export { Toaster };
export type { ToasterProps };
