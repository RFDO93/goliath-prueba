import { z } from "zod";

export const userModuleSchema = z.object({
  email: z.email("Correo no es válido"),
});
