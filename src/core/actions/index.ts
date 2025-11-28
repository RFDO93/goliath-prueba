import { loginUser, logoutUser, restorePassword } from "./auth/auth-actions";
import {
  getDataListBrand,
  getDataListClass,
  getDataListCollection,
} from "./dashboard/preload-actions";

export const actions = {
  auth: {
    loginUser,
    restorePassword,
    logoutUser,
  },
  dashboard: {
    getDataListClass,
    getDataListBrand,
    getDataListCollection,
  },
};
