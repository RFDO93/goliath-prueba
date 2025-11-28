"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
} from "@shared/components/ui/dropdown-menu";
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@shared/components/ui/card";
import { Input } from "@shared/components/ui/input";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@shared/components/ui/table";
import {
  IconPackage,
  IconCheckupList,
  IconChartDots2,
} from "@tabler/icons-react";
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
import { Button } from "@shared/components/ui/button";

type columnTableType = {
  id?: number;
  cliente?: string;
  cliente_id: string;
  anno?: number;
  alocado?: number;
  cobertura?: string;
  marca?: string;
  clase?: string;
  collection?: string;
  canal?: string;
  sku: string;
  mes: number;
  qty_booking: number;
  prioridad_cliente: number;
};

const columns: ColumnDef<columnTableType>[] = [
  {
    accessorKey: "id",
    header: "N°",
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "cliente",
    header: "Cliente",
  },
  {
    accessorKey: "anno",
    header: "Año",
  },
  {
    accessorKey: "mes",
    header: "Mes",
  },
  {
    accessorKey: "qty_booking",
    header: "Booking",
  },
  {
    accessorKey: "alocado",
    header: "Alocado",
  },
  {
    accessorKey: "cobertura",
    header: "Cobertura",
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
    accessorKey: "collection",
    header: "Colección",
  },
  {
    accessorKey: "canal",
    header: "Canal",
  },
  {
    accessorKey: "prioridad_cliente",
    header: "Prioridad Cliente",
  },
];

const data: columnTableType[] = [
  {
    id: 326,
    cliente: "RIPLEY",
    cliente_id: "RIPLEY",
    anno: 2025,
    mes: 11,
    qty_booking: 55,
    alocado: 0,
    cobertura: "0",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 80,
  },
  {
    id: 327,
    cliente: "FALABELLA",
    cliente_id: "FALABELLA",
    anno: 2025,
    mes: 11,
    qty_booking: 284,
    alocado: 10,
    cobertura: "3.5211",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 100,
  },
  {
    id: 328,
    cliente: "PARIS",
    cliente_id: "PARIS",
    anno: 2025,
    mes: 11,
    qty_booking: 162,
    alocado: 0,
    cobertura: "0",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 95,
  },
  {
    id: 329,
    cliente: "RIPLEY",
    cliente_id: "RIPLEY",
    anno: 2025,
    mes: 11,
    qty_booking: 110,
    alocado: 0,
    cobertura: "0",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 80,
  },
  {
    id: 330,
    cliente: "FALABELLA",
    cliente_id: "FALABELLA",
    anno: 2025,
    mes: 11,
    qty_booking: 426,
    alocado: 10,
    cobertura: "2.3474",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 100,
  },
  {
    id: 331,
    cliente: "PARIS",
    cliente_id: "PARIS",
    anno: 2025,
    mes: 11,
    qty_booking: 162,
    alocado: 0,
    cobertura: "0",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 95,
  },
  {
    id: 332,
    cliente: "RIPLEY",
    cliente_id: "RIPLEY",
    anno: 2025,
    mes: 11,
    qty_booking: 110,
    alocado: 0,
    cobertura: "0",
    marca: "UNDER ARMOUR",
    clase: "CALZADO",
    collection: "VERANO 2026",
    canal: "wholesale",
    sku: "3028252-002",
    prioridad_cliente: 80,
  },
];

function ListBookingUpload() {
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
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-3 @5xl/main:grid-cols-3">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription className="flex flex-row items-center gap-3">
              <IconPackage size={"26"} className="" />
              Cantidad Bookeada
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              98.807
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription className="flex flex-row items-center gap-3">
              <IconCheckupList size={"26"} className="" />
              Cantidad Alocada
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              47.588
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="@container/card">
          <CardHeader>
            <CardDescription className="flex flex-row items-center gap-3">
              <IconChartDots2 size={"26"} className="" />% Cobertura
            </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              48.16%
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
      <div className="flex items-center py-4">
        <Input
          placeholder="Buscar por Cliente ID"
          value={
            (table.getColumn("cliente_id")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("cliente_id")?.setFilterValue(event.target.value)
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
                      onClick={() => console.log(cell.row.getValue("id"))}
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

export default ListBookingUpload;
