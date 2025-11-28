import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.email("Correo no es válido"),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(64, "La contraseña no puede exceder 64 caracteres"),
});

export const restorePasswordFormSchema = z.object({
  email: z.email("Correo no es válido"),
});

export const resetPasswordFormSchema = z.object({
  newPassword: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(64, "La contraseña no puede exceder 64 caracteres"),
});
