export type User = {
  readonly id: number;

  firstName: string;
  middleName: string;
  lastName: string;
  grade: number;
  age: number;
  email: string;
  assignments?: Assignment[];
}