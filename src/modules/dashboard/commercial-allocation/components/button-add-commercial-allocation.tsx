"use client";
import { useRouter } from "next/navigation";
import { IconPlus } from "@tabler/icons-react";

import { Button } from "@shared/components/ui/button";

function ButtonAddCommercialAllocation() {
  const router = useRouter();
  return (
    <Button
      variant={"outline"}
      className=" cursor-pointer"
      onClick={() => router.push("/dashboard/commercial-allocation/add")}
    >
      <IconPlus />
      Crear nueva carga alocación
    </Button>
  );
}

export default ButtonAddCommercialAllocation;
