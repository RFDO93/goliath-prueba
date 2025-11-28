import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@shared/components/ui/table";

function DataListGroup() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead rowSpan={2}>Año - Mes</TableHead>
          <TableHead colSpan={2}>Accesorios</TableHead>
          <TableHead colSpan={2}>Calzado</TableHead>
          <TableHead colSpan={2}>Vestuario</TableHead>
          <TableHead rowSpan={2} className=" text-center">
            Total Suma de Booking
          </TableHead>
          <TableHead rowSpan={2} className=" text-center">
            Total Suma de Potencial
          </TableHead>
        </TableRow>
        <TableRow>
          <TableHead>Suma de Booking</TableHead>
          <TableHead>Suma de Potencial</TableHead>
          <TableHead>Suma de Booking</TableHead>
          <TableHead>Suma de Potencial</TableHead>
          <TableHead>Suma de Booking</TableHead>
          <TableHead>Suma de Potencial</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className=" bg-neutral-800">
          <TableCell className=" font-bold">2026</TableCell>
          <TableCell className=" font-bold">390</TableCell>
          <TableCell className=" font-bold">$ 4.728.330</TableCell>
          <TableCell className=" font-bold">14.484</TableCell>
          <TableCell className=" font-bold">$ 232.034.136</TableCell>
          <TableCell className=" font-bold">0</TableCell>
          <TableCell className=" font-bold">$ 0</TableCell>
          <TableCell className=" font-bold">14.874</TableCell>
          <TableCell className=" font-bold">$ 236.762.466</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className=" text-sm">Marzo</TableCell>
          <TableCell className=" text-sm">390</TableCell>
          <TableCell className=" text-sm">$ 4.728.330</TableCell>
          <TableCell className=" text-sm">5.196</TableCell>
          <TableCell className=" text-sm">$ 77.957.574</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">$ 0</TableCell>
          <TableCell className=" text-sm">5.586</TableCell>
          <TableCell className=" text-sm">$ 82.685.904</TableCell>
        </TableRow>

        <TableRow>
          <TableCell className=" text-sm">Abril</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">8.190</TableCell>
          <TableCell className=" text-sm">$ 131.091.198</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">$ 0</TableCell>
          <TableCell className=" text-sm">8.190</TableCell>
          <TableCell className=" text-sm">$ 82.685.904</TableCell>
        </TableRow>

        <TableRow>
          <TableCell className=" text-sm">Mayo</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">642</TableCell>
          <TableCell className=" text-sm">$ 11.839.440</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">$ 0</TableCell>
          <TableCell className=" text-sm">642</TableCell>
          <TableCell className=" text-sm">$ 11.839.440</TableCell>
        </TableRow>

        <TableRow>
          <TableCell className=" text-sm">Junio</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">456</TableCell>
          <TableCell className=" text-sm">$ 11.091.924</TableCell>
          <TableCell className=" text-sm">0</TableCell>
          <TableCell className=" text-sm">$ 0</TableCell>
          <TableCell className=" text-sm">456</TableCell>
          <TableCell className=" text-sm">$ 11.091.924</TableCell>
        </TableRow>

        <TableRow className=" bg-neutral-600">
          <TableCell className=" font-bold">Total General</TableCell>
          <TableCell className=" font-bold">390</TableCell>
          <TableCell className=" font-bold">$ 4.728.330</TableCell>
          <TableCell className=" font-bold">14.484</TableCell>
          <TableCell className=" font-bold">$ 232.034.136</TableCell>
          <TableCell className=" font-bold">0</TableCell>
          <TableCell className=" font-bold">$ 0</TableCell>
          <TableCell className=" font-bold">14.484</TableCell>
          <TableCell className=" font-bold">$ 232.034.136</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export default DataListGroup;
