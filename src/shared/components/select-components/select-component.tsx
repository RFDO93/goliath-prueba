"use client";
import { Field, FieldLabel } from "@shared/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@shared/components/ui/select";

export interface OptionsSelectType {
  label: string;
  value: string;
}

type ProsType = {
  options?: OptionsSelectType[];
  label?: string;
  disabled?: boolean;
  value?: string;
  placeholder?: string;
  textInitialOption?: string;
  textEmptyOptions?: string;
  onChange?: (value: string) => void;
};

function SelectComponent(props: ProsType) {
  const {
    options,
    label,
    disabled,
    value,
    placeholder,
    textInitialOption,
    textEmptyOptions,
    onChange,
  } = props;

  return (
    <Field>
      {label && <FieldLabel>{label}</FieldLabel>}
      <Select disabled={disabled} value={value} onValueChange={onChange}>
        <SelectTrigger className="w-[180px] disabled:cursor-default">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>
              {textInitialOption || "Seleccione una opción"}
            </SelectLabel>
            {options &&
              options.length > 0 &&
              options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            {(!options || options.length === 0) && (
              <SelectItem value="">
                {textEmptyOptions || "No hay opciones disponibles"}
              </SelectItem>
            )}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}

export default SelectComponent;
