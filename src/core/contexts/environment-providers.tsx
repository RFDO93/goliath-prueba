"use client";
import { createContext, ReactNode } from "react";

import { useEnvironmentProviders } from "@core/hooks/useEnvironmentProviders";

export const EnvironmentContext = createContext<null>(null);

function EnvironmentProviders({ children }: { children: ReactNode }) {
  const { isLoadingEnvironment } = useEnvironmentProviders();

  return (
    <EnvironmentContext.Provider value={null}>
      {isLoadingEnvironment ? null : children}
    </EnvironmentContext.Provider>
  );
}

export default EnvironmentProviders;
