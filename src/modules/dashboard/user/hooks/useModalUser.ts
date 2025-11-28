"use client";
import { useActionState, useEffect } from "react";

import {
  addNewUser,
  type InitActionStateProps,
} from "@core/actions/dashboard/user-actions";
import useModuleUserStore from "@core/store/module-user-store";
import { toast } from "sonner";

const INITIAL_LOGIN_STATE: InitActionStateProps = {
  success: false,
  fromAction: false,
};

const useModalUser = () => {
  const [formState, formAction, isPending] = useActionState(
    addNewUser,
    INITIAL_LOGIN_STATE
  );
  const { modalAdd, setModalAdd } = useModuleUserStore();

  const handleCancelButton = () => {
    setModalAdd(false);
  };

  useEffect(() => {
    if (formState.fromAction && formState.success) {
      setModalAdd(false);
      toast.success("Usuario creado correctamente.");
    } else if (formState.fromAction && !formState.success) {
      toast.error("Error al crear el usuario, intenta nuevamente.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formState]);

  const errorValidation = formState.errorValidation || "";
  const emailPrev = formState.email || "";

  return {
    open: modalAdd,
    errorValidation,
    emailPrev,
    formAction,
    isPending,
    handleCancelButton,
  };
};

export default useModalUser;
