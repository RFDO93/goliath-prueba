"use client";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { TrendingUp } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@shared/components/ui/chart";
import { ButtonGroup } from "@shared/components/ui/button-group";
import { Button } from "@shared/components/ui/button";
import { useState } from "react";

const chartDataBooking = [
  { month: "Marzo", accesorios: 390, calzado: 100, vestuario: 100 },
  { month: "Abril", accesorios: 305, calzado: 7243, vestuario: 100 },
  { month: "Mayo", accesorios: 237, calzado: 8271, vestuario: 100 },
  { month: "Junio", accesorios: 73, calzado: 864, vestuario: 100 },
];

const chartDataPotencial = [
  {
    month: "Marzo",
    accesorios: 4728330,
    calzado: 232034136,
    vestuario: 1000000,
  },
  {
    month: "Abril",
    accesorios: 6050000,
    calzado: 300000000,
    vestuario: 1000000,
  },
  {
    month: "Mayo",
    accesorios: 7000000,
    calzado: 350000000,
    vestuario: 1000000,
  },
  {
    month: "Junio",
    accesorios: 8000000,
    calzado: 400000000,
    vestuario: 1000000,
  },
];

const chartConfig = {
  accesorios: {
    label: "Accesorios",
    color: "var(--chart-1)",
  },
  calzado: {
    label: "Calzado",
    color: "var(--chart-2)",
  },
  vestuario: {
    label: "Vestuario",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

function DataChart() {
  const [chartData, setChartData] = useState(chartDataBooking);
  const [typeData, setTypeData] = useState<"booking" | "potencial">("booking");

  const handleTypeDataChange = (type: "booking" | "potencial") => {
    setTypeData(type);
    if (type === "booking") {
      setChartData(chartDataBooking);
    } else {
      setChartData(chartDataPotencial);
    }
  };

  return (
    <Card>
      <CardHeader>
        <ButtonGroup>
          <Button
            variant={typeData === "booking" ? "default" : "outline"}
            onClick={() => handleTypeDataChange("booking")}
          >
            Booking
          </Button>
          <Button
            variant={typeData === "potencial" ? "default" : "outline"}
            onClick={() => handleTypeDataChange("potencial")}
          >
            Suma de Potencial
          </Button>
        </ButtonGroup>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="accesorios" fill="var(--chart-1)" radius={4} />
            <Bar dataKey="calzado" fill="var(--chart-2)" radius={4} />
            <Bar dataKey="vestuario" fill="var(--chart-3)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default DataChart;
