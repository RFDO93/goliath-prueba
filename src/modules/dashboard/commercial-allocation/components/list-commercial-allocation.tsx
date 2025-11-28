"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type VisibilityState,
} from "@tanstack/react-table";
import { useRouter } from "next/navigation";

import { Button } from "@shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@shared/components/ui/dropdown-menu";
import { Input } from "@shared/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@shared/components/ui/table";

type columnTableType = {
  id: string;
  fecha: string;
  marca: string;
  clase: string;
  coleccion: string;
  metodo: string;
  modo: string;
  anno: string;
  nroRegistro: number;
  responsable: string;
};

const columns: ColumnDef<columnTableType>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "fecha",
    header: "Fecha",
  },
  {
    accessorKey: "marca",
    header: "Marca",
  },
  {
    accessorKey: "clase",
    header: "Clase",
  },
  {
    accessorKey: "coleccion",
    header: "Colección",
  },
  {
    accessorKey: "metodo",
    header: "Método de alocación",
  },
  {
    accessorKey: "modo",
    header: "Modo mensual",
  },
  {
    accessorKey: "anno",
    header: "Año base",
  },
  {
    accessorKey: "nroRegistro",
    header: "N° Registro cargados",
  },
  {
    accessorKey: "responsable",
    header: "Responsable",
  },
];

const data: columnTableType[] = [
  {
    id: "1",
    fecha: "22-10-2025 10:00",
    marca: "Under Armour",
    clase: "Calzado",
    coleccion: "Verano 2026",
    metodo: "Proporcional",
    modo: "Independiente",
    anno: "2025",
    nroRegistro: 150,
    responsable: "juan.perez@gmail.com",
  },
  {
    id: "2",
    fecha: "15-08-2025 15:00",
    marca: "Under Armour",
    clase: "Calzado",
    coleccion: "Verano 2026",
    metodo: "Prioridad",
    modo: "Independiente",
    anno: "2025",
    nroRegistro: 100,
    responsable: "maria.gonzalez@gmail.com",
  },
  {
    id: "3",
    fecha: "30-09-2025 09:30",
    marca: "Mercado Libre",
    clase: "Calzado",
    coleccion: "Verano 2026",
    metodo: "Fair share",
    modo: "rodante",
    anno: "2025",
    nroRegistro: 200,
    responsable: "pedro.sanchez@gmail.com",
  },
];

function ListCommercialAllocation() {
  const router = useRouter();
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const table = useReactTable({
    data,
    columns,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnFilters,
      columnVisibility,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Buscar por responsable"
          value={
            (table.getColumn("responsable")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("responsable")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columnas <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className=" cursor-pointer"
                      onClick={() =>
                        router.push(
                          `/dashboard/commercial-allocation/detail/${row.original.id}`
                        )
                      }
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No hubo resultados encontrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Anterior
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Siguientes
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ListCommercialAllocation;
