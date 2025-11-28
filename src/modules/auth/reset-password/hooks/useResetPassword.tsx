import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { resetPassword } from "@core/actions/auth/auth-actions";

const INIT_STATE_RESET_PASSWORD = {
  fields: {
    newPassword: "",
  },
  errorServer: "",
  errorValidation: {
    newPassword: "",
  },
  isSuccess: false,
  fromAction: false,
  token: "",
};

const useResetPassword = (props: { token: string }) => {
  const router = useRouter();

  const [stateForm, actionForm, isPending] = useActionState(resetPassword, {
    ...INIT_STATE_RESET_PASSWORD,
    token: props.token || "",
  });

  const { errorValidation, errorServer } = stateForm;

  useEffect(() => {
    if (stateForm.fromAction) {
      if (stateForm.isSuccess) {
        toast.success(
          "Contraseña restablecida con éxito. Ahora puedes iniciar sesión con tu nueva contraseña."
        );
        router.replace("/login");
      } else {
        toast.error(errorServer || "Error al restablecer la contraseña.");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateForm]);

  return {
    actionForm,
    isPending,
    errorValidation,
    errorServer,
  };
};

export default useResetPassword;
