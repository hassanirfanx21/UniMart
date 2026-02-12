"use client";

import * as React from "react";
import { cn } from "./utils";

// Stub implementation - context-menu not used in UNIMART
// This prevents @radix-ui/react-context-menu@2.2.6 WebAssembly loading

function ContextMenu({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ContextMenuTrigger({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ContextMenuContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("hidden", className)}>{children}</div>;
}

function ContextMenuItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-2", className)}>{children}</div>;
}

function ContextMenuCheckboxItem({ children, className }: { children: React.ReactNode; className?: string; checked?: boolean }) {
  return <div className={cn("p-2", className)}>{children}</div>;
}

function ContextMenuRadioItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-2", className)}>{children}</div>;
}

function ContextMenuLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-2", className)}>{children}</div>;
}

function ContextMenuSeparator({ className }: { className?: string }) {
  return <div className={cn("border-t", className)} />;
}

function ContextMenuShortcut({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("ml-auto text-xs", className)}>{children}</span>;
}

function ContextMenuGroup({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ContextMenuPortal({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ContextMenuSub({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ContextMenuSubContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("hidden", className)}>{children}</div>;
}

function ContextMenuSubTrigger({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-2", className)}>{children}</div>;
}

function ContextMenuRadioGroup({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};
