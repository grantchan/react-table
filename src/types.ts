export type Row = {
  name: string;
  age: number;
  email: string;
};

export type Header = {
  label: string;
  key: keyof Row;
  width: number;
  hidden?: boolean;
  sortable?: boolean;
};