import { DataClass } from "@core/types/data";
import { create } from "zustand";

interface DataClassListStateType {
  data: DataClass[];
  isLoading?: boolean;
  errorLoadData: string | null;
}

interface DataClassListActionsType {
  setDataClassList: (dataClassList: DataClass[]) => void;
  setLoading: (isLoading: boolean) => void;
  setErrorLoadData: (error: string | null) => void;
  clearDataClassList: () => void;
}

type DataClassListStoreType = DataClassListStateType & DataClassListActionsType;

export const useDataClassListStore = create<DataClassListStoreType>((set) => ({
  data: [],
  isLoading: false,
  errorLoadData: null,
  setDataClassList: (dataClassList) => set(() => ({ data: dataClassList })),
  setLoading: (isLoading) => set(() => ({ isLoading })),
  setErrorLoadData: (error) => set(() => ({ errorLoadData: error })),
  clearDataClassList: () =>
    set(() => ({ data: [], isLoading: false, errorLoadData: null })),
}));
