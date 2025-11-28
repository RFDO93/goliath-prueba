"use server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";

import {
  type ResponseDataListClass,
  type ResponseDataListBrand,
  type ResponseDataListCollection,
} from "@core/types/actions";
import { logoutSession } from "@core/helpers/logout";

export async function getDataListClass() {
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

    const request = await fetch(`${process.env.API_URL}/maestros/clases`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 18000 },
    });

    if ([403].includes(request.status)) {
      await logoutSession();
      redirect("/login");
    }

    const data: ResponseDataListClass = await request.json();

    if (!request.ok) {
      return {
        data: [],
        success: false,
        fromAction: true,
      };
    }

    return { data: data.data, success: true };
  } catch (error) {
    if (`${error}`.includes("NEXT_REDIRECT")) {
      throw error;
    }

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

export async function getDataListBrand() {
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

    const request = await fetch(`${process.env.API_URL}/maestros/marcas`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 18000 },
    });

    if ([400, 401, 403].includes(request.status)) {
      await logoutSession();
      redirect("/login");
    }

    const data: ResponseDataListBrand = await request.json();

    if (!request.ok) {
      return {
        data: [],
        success: false,
        fromAction: true,
      };
    }

    return { data: data.data, success: true };
  } catch (error) {
    if (`${error}`.includes("NEXT_REDIRECT")) {
      throw error;
    }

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

export async function getDataListCollection() {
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

    const request = await fetch(`${process.env.API_URL}/maestros/colecciones`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 18000 },
    });

    if ([403].includes(request.status)) {
      await logoutSession();
      redirect("/login");
    }

    const data: ResponseDataListCollection = await request.json();

    if (!request.ok) {
      return {
        data: [],
        success: false,
        fromAction: true,
      };
    }

    return { data: data.data, success: true };
  } catch (error) {
    if (`${error}`.includes("NEXT_REDIRECT")) {
      throw error;
    }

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
