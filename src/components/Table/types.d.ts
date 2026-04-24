type WithDataProps<T> = {
  data: T[];
  endpoint?: never;
  params?: URLSearchParams;
}

type WithEndpointProps = {
  data?: never;
  endpoint: string;
  params?: URLSearchParams;
}