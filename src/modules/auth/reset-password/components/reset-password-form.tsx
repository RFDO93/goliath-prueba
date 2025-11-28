"use client";

import { Button } from "@shared/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@shared/components/ui/field";
import { Input } from "@shared/components/ui/input";
import { Spinner } from "@shared/components/ui/spinner";
import Link from "next/link";
import useResetPassword from "../hooks/useResetPassword";
import { useSearchParams } from "next/navigation";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { actionForm, isPending, errorValidation, errorServer } =
    useResetPassword({ token: token || "" });

  return (
    <form className="px-6 md:px-8 py-6 md:py-22" action={actionForm}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Restaurar Contraseña</h1>
          <p className="text-muted-foreground text-balance">
            Ingrese su correo electrónico a continuación para restaurar su
            contraseña.
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="newPassword">Nueva Contraseña</FieldLabel>
          <Input
            id="newPassword"
            name="newPassword"
            type="password"
            placeholder="Nueva Contraseña"
            disabled={isPending}
            required
          />
          <FieldError>{errorValidation.newPassword}</FieldError>
        </Field>
        <Field>
          <Button
            type="submit"
            variant={isPending ? "outline" : "default"}
            disabled={isPending}
          >
            Restaurar Contraseña
            {isPending && <Spinner />}
          </Button>
          <FieldError>{errorServer}</FieldError>
        </Field>
        <Field className="text-center">
          {true && (
            <Link
              href="/login"
              className="text-sm underline-offset-2 hover:underline"
            >
              Volver al inicio de sesión
            </Link>
          )}
        </Field>
      </FieldGroup>
    </form>
  );
}

export default ResetPasswordForm;
