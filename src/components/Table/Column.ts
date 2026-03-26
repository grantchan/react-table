import type { JSX } from "react";
import type { Row } from "./Row";

export interface Column {
  label: string;

  key?: string;
  colSpan?: number;

  hidden?: boolean;
  width?: number;
  sortable?: boolean;
  groupable?: boolean;

  children?: Column[];

  render(id: number, row: Row): JSX.Element;
}

export function countLeaves(col: Column): number {
  if (!col.children || col.children.length === 0) return 1;

  return col.children
    .filter(child => child.hidden !== true)
    .reduce((sum, child) => sum + countLeaves(child), 0);
}
