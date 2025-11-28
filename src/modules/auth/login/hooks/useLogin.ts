import { actions } from "@core/actions";
import { useActionState } from "react";

const INITIAL_LOGIN_STATE = {
  fields: {
    email: "",
    password: "",
  },
  errorServer: null,
  errorValidation: {
    email: null,
    password: null,
  },
};

export const useLogin = () => {
  const [formState, formAction, isPending] = useActionState(
    actions.auth.loginUser,
    INITIAL_LOGIN_STATE
  );

  const { errorValidation, errorServer } = formState;

  const {
    fields: { email: emailPrev, password: passwordPrev },
  } = formState;

  return {
    errorValidation,
    errorServer,
    formAction,
    isPending,
    emailPrev,
    passwordPrev,
  };
};
