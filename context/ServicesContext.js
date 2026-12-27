"use client";
import { createContext, useContext } from "react";
import useServices from "@/hooks/useServices";

const ServicesContext = createContext(null);

export function ServicesProvider({ children }) {
  const value = useServices();
  return (
    <ServicesContext.Provider value={value}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useCatalog() {
  return useContext(ServicesContext);
}