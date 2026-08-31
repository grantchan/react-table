
export interface Column<
  T extends {id: number},
  K extends keyof T
> {
  label: string;

  key?: K;
  dbColumn?: string;
  
  class?: string;
  colSpan?: number;

  hidden?: boolean;
  width?: number;

  filter?: {
    type: FilterType;
  }

  sortable?: boolean;
  sortFn?: (a: T, b: T, direction: 'asc' | 'desc') => number;
  groupable?: boolean;

  children?: Column<T, K>[];

  render?: (data: T, setData?: React.Dispatch<React.SetStateAction<T>>) => React.ReactElement;
}

export function countLeaves <
  T extends {id: number},
  K extends keyof T
> (column: Column<T, K>): number {
  if (column.hidden) return 0;

  if (!column.children || column.children.length === 0) return 1;

  return column.children.reduce((sum, child) => sum + countLeaves(child), 0);
}
