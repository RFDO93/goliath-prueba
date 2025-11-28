import { type UserItemType } from "@modules/dashboard/user/types/type";
import { type DataBrand, type DataClass, type DataCollection } from "./data";

export interface ActionsFormStateLogin {
  fields: {
    email: string | null;
    password: string | null;
  };
  errorServer: string | null;
  errorValidation: {
    email: string | null;
    password: string | null;
  };
  token?: string;
}

//actions - dashboard - preload
export interface ResponseDataListClass {
  data: DataClass[];
}

export interface ResponseDataListBrand {
  data: DataBrand[];
}

export interface ResponseDataListCollection {
  data: DataCollection[];
}

export interface ActionsFormStateRestorePassword {
  fields: {
    email: string;
  };
  errorServer: string;
  errorValidation: {
    email: string;
  };
  isSuccess: boolean;
  fromAction: boolean;
}

export interface ActionsFormStateResetPassword {
  fields: {
    newPassword: string;
  };
  errorServer: string;
  errorValidation: {
    newPassword: string;
  };
  isSuccess: boolean;
  fromAction: boolean;
  token: string;
}

//actions - dashboard - user
