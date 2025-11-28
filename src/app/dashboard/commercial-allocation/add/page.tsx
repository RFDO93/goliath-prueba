"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Card, CardHeader, CardTitle } from "@shared/components/ui/card";
import { Separator } from "@shared/components/ui/separator";

import ConfirmDialog from "@shared/components/dialog/confirm-dialog";
import LoadingDialog from "@shared/components/dialog/loading-dialog";
import CommercialAllocationAddView from "@modules/dashboard/commercial-allocation/components/commercial-allocation-add-view";

type ConfirmDialogProps = {
  title: string;
  description: string;
};

function AddCommercialAllocationPage() {
  const router = useRouter();
  const [modalConfirm, setModalConfirm] = useState<ConfirmDialogProps | null>(
    null
  );

  const [loading, setLoading] = useState<boolean>(false);

  const funSetTimeout = (time: number) =>
    new Promise((resolve) => setTimeout(resolve, time));

  const handleAcceptConfirm = async () => {
    setModalConfirm(null);
    setLoading(true);
    await funSetTimeout(3000);

    setLoading(false);
    router.push("/dashboard/commercial-allocation/detail/1");
  };

  return (
    <>
      <ConfirmDialog
        open={!!modalConfirm}
        onClose={() => setModalConfirm(null)}
        onConfirm={handleAcceptConfirm}
        title={modalConfirm?.title || ""}
        description={modalConfirm?.description || ""}
      />
      <LoadingDialog open={loading} onClose={() => {}} />
      <section className="p-5">
        <Card>
          <CardHeader>
            <CardTitle className=" text-2xl">
              Crear Carga de Alocación comercial
            </CardTitle>
          </CardHeader>
          <Separator className="-mt-2" />
          <CommercialAllocationAddView />
        </Card>
      </section>
    </>
  );
}

export default AddCommercialAllocationPage;
