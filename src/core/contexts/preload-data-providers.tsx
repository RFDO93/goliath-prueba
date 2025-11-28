"use client";
import usePreloadDataProviders from "@core/hooks/usePreloadDaraProviders";
import { createContext, ReactNode } from "react";

export const PreloadDataContext = createContext<null>(null);

function PreloadDataProviders({ children }: { children: ReactNode }) {
  usePreloadDataProviders();

  return (
    <PreloadDataContext.Provider value={null}>
      {children}
    </PreloadDataContext.Provider>
  );
}

export default PreloadDataProviders;
