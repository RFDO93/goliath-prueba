"use client";
import { IconUserPlus } from "@tabler/icons-react";

import useModuleUserStore from "@core/store/module-user-store";
import { Button } from "@shared/components/ui/button";

function ButtonAddUser() {
  const { setModalAdd } = useModuleUserStore();

  const handleButtonClick = () => {
    setModalAdd(true);
  };

  return (
    <Button variant={"default"} onClick={handleButtonClick}>
      <IconUserPlus className="mr-2" />
      Agregar usuario
    </Button>
  );
}

export default ButtonAddUser;
