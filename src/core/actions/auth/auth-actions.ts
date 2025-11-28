"use server";
import { z } from "zod";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

import {
  loginFormSchema,
  resetPasswordFormSchema,
  restorePasswordFormSchema,
} from "@core/schema/login-form-schema";
import {
  type ActionsFormStateRestorePassword,
  type ActionsFormStateLogin,
  ActionsFormStateResetPassword,
} from "@core/types/actions";
import { redirect } from "next/navigation";
import { logoutSession } from "@core/helpers/logout";

const cookieConfig = {
  maxAge: 60 * 60 * 24 * 7, // 7 days
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
};

export async function loginUser(
  preInitState: ActionsFormStateLogin,
  formData: FormData
) {
  const payload = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const validation = loginFormSchema.safeParse(payload);

  if (!validation.success) {
    const flattenedErrors = z.flattenError(validation.error);

    const errorValidation = {
      email: flattenedErrors.fieldErrors.email?.[0] || null,
      password: flattenedErrors.fieldErrors.password?.[0] || null,
    };

    return {
      ...preInitState,
      fields: {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
      errorServer: null,
      errorValidation,
    };
  }

  let isRedirected = "";

  try {
    const fetchLogin = await fetch(process.env.API_URL + "/auth/authenticate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
      body: JSON.stringify(payload),
    });

    const loginResponse = await fetchLogin.json();

    if (
      !fetchLogin.ok ||
      loginResponse?.status === "Error" ||
      !loginResponse?.jwt
    ) {
      return {
        ...preInitState,
        fields: {
          email: formData.get("email") as string,
          password: null,
        },
        errorValidation: {
          email: null,
          password: null,
        },
        errorServer: loginResponse.message || "Error en la autenticación",
      };
    }

    const cookieStore = await cookies();
    const token = jwt.sign(
      loginResponse.jwt,
      process.env.SECRET_JWT || "default_secret"
    );
    await cookieStore.set("auth_token", token, cookieConfig);

    isRedirected = "/dashboard";
  } catch (error) {
    console.log("Login error:", error);
    return {
      fields: {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
      errorServer: "Error al realizar la solicitud de inicio de sesión.",
      errorValidation: {
        email: null,
        password: null,
      },
    };
  }

  if (isRedirected) {
    redirect(isRedirected);
  }

  return {
    fields: {
      email: "",
      password: "",
    },
    errorServer: "",
    errorValidation: {
      email: null,
      password: null,
    },
    success: true,
    fromAction: true,
  };
}

export async function restorePassword(
  preInitState: ActionsFormStateRestorePassword,
  formData: FormData
) {
  const payload = {
    email: formData.get("email") as string,
  };

  const validation = restorePasswordFormSchema.safeParse(payload);

  console.log("Payload restore password:", payload);
  console.log("Validation restore password:", validation);

  if (!validation.success) {
    const flattenedErrors = z.flattenError(validation.error);

    const errorValidation = {
      email: flattenedErrors.fieldErrors.email?.[0] || "",
    };

    return {
      fields: {
        email: formData.get("email") as string,
      },
      errorServer: "",
      errorValidation,
      isSuccess: false,
      fromAction: true,
    };
  }

  try {
    const request = await fetch(process.env.API_URL + "/auth/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
      body: JSON.stringify(payload),
    });

    const response = await request.json();

    if (!request.ok || response?.status === "Error") {
      return {
        fields: {
          email: (formData.get("email") as string) || "",
        },
        errorValidation: {
          email: "",
        },
        errorServer: response.message || "Error al procesar la solicitud",
        isSuccess: false,
        fromAction: true,
      };
    }

    return {
      fields: {
        email: "",
      },
      errorServer: "",
      errorValidation: {
        email: "",
      },
      isSuccess: true,
      fromAction: true,
    };
  } catch (error) {
    console.log("Restore password error:", error);

    if (`${error}`.includes("NEXT_REDIRECT")) {
      throw error;
    }

    return {
      fields: {
        email: (formData.get("email") as string) || "",
      },
      errorServer:
        "Error al realizar la solicitud de restauración de contraseña.",
      errorValidation: {
        email: "",
      },
      isSuccess: false,
      fromAction: true,
    };
  }
}

export async function resetPassword(
  preInitState: ActionsFormStateResetPassword,
  formData: FormData
) {
  const payload = {
    newPassword: formData.get("newPassword") as string,
    token: preInitState.token,
  };

  const validation = resetPasswordFormSchema.safeParse(payload);

  if (!validation.success) {
    const flattenedErrors = z.flattenError(validation.error);

    const errorValidation = {
      newPassword: flattenedErrors.fieldErrors.newPassword?.[0] || "",
    };

    return {
      fields: {
        newPassword: formData.get("newPassword") as string,
      },
      errorServer: "",
      errorValidation,
      isSuccess: false,
      fromAction: true,
      token: preInitState.token,
    };
  }

  try {
    const request = await fetch(process.env.API_URL + "/auth/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
      body: JSON.stringify(payload),
    });

    const response = await request.json();

    if (!request.ok) {
      return {
        fields: {
          newPassword: formData.get("newPassword") as string,
        },
        errorValidation: {
          newPassword: "",
        },
        errorServer: response.message || "Error al procesar la solicitud",
        isSuccess: false,
        fromAction: true,
        token: preInitState.token,
      };
    }

    return {
      fields: {
        newPassword: "",
      },
      errorServer: "",
      errorValidation: {
        newPassword: "",
      },
      isSuccess: true,
      fromAction: true,
      token: preInitState.token,
    };
  } catch (error) {
    console.log("Reset password error:", error);

    if (`${error}`.includes("NEXT_REDIRECT")) {
      throw error;
    }

    return {
      fields: {
        newPassword: (formData.get("newPassword") as string) || "",
      },
      errorServer: "Error al realizar el cambio de la contraseña.",
      errorValidation: {
        newPassword: "",
      },
      isSuccess: false,
      fromAction: true,
      token: preInitState.token,
    };
  }
}

export async function logoutUser() {
  await logoutSession();
  redirect("/login");
}
