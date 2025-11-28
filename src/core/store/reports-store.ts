import { create } from "zustand";

interface DateRange {
  startDate: string | null;
  endDate: string | null;
}

type TypeDataReport = "listGroup" | "chart" | "list";

interface ReportsStateType {
  dateRange: DateRange;
  typeDataReport: TypeDataReport;
}

interface ReportsActionsType {
  updateDateRange: (dateRange: DateRange) => void;
  updateTypeDataReport: (typeDataReport: TypeDataReport) => void;
  clearDateRange: () => void;
}

type ReportsStoreType = ReportsStateType & ReportsActionsType;

export const useReportsStore = create<ReportsStoreType>((set) => ({
  dateRange: {
    startDate: null,
    endDate: null,
  },
  typeDataReport: "listGroup",
  updateDateRange: (dateRange) => set(() => ({ dateRange })),
  clearDateRange: () =>
    set(() => ({
      dateRange: {
        startDate: null,
        endDate: null,
      },
    })),
  updateTypeDataReport: (typeDataReport) => set(() => ({ typeDataReport })),
}));
