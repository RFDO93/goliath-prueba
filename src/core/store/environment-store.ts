import { create } from "zustand";

interface EnvironmentStateType {
  API_URL: string;
}

interface EnvironmentActionsType {
  updateEnvironment: (environment: string) => void;
}

type EnvironmentStoreType = EnvironmentStateType & EnvironmentActionsType;

export const useEnvironmentStore = create<EnvironmentStoreType>((set) => ({
  API_URL: "",
  updateEnvironment: (environment) => set(() => ({ API_URL: environment })),
}));
