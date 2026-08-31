import { createContext, useContext, useEffect, useState } from "react";

export type DataContextType<T> = {
  data: T[];
  setData: React.Dispatch<React.SetStateAction<T[]>>;
  endpoint?: string;
  setEndpoint: React.Dispatch<React.SetStateAction<string | undefined>>;
  params?: URLSearchParams;
  setParams: React.Dispatch<React.SetStateAction<URLSearchParams | undefined>>;
  totalRows: number | undefined;
}

const Context = createContext<DataContextType<any> | null>(null);

export function useDataContext<T>(): DataContextType<T>  {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("DataContext doesn't exist");

  return ctx;
}

function DataContext<T> ({
  dataSource,
  children
}: {
  dataSource: WithDataProps<T> | WithEndpointProps;
  children: React.ReactNode
}) {
  const [data, setData] = useState<T[]>([]);
  const [endpoint, setEndpoint] = useState<string | undefined>(undefined);
  const [params, setParams] = useState(dataSource.params);
  const [totalRows, setTotalRows] = useState<number | undefined>(undefined);

  useEffect(() => {
    const fetchData = async () => {
      if ('endpoint' in dataSource && dataSource.endpoint) {
        const endpoint = dataSource.endpoint;
        const query = params?.toString();

        console.log(query ? `${endpoint}?${query}` : endpoint);
        const res = await fetch(query ? `${endpoint}?${query}` : endpoint);

        const json = await res.json();

        if (!res.ok) throw new Error(json.message);

        setData(json.data.result);
        setEndpoint(dataSource.endpoint);
        setTotalRows(json.data.totalItems ?? undefined)
      }
    }
    
    fetchData();
  }, [params]);

  useEffect(() => {
    if ('data' in dataSource && dataSource.data) {
      setData(dataSource.data);
      setTotalRows(dataSource.data.length);
    }
  }, []);

  return (
    <Context.Provider value={{data, setData, endpoint, setEndpoint, params, setParams, totalRows}}>
      { children }
    </Context.Provider>
  )
}

export default DataContext;