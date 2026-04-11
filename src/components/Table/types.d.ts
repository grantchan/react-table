type WithDataProps<T> = {
  data: T[];
  endpoint?: never;
}

type WithEndpointProps = {
  data?: never;
  endpoint: string;
}