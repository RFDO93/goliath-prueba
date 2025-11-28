"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type VisibilityState,
} from "@tanstack/react-table";
import {
  IconArrowBackUp,
  IconChartDots2,
  IconCheckupList,
  IconPackage,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";

import ChatIA from "@shared/components/layout/chat-ia";
import { Button } from "@shared/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@shared/components/ui/dropdown-menu";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@shared/components/ui/field";
import { Input } from "@shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@shared/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@shared/components/ui/table";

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

function DetailCommercialAllocation() {
  const router = useRouter();
  const [openChat, setOpenChat] = useState(false);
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

  const handleOpenChat = () => {
    setOpenChat(true);
  };

  const handleCloseChat = () => {
    setOpenChat(false);
  };

  return (
    <section className="p-5">
      <ChatIA open={openChat} handleCloseSheet={handleCloseChat} />
      <Card>
        <CardHeader>
          <CardTitle className=" text-2xl">
            Detalle carga de Alocación comercial
          </CardTitle>
          <CardAction>
            <Button
              variant={"outline"}
              className=" cursor-pointer"
              onClick={handleOpenChat}
            >
              <img width={16} height={16} src="/assets/imgs/gemini-color.svg" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FieldSet>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Marca
                  </FieldLabel>
                  <Select disabled value="under-armour">
                    <SelectTrigger className="w-[180px] disabled:cursor-default">
                      <SelectValue placeholder="Seleccione una marca" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Seleccione una marca</SelectLabel>
                        <SelectItem value="under-armour">
                          Under Armour
                        </SelectItem>
                        <SelectItem value="vans">Vans</SelectItem>
                        <SelectItem value="merrell">Merrell</SelectItem>
                        <SelectItem value="azaleia">Azaleia</SelectItem>
                        <SelectItem value="husp-puppies">
                          Husp Puppies
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Clase
                  </FieldLabel>
                  <Select disabled value="accesorios">
                    <SelectTrigger className="w-[180px] disabled:cursor-default">
                      <SelectValue placeholder="Seleccione una clase" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Seleccione una clase</SelectLabel>
                        <SelectItem value="accesorios">Accesorios</SelectItem>
                        <SelectItem value="calzado">Calzado</SelectItem>
                        <SelectItem value="vestuario">Vestuario</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Colección
                  </FieldLabel>
                  <Select disabled value="verano2026">
                    <SelectTrigger className="w-[180px] disabled:cursor-default">
                      <SelectValue placeholder="Seleccione una colección" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Seleccione una colección</SelectLabel>
                        <SelectItem value="verano2026">Verano 2026</SelectItem>
                        <SelectItem value="invierno2026">
                          Invierno 2026
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Método de alocación
                  </FieldLabel>
                  <Select disabled value="proporcional">
                    <SelectTrigger className="w-[180px] disabled:cursor-default">
                      <SelectValue placeholder="Seleccione un método de alocación" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>
                          Seleccione un método de alocación
                        </SelectLabel>
                        <SelectItem value="proporcional">
                          Proporcional
                        </SelectItem>
                        <SelectItem value="prioridad">Prioridad</SelectItem>
                        <SelectItem value="fair-share">Fair share</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Modo mensual
                  </FieldLabel>
                  <Select value="independiente" disabled>
                    <SelectTrigger className="w-[180px] disabled:cursor-default">
                      <SelectValue placeholder="Seleccione un modo mensual" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Seleccione un modo mensual</SelectLabel>
                        <SelectItem value="independiente">
                          Independiente (por mes)
                        </SelectItem>
                        <SelectItem value="rodante">
                          Rodante (carry-over)
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Fecha de carga
                  </FieldLabel>
                  <input
                    disabled
                    type="text"
                    className="w-full disabled:cursor-default rounded-md border border-input bg-muted px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50"
                    value="22-10-2025 10:00"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                    Usuario que realizó la carga
                  </FieldLabel>
                  <input
                    disabled
                    type="text"
                    className="w-full disabled:cursor-default rounded-md border border-input bg-muted px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50"
                    value="juan.perez@gmail.com"
                  />
                </Field>
              </div>
            </FieldSet>

            <FieldSeparator />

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

            <div className="w-full">
              <div className="flex items-center">
                <Input
                  placeholder="Buscar por Cliente ID"
                  value={
                    (table
                      .getColumn("cliente_id")
                      ?.getFilterValue() as string) ?? ""
                  }
                  onChange={(event) =>
                    table
                      .getColumn("cliente_id")
                      ?.setFilterValue(event.target.value)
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
              <div className="overflow-hidden rounded-md border mt-4">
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
                                console.log(cell.row.getValue("id"))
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
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button
            variant={"default"}
            onClick={() => {
              router.push("/dashboard/commercial-allocation");
            }}
          >
            Volver al listado <IconArrowBackUp />
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}

export default DetailCommercialAllocation;
