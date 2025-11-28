"use client";
import { IconLogout } from "@tabler/icons-react";

import { Button } from "@shared/components/ui/button";
import { actions } from "@core/actions";

function ButtonLogout() {
  return (
    <form action={actions.auth.logoutUser}>
      <Button variant={"default"} className=" w-full">
        Logout <IconLogout className="ml-2" />
      </Button>
    </form>
  );
}

export default ButtonLogout;
