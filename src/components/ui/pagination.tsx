import * as React from "react";

// Minimal stub - not used in UNIMART
export const Pagination = ({ children }: { children?: React.ReactNode }) => <nav>{children}</nav>;
export const PaginationContent = ({ children }: { children?: React.ReactNode }) => <ul>{children}</ul>;
export const PaginationItem = ({ children }: { children?: React.ReactNode }) => <li>{children}</li>;
export const PaginationLink = ({ children }: { children?: React.ReactNode }) => <a>{children}</a>;
export const PaginationPrevious = ({ children }: { children?: React.ReactNode }) => <a>{children}</a>;
export const PaginationNext = ({ children }: { children?: React.ReactNode }) => <a>{children}</a>;
export const PaginationEllipsis = () => <span>...</span>;
