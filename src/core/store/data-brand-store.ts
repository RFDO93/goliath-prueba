import { DataBrand } from "@core/types/data";
import { create } from "zustand";

interface DataBrandListStateType {
  data: DataBrand[];
  isLoading?: boolean;
  errorLoadData: string | null;
}

interface DataBrandListActionsType {
  setDataBrandList: (dataBrandList: DataBrand[]) => void;
  setLoading: (isLoading: boolean) => void;
  setErrorLoadData: (error: string | null) => void;
  clearDataBrandList: () => void;
}

type DataBrandListStoreType = DataBrandListStateType & DataBrandListActionsType;

export const useDataBrandListStore = create<DataBrandListStoreType>((set) => ({
  data: [],
  isLoading: false,
  errorLoadData: null,
  setDataBrandList: (dataBrandList) => set(() => ({ data: dataBrandList })),
  setLoading: (isLoading) => set(() => ({ isLoading })),
  setErrorLoadData: (error) => set(() => ({ errorLoadData: error })),
  clearDataBrandList: () =>
    set(() => ({ data: [], isLoading: false, errorLoadData: null })),
}));
