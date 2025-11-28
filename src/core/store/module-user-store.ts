import { create } from "zustand";

interface ModuleUserStore {
  modalAdd: boolean;
}

interface ModuleUserStoreActions {
  setModalAdd: (value: boolean) => void;
}

const useModuleUserStore = create<ModuleUserStore & ModuleUserStoreActions>(
  (set) => ({
    modalAdd: false,
    setModalAdd: (value: boolean) => set(() => ({ modalAdd: value })),
  })
);

export default useModuleUserStore;
