"use client";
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
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { mockListData } from "../mock/listData";

export type columnTableType = {
  poNo: string | number;
  article: string;
  sku: string;
  description: string;
  size: string;
  upc: string | number;
  division: string;
  gender: string;
  subCategory: string;
  tipo: string;
  deliveryDate: string; // podría ser Date si lo parseas
  ocNumber: string | number; // OC#
  asn: string;
  marca: string;
  kam: string;
  cliente: string;
  whsl: number | string; // depende del archivo real
  potencial: number | string;
  statusLlegada: string;
  mesDisponible: string;
  contenedor: string | number;
  fecha: string; // podría ser Date
  booking: string | number;
  anio: string | number; // Año
};

const columns: ColumnDef<columnTableType>[] = [
  { accessorKey: "poNo", header: "PO No" },
  { accessorKey: "article", header: "Article" },
  { accessorKey: "sku", header: "SKU" },
  { accessorKey: "description", header: "Description" },
  { accessorKey: "size", header: "Size" },
  { accessorKey: "upc", header: "UPC" },
  { accessorKey: "division", header: "Division" },
  { accessorKey: "gender", header: "Gender" },
  { accessorKey: "subCategory", header: "Sub Category" },
  { accessorKey: "tipo", header: "TIPO" },
  { accessorKey: "deliveryDate", header: "Delivery Date" },
  { accessorKey: "ocNumber", header: "OC#" },
  { accessorKey: "asn", header: "ASN" },
  { accessorKey: "marca", header: "Marca" },
  { accessorKey: "kam", header: "KAM" },
  { accessorKey: "cliente", header: "Cliente" },
  { accessorKey: "whsl", header: "WHSL" },
  { accessorKey: "potencial", header: "Potencial" },
  { accessorKey: "statusLlegada", header: "Status llegada" },
  { accessorKey: "mesDisponible", header: "Mes disponible" },
  { accessorKey: "contenedor", header: "Contenedor" },
  { accessorKey: "fecha", header: "Fecha" },
  { accessorKey: "booking", header: "Booking" },
  { accessorKey: "anio", header: "Año" },
];

function DataList() {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const table = useReactTable({
    data: mockListData,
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
          placeholder="Buscar por poNo"
          value={(table.getColumn("poNo")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("poNo")?.setFilterValue(event.target.value)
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
                    <TableCell key={cell.id}>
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

export default DataList;
