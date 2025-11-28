import { Button } from "@shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@shared/components/ui/dropdown-menu";
import { IconAdjustmentsHorizontal } from "@tabler/icons-react";

function FilterDataOptions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className=" w-fit">
          <IconAdjustmentsHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="start">
        <DropdownMenuLabel>Años</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuCheckboxItem checked>2024</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked>2025</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked>2026</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>

        <DropdownMenuLabel>Clases</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuCheckboxItem checked>
            Accesorios
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked>Calzado</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked>Vestuario</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default FilterDataOptions;
