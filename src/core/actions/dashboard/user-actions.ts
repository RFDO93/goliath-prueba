"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import { z } from "zod";

import { logoutSession } from "@core/helpers/logout";
import { UserItemType } from "@modules/dashboard/user/types/type";
import { userModuleSchema } from "@core/schema/user-module-schema";

export async function getDataListUser() {
  try {
    const cookiesStore = await cookies();
    const authTokenEncode = cookiesStore.get("auth_token")?.value;

    if (!authTokenEncode) {
      redirect("/login");
    }

    const token = jwt.verify(
      authTokenEncode,
      process.env.SECRET_JWT || "default_secret"
    ) as string;

    const request = await fetch(`${process.env.API_URL}/users/all`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if ([403].includes(request.status)) {
      await logoutSession();
      redirect("/login");
    }

    const data: UserItemType[] = await request.json();

    if (!request.ok) {
      return {
        data: [],
        success: false,
        fromAction: true,
      };
    }

    return { data, success: true, fromAction: true };
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError")
    ) {
      await logoutSession();
      redirect("/login");
    }

    return {
      data: [],
      success: false,
      fromAction: true,
    };
  }
}

export interface InitActionStateProps {
  email?: string;
  success: boolean;
  fromAction: boolean;
  errorValidation?: string;
}

export async function addNewUser(
  preInitState: InitActionStateProps,
  formData: FormData
) {
  console.log("addNewUser -> ", formData.get("email"));
  try {
    const cookiesStore = await cookies();
    const authTokenEncode = cookiesStore.get("auth_token")?.value;

    if (!authTokenEncode) {
      redirect("/login");
    }

    const token = jwt.verify(
      authTokenEncode,
      process.env.SECRET_JWT || "default_secret"
    ) as string;

    const payload = {
      email: formData.get("email"),
    };

    const validation = userModuleSchema.safeParse(payload);

    if (!validation.success) {
      const flattenedErrors = z.flattenError(validation.error);

      const errorValidation = {
        email: flattenedErrors.fieldErrors.email?.[0] || null,
      };

      return {
        ...preInitState,
        email: payload.email as string,
        success: false,
        fromAction: true,
        errorValidation: errorValidation.email || "",
      };
    }

    const request = await fetch(`${process.env.API_URL}/users`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if ([403].includes(request.status)) {
      await logoutSession();
      redirect("/login");
    }

    if (!request.ok) {
      return { ...preInitState, success: false, fromAction: true };
    }

    return { ...preInitState, success: true, fromAction: true };
  } catch (error) {
    if (
      error instanceof Error &&
      (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError")
    ) {
      await logoutSession();
      redirect("/login");
    }

    return { ...preInitState, success: false, fromAction: true };
  }
}
