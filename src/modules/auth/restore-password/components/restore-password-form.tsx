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
import useRestorePassword from "../hooks/useRestorePassword";

function RestorePasswordForm() {
  const { formAction, isPending, formState } = useRestorePassword();

  const { errorValidation, errorServer } = formState;

  return (
    <form className="px-6 md:px-8 py-6 md:py-22" action={formAction}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Recuperar Contraseña</h1>
          <p className="text-muted-foreground text-balance">
            Ingrese su correo electrónico a continuación para recuperar su
            contraseña.
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            defaultValue={formState?.fields?.email || ""}
            disabled={isPending}
            required
          />
          <FieldError>{errorValidation.email}</FieldError>
        </Field>
        <Field>
          <Button
            type="submit"
            variant={isPending ? "outline" : "default"}
            disabled={isPending}
          >
            Recuperar Contraseña
            {isPending && <Spinner />}
          </Button>
          <FieldError>{errorServer}</FieldError>
        </Field>
        <Field className="text-center">
          {!isPending && (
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

export default RestorePasswordForm;
