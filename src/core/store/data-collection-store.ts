import { DataCollection } from "@core/types/data";
import { create } from "zustand";

interface DataCollectionListStateType {
  data: DataCollection[];
  isLoading?: boolean;
  errorLoadData: string | null;
}

interface DataCollectionListActionsType {
  setDataCollectionList: (dataCollectionList: DataCollection[]) => void;
  setLoading: (isLoading: boolean) => void;
  setErrorLoadData: (error: string | null) => void;
  clearDataCollectionList: () => void;
}

type DataCollectionListStoreType = DataCollectionListStateType &
  DataCollectionListActionsType;

export const useDataCollectionListStore = create<DataCollectionListStoreType>(
  (set) => ({
    data: [],
    isLoading: false,
    errorLoadData: null,
    setDataCollectionList: (dataCollectionList) =>
      set(() => ({ data: dataCollectionList })),
    setLoading: (isLoading) => set(() => ({ isLoading })),
    setErrorLoadData: (error) => set(() => ({ errorLoadData: error })),
    clearDataCollectionList: () =>
      set(() => ({ data: [], isLoading: false, errorLoadData: null })),
  })
);
