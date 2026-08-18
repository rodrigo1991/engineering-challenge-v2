import React, { createContext, useCallback, useContext, useState } from "react";

const DataContext = createContext();

const API_URL = import.meta.env.VITE_API_URL;
console.log("🚀 ~ API_URL:", API_URL);

export function DataProvider({ children }) {
  const [items, setItems] = useState(null);

  const fetchItems = useCallback(async (q, page, limit, signal) => {
    const res = await fetch(
      `${API_URL}/api/items?q=${encodeURIComponent(q)}&page=${page}&limit=${limit}`,
      { signal },
    );
    const json = await res.json();
    setItems(json);
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
