import * as React from "react";

// Minimal stub - not used in UNIMART
export const Sidebar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => <div ref={ref} {...props} />
);
Sidebar.displayName = "Sidebar";

export const SidebarProvider = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
export const SidebarTrigger = ({ children }: { children?: React.ReactNode }) => <button>{children}</button>;
export const SidebarHeader = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const SidebarContent = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const SidebarFooter = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const SidebarGroup = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const SidebarGroupLabel = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const SidebarGroupContent = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const SidebarMenu = ({ children }: { children?: React.ReactNode }) => <ul>{children}</ul>;
export const SidebarMenuItem = ({ children }: { children?: React.ReactNode }) => <li>{children}</li>;
export const SidebarMenuButton = ({ children }: { children?: React.ReactNode }) => <button>{children}</button>;
export const useSidebar = () => ({ state: "expanded", open: true, setOpen: () => {}, openMobile: false, setOpenMobile: () => {}, isMobile: false, toggleSidebar: () => {} });
