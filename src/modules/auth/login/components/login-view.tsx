import Image from "next/image";

import { Card, CardContent } from "@shared/components/ui/card";
import LogoGoliath from "@shared/assets/imgs/logo-goliath.png";

function LoginView({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={"flex flex-col gap-6"}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          {children}
          <div className="bg-muted relative hidden md:flex bgTexture place-items-center">
            <Image
              src={LogoGoliath}
              alt="Background Logo"
              className="ml-7"
              width={400}
              height={400}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginView;
