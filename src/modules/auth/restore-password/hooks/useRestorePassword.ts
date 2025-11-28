import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { actions } from "@core/actions";
import { type ActionsFormStateRestorePassword } from "@core/types/actions";

const INIT_STATE_ACTION: ActionsFormStateRestorePassword = {
  fields: {
    email: "",
  },
  errorServer: "",
  errorValidation: {
    email: "",
  },
  isSuccess: false,
  fromAction: false,
};

const useRestorePassword = () => {
  const router = useRouter();
  const [formState, formAction, isPending] = useActionState(
    actions.auth.restorePassword,
    INIT_STATE_ACTION
  );

  useEffect(() => {
    console.log("Restore Password Form State:", formState);
    if (formState.fromAction) {
      if (formState.isSuccess) {
        toast.success("Se ha enviado un correo para restaurar la contraseña.");
        router.replace("/login");
      } else {
        if (formState.errorServer) {
          toast.error(formState.errorServer);
        } else {
          toast.error("Error en el formulario de restauración de contraseña.");
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formState]);

  return {
    formAction,
    isPending,
    formState,
  };
};

export default useRestorePassword;
