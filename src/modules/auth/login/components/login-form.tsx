"use client";
import { Button } from "@shared/components/ui/button";
import Link from "next/link";

import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldError,
} from "@shared/components/ui/field";
import { Input } from "@shared/components/ui/input";
import { useLogin } from "@modules/auth/login/hooks/useLogin";
import { Spinner } from "@shared/components/ui/spinner";

function LoginForm() {
  const {
    errorValidation,
    errorServer,
    formAction,
    isPending,
    emailPrev,
    passwordPrev,
  } = useLogin();

  return (
    <form className="px-6 md:px-8 py-6 md:py-22" action={formAction}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Inicio de sesión</h1>
          <p className="text-muted-foreground text-balance">
            Ingrese su correo electrónico a continuación para iniciar sesión en
            su cuenta
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            defaultValue={emailPrev || ""}
            disabled={isPending}
            required
          />
          <FieldError>{errorValidation.email}</FieldError>
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Contraseña</FieldLabel>
            <Link
              href="/forgot-password"
              className="ml-auto text-sm underline-offset-2 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            defaultValue={passwordPrev || ""}
            disabled={isPending}
            required
          />
          <FieldError>{errorValidation.password}</FieldError>
        </Field>
        <Field>
          <Button
            type="submit"
            variant={isPending ? "outline" : "default"}
            disabled={isPending}
          >
            Iniciar sesión
            {isPending && <Spinner />}
          </Button>
          <FieldError>{errorServer}</FieldError>
        </Field>
      </FieldGroup>
    </form>
  );
}

export default LoginForm;
