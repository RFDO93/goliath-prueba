"use client";
import { IconRotateClockwise } from "@tabler/icons-react";

import { Button } from "@shared/components/ui/button";
import { CardContent } from "@shared/components/ui/card";

import {
  Field,
  FieldGroup,
  FieldSeparator,
  FieldSet,
} from "@shared/components/ui/field";

import UploadFileAdd from "@modules/dashboard/commercial-allocation/components/upload-file-add";
import ListBookingUpload from "@modules/dashboard/commercial-allocation/components/list-booking-upload";
import useAddCommercialAllocation from "@modules/dashboard/commercial-allocation/hooks/useAddCommercialAllocation";
import SelectComponent, {
  OptionsSelectType,
} from "@shared/components/select-components/select-component";

function CommercialAllocationAddView() {
  const {
    listBrandOptionsSelect,
    listClassOptionsSelect,
    listCollectionOptionsSelect,
    isUploadFile,
    handleFileUpload,
    handleRemoveFile,
    handleAcceptConfirm,
    handleCancel,
  } = useAddCommercialAllocation();

  return (
    <CardContent>
      <FieldGroup>
        <FieldSet>
          <div className="grid grid-cols-3 gap-4">
            <SelectComponent
              label="Marca"
              placeholder="Seleccione una marca"
              disabled={isUploadFile}
              options={listBrandOptionsSelect as OptionsSelectType[]}
            />
            <SelectComponent
              label="Clase"
              placeholder="Seleccione una clase"
              disabled={isUploadFile}
              options={listClassOptionsSelect as OptionsSelectType[]}
            />
            <SelectComponent
              label="Colección"
              placeholder="Seleccione una colección"
              disabled={isUploadFile}
              options={listCollectionOptionsSelect as OptionsSelectType[]}
            />
          </div>
        </FieldSet>
        <FieldSeparator className="m-0" />
        {!isUploadFile ? <UploadFileAdd /> : <ListBookingUpload />}

        <Field orientation="horizontal">
          <Button
            type="button"
            className={`cursor-pointer ${
              isUploadFile
                ? "bg-green-700 hover:bg-green-800 focus:ring-green-700 text-amber-50"
                : ""
            }`}
            onClick={handleFileUpload}
          >
            {isUploadFile ? "Grabar Alocación" : "Cargar archivo"}
          </Button>
          {isUploadFile && (
            <Button
              variant="destructive"
              className="w-fit"
              onClick={handleRemoveFile}
            >
              <IconRotateClockwise />
              Cargar otro archivo
            </Button>
          )}
          <Button
            variant="outline"
            className=" cursor-pointer"
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </CardContent>
  );
}

export default CommercialAllocationAddView;
