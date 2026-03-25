
export interface Column<T> {
  label: string;

  key?: keyof T;
  colSpan?: number;

  hidden?: boolean;
  width?: number;
  sortable?: boolean;
  groupable?: boolean;

  children?: Column<T>[];
}

export function countLeaves<T>(col: Column<T>): number {
  if (!col.children || col.children.length === 0) return 1;

  return col.children
    .filter(child => child.hidden !== true)
    .reduce((sum, child) => sum + countLeaves(child), 0);
}
