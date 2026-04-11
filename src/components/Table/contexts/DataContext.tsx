import { createContext, useContext, useEffect, useState } from "react";

export type DataContextType<T> = {
  data: T[];
  setData: React.Dispatch<React.SetStateAction<T[]>>;
  endpoint?: string;
  setEndpoint: React.Dispatch<React.SetStateAction<string | undefined>>;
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
  
  useEffect(() => {
    const fetchData = async () => {
      if ('endpoint' in dataSource && dataSource.endpoint) {
        const res = await fetch(dataSource.endpoint);
        const json = await res.json();

        if (!res.ok) throw new Error(json.message);

        setData(json.data);
        setEndpoint(dataSource.endpoint);
      }
    }
    fetchData();
  });

  useEffect(() => {
    if ('data' in dataSource && dataSource.data) {
      setData(dataSource.data);
    }
  });

  return (
    <Context.Provider value={{data, setData, endpoint, setEndpoint}}>
      { children }
    </Context.Provider>
  )
}

export default DataContext;