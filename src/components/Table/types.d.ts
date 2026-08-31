type WithDataProps<T> = {
  data: T[];
  endpoint?: never;
  params?: never;
}

type WithEndpointProps = {
  data?: never;
  endpoint: string;
  params: URLSearchParams;
}

type FilterType = 'string' | 'number' | 'date';

type FilterState = {
  enabled?: boolean;

  operator?: 'equals' | 'more' | 'less' | 'contains';
  value?: string;

  before?: string;
  after?: string;
}