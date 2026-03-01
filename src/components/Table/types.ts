
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  grade: number;
  email: string;
}

export interface Column<T> {
  label: string;

  key?: keyof T;

  hidden?: boolean;
  width?: number;
  sortable?: boolean;
  groupable?: boolean;

  children?: Column<T>[];
}