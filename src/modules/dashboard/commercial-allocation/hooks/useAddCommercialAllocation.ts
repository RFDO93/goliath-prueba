import { useDataBrandListStore } from "@core/store/data-brand-store";
import { useDataClassListStore } from "@core/store/data-class-store";
import { useDataCollectionListStore } from "@core/store/data-collection-store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ConfirmDialogProps } from "../types/types";

const useAddCommercialAllocation = () => {
  const { data: listBrand } = useDataBrandListStore();
  const { data: listClass } = useDataClassListStore();
  const { data: listCollection } = useDataCollectionListStore();

  const listBrandOptionsSelect = listBrand.map((brand) => ({
    label: brand.marca as string,
    value: `${brand.id}` as string,
  }));

  const listClassOptionsSelect = listClass.map((classItem) => ({
    label: classItem.clase as string,
    value: `${classItem.id}` as string,
  }));

  const listCollectionOptionsSelect = listCollection.map((collection) => ({
    label: collection.coleccion as string,
    value: `${collection.id}` as string,
  }));

  const router = useRouter();
  const [modalConfirm, setModalConfirm] = useState<ConfirmDialogProps | null>(
    null
  );
  const [isUploadFile, setIsUploadFile] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const funSetTimeout = (time: number) =>
    new Promise((resolve) => setTimeout(resolve, time));

  const handleFileUpload = async () => {
    if (isUploadFile) {
      setModalConfirm({
        title: "Confirmar acción",
        description: "¿Está seguro de que desea continuar?",
      });
      return;
    }

    setLoading(true);
    await funSetTimeout(2000);
    setIsUploadFile(true);
    setLoading(false);
  };

  const handleRemoveFile = () => {
    setIsUploadFile(false);
  };

  const handleAcceptConfirm = async () => {
    setModalConfirm(null);
    setLoading(true);
    await funSetTimeout(3000);

    setLoading(false);
    router.push("/dashboard/commercial-allocation/detail/1");
  };

  const handleCancel = () => {
    setModalConfirm(null);
    router.replace("/dashboard/commercial-allocation");
  };

  return {
    listBrandOptionsSelect,
    listClassOptionsSelect,
    listCollectionOptionsSelect,

    isUploadFile,

    handleFileUpload,
    handleRemoveFile,
    handleAcceptConfirm,
    handleCancel,
  };
};

export default useAddCommercialAllocation;
