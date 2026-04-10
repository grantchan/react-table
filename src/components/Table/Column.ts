
export interface Column<
  T extends {id: number},
  K extends keyof T
> {
  label: string;

  key?: K;
  colSpan?: number;

  hidden?: boolean;
  width?: number;
  
  sortable?: boolean;
  groupable?: boolean;

  children?: Column<T, K>[];

  render?: (data: T) => React.ReactElement;
}

export function countLeaves <
  T extends {id: number},
  K extends keyof T
> (column: Column<T, K>): number {
  if (column.hidden) return 0;

  if (!column.children || column.children.length === 0) return 1;

  return column.children.reduce((sum, child) => sum + countLeaves(child), 0);
}
