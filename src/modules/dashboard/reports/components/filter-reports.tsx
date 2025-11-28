"use client";

import { Button } from "@shared/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@shared/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@shared/components/ui/select";

function FilterReports() {
  return (
    <FieldGroup>
      <FieldSet>
        <div className="flex flex-row items-end gap-4 mb-4">
          <div className="grid grid-cols-4 gap-4 flex-1">
            <Field>
              <FieldLabel htmlFor="checkout-7j9-card-name-43j">KAM</FieldLabel>
              <Select>
                <SelectTrigger className="w-[180px] disabled:cursor-default">
                  <SelectValue placeholder="Seleccione un KAM" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Seleccione un KAM</SelectLabel>
                    <SelectItem value="diego-vegas">Diego Vegas</SelectItem>
                    <SelectItem value="hamilton-borges">
                      Hamilton Borges
                    </SelectItem>
                    <SelectItem value="marcelo-zapata">
                      Marcelo Zapata
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                Cliente
              </FieldLabel>
              <Select>
                <SelectTrigger className="w-[180px] disabled:cursor-default">
                  <SelectValue placeholder="Seleccione un Cliente" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Seleccione un Cliente</SelectLabel>
                    <SelectItem value="falabella">Falabella</SelectItem>
                    <SelectItem value="paris">Paris </SelectItem>
                    <SelectItem value="ripley">Ripley</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                Genero
              </FieldLabel>
              <Select>
                <SelectTrigger className="w-[180px] disabled:cursor-default">
                  <SelectValue placeholder="Seleccione un Genero" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Seleccione un Genero</SelectLabel>
                    <SelectItem value="hombre">Hombre</SelectItem>
                    <SelectItem value="mujer">Mujer</SelectItem>
                    <SelectItem value="Niño">Niño</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                Sub Categoría
              </FieldLabel>
              <Select>
                <SelectTrigger className="w-[180px] disabled:cursor-default">
                  <SelectValue placeholder="Seleccione un Sub Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Seleccione un Sub Categoría</SelectLabel>
                    <SelectItem value="run">RUN</SelectItem>
                    <SelectItem value="sportstyle">SPORTSTYLE</SelectItem>
                    <SelectItem value="train">TRAIN</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Button>Buscar</Button>
        </div>
      </FieldSet>
    </FieldGroup>
  );
}

export default FilterReports;
