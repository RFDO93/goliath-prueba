"use client";
import { useEffect, useState } from "react";

import { useReportsStore } from "@core/store/reports-store";
import SelectComponent from "@shared/components/select-components/select-component";
import { Button } from "@shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@shared/components/ui/dialog";
import { FieldGroup, FieldLegend, FieldSet } from "@shared/components/ui/field";
import { Separator } from "@shared/components/ui/separator";

function ModalDateSelection() {
  const dateRange = useReportsStore((state) => state.dateRange);
  const updateDateRange = useReportsStore((state) => state.updateDateRange);
  const openModal = dateRange.startDate && dateRange.endDate ? false : true;

  const handleSelectDate = () => {
    updateDateRange({ startDate: "ENE 2023", endDate: "MAR 2023" });
  };

  return (
    <Dialog open={!!openModal}>
      <DialogContent
        showCloseButton={false}
        className=" top-[186px] max-w-4xl! "
      >
        <DialogHeader>
          <DialogTitle>Seleccione Fecha para el Reporte</DialogTitle>
        </DialogHeader>
        <Separator />
        <div className="flex flex-col md:flex-row flex-1 gap-3">
          <FieldGroup>
            <FieldLegend className="mb-0 pb-0">Fecha de Inicio</FieldLegend>
            <FieldSet>
              <div className="grid grid-cols-2 gap-4">
                <SelectComponent
                  label="Mes"
                  placeholder="Seleccione un Mes"
                  options={[
                    { label: "Enero", value: "01" },
                    { label: "Febrero", value: "02" },
                    { label: "Marzo", value: "03" },
                  ]}
                />
                <SelectComponent
                  label="Año"
                  placeholder="Seleccione un Año"
                  options={[
                    { label: "2023", value: "2023" },
                    { label: "2024", value: "2024" },
                    { label: "2025", value: "2025" },
                    { label: "2026", value: "2026" },
                  ]}
                />
              </div>
            </FieldSet>
          </FieldGroup>
          <div className=" bg-gray-400 w-full h-[0.5px] md:h-full md:w-1"></div>
          <FieldGroup>
            <FieldLegend className="mb-0 pb-0">Fecha de Fin</FieldLegend>
            <FieldSet>
              <div className="grid grid-cols-2 gap-4">
                <SelectComponent
                  label="Mes"
                  placeholder="Seleccione un Mes"
                  options={[
                    { label: "Enero", value: "01" },
                    { label: "Febrero", value: "02" },
                    { label: "Marzo", value: "03" },
                  ]}
                />
                <SelectComponent
                  label="Año"
                  placeholder="Seleccione un Año"
                  options={[
                    { label: "2023", value: "2023" },
                    { label: "2024", value: "2024" },
                    { label: "2025", value: "2025" },
                    { label: "2026", value: "2026" },
                  ]}
                />
              </div>
            </FieldSet>
          </FieldGroup>
        </div>
        <DialogFooter>
          <Button className="w-full" onClick={handleSelectDate}>
            Buscar Información
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ModalDateSelection;
