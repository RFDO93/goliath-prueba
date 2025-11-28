import { create } from "zustand";

interface UserStateType {
  token: string;
  name: string;
  email: string;
}

interface UserActionsType {
  updateToken: (token: string) => void;
  updateName: (name: string) => void;
  updateEmail: (email: string) => void;
}

type UserStoreType = UserStateType & UserActionsType;
export const useUserStore = create<UserStoreType>((set) => ({
  token: "",
  name: "",
  email: "",
  updateToken: (token) => set(() => ({ token })),
  updateName: (name) => set(() => ({ name })),
  updateEmail: (email) => set(() => ({ email })),
}));
