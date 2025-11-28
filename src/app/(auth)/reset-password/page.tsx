import Image from "next/image";

import LogoGoliath from "@shared/assets/imgs/logo.png";
import Placeholder from "@modules/auth/login/components/placeholder";
import LoginView from "@modules/auth/login/components/login-view";
import ResetPasswordForm from "@modules/auth/reset-password/components/reset-password-form";
import { Suspense } from "react";
import { Spinner } from "@shared/components/ui/spinner";

function ResetPasswordPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10 relative">
      <div className=" w-28 px-2 py-1 rounded-lg bg-transparent dark:bg-slate-100 z-10 left-6 top-6 absolute">
        <Image src={LogoGoliath} alt="Logo Goliath" width={150} height={50} />
      </div>
      <Placeholder className=" absolute z-0 top-0 left-0 w-screen h-screen" />
      <div className="w-full max-w-sm md:max-w-4xl z-10 relative">
        <LoginView>
          <Suspense fallback={<Spinner />}>
            <ResetPasswordForm />
          </Suspense>
        </LoginView>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
