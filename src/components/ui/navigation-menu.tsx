import * as React from "react";

// Minimal stub - not used in UNIMART
export const NavigationMenu = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ ...props }, ref) => <nav ref={ref} {...props} />
);
NavigationMenu.displayName = "NavigationMenu";

export const NavigationMenuList = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ ...props }, ref) => <ul ref={ref} {...props} />
);
NavigationMenuList.displayName = "NavigationMenuList";

export const NavigationMenuItem = ({ children }: { children?: React.ReactNode }) => <li>{children}</li>;
export const NavigationMenuTrigger = ({ children }: { children?: React.ReactNode }) => <button>{children}</button>;
export const NavigationMenuContent = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
export const NavigationMenuLink = ({ children }: { children?: React.ReactNode }) => <a>{children}</a>;
export const NavigationMenuIndicator = () => <div />;
export const NavigationMenuViewport = () => <div />;
