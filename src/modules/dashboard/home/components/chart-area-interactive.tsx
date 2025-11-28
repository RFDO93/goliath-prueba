"use client";
import { useState } from "react";
import { Area, CartesianGrid, XAxis, AreaChart } from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@shared/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@shared/components/ui/select";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@shared/components/ui/toggle-group";

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  mercadolibre: {
    label: "Mercado Libre",
    color: "var(--primary)",
  },
  ripley: {
    label: "Ripley",
    color: "var(--primary)",
  },
  falabella: {
    label: "Falabella",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

const chartData = [
  { date: "2024-04-01", falabella: 222, mercadolibre: 150, ripley: 100 },
  { date: "2024-04-02", falabella: 97, mercadolibre: 180, ripley: 90 },
  { date: "2024-04-03", falabella: 167, mercadolibre: 120, ripley: 55 },
  { date: "2024-04-04", falabella: 242, mercadolibre: 260, ripley: 33 },
  { date: "2024-04-05", falabella: 373, mercadolibre: 290, ripley: 12 },
  { date: "2024-04-06", falabella: 301, mercadolibre: 340, ripley: 40 },
  { date: "2024-04-07", falabella: 245, mercadolibre: 180, ripley: 50 },
  { date: "2024-04-08", falabella: 409, mercadolibre: 320, ripley: 76 },
  { date: "2024-04-09", falabella: 59, mercadolibre: 110, ripley: 45 },
  { date: "2024-04-10", falabella: 261, mercadolibre: 190, ripley: 56 },
  { date: "2024-04-11", falabella: 327, mercadolibre: 350, ripley: 77 },
  { date: "2024-04-12", falabella: 292, mercadolibre: 210, ripley: 88 },
  { date: "2024-04-13", falabella: 342, mercadolibre: 380, ripley: 99 },
  { date: "2024-04-14", falabella: 137, mercadolibre: 220, ripley: 100 },
  { date: "2024-04-15", falabella: 120, mercadolibre: 170, ripley: 44 },
  { date: "2024-04-16", falabella: 138, mercadolibre: 190, ripley: 56 },
  { date: "2024-04-17", falabella: 446, mercadolibre: 360, ripley: 22 },
  { date: "2024-04-18", falabella: 364, mercadolibre: 410, ripley: 66 },
  { date: "2024-04-19", falabella: 243, mercadolibre: 180, ripley: 88 },
  { date: "2024-04-20", falabella: 89, mercadolibre: 150, ripley: 22 },
  { date: "2024-04-21", falabella: 137, mercadolibre: 200, ripley: 54 },
  { date: "2024-04-22", falabella: 224, mercadolibre: 170, ripley: 77 },
  { date: "2024-04-23", falabella: 138, mercadolibre: 230, ripley: 88 },
  { date: "2024-04-24", falabella: 387, mercadolibre: 290, ripley: 33 },
  { date: "2024-04-25", falabella: 215, mercadolibre: 250, ripley: 22 },
  { date: "2024-04-26", falabella: 75, mercadolibre: 130, ripley: 66 },
  { date: "2024-04-27", falabella: 383, mercadolibre: 420, ripley: 77 },
  { date: "2024-04-28", falabella: 122, mercadolibre: 180, ripley: 88 },
  { date: "2024-04-29", falabella: 315, mercadolibre: 240, ripley: 66 },
  { date: "2024-04-30", falabella: 454, mercadolibre: 380, ripley: 54 },
  { date: "2024-05-01", falabella: 165, mercadolibre: 220, ripley: 33 },
  { date: "2024-05-02", falabella: 293, mercadolibre: 310, ripley: 77 },
  { date: "2024-05-03", falabella: 247, mercadolibre: 190, ripley: 88 },
  { date: "2024-05-04", falabella: 385, mercadolibre: 420, ripley: 99 },
  { date: "2024-05-05", falabella: 481, mercadolibre: 390, ripley: 44 },
  { date: "2024-05-06", falabella: 498, mercadolibre: 520, ripley: 33 },
  { date: "2024-05-07", falabella: 388, mercadolibre: 300, ripley: 46 },
  { date: "2024-05-08", falabella: 149, mercadolibre: 210, ripley: 66 },
  { date: "2024-05-09", falabella: 227, mercadolibre: 180, ripley: 33 },
  { date: "2024-05-10", falabella: 293, mercadolibre: 330, ripley: 66 },
  { date: "2024-05-11", falabella: 335, mercadolibre: 270, ripley: 33 },
  { date: "2024-05-12", falabella: 197, mercadolibre: 240, ripley: 22 },
  { date: "2024-05-13", falabella: 197, mercadolibre: 160, ripley: 77 },
  { date: "2024-05-14", falabella: 448, mercadolibre: 490, ripley: 88 },
  { date: "2024-05-15", falabella: 473, mercadolibre: 380, ripley: 99 },
  { date: "2024-05-16", falabella: 338, mercadolibre: 400, ripley: 66 },
  { date: "2024-05-17", falabella: 499, mercadolibre: 420, ripley: 46 },
  { date: "2024-05-18", falabella: 315, mercadolibre: 350, ripley: 24 },
  { date: "2024-05-19", falabella: 235, mercadolibre: 180, ripley: 75 },
  { date: "2024-05-20", falabella: 177, mercadolibre: 230, ripley: 22 },
  { date: "2024-05-21", falabella: 82, mercadolibre: 140, ripley: 77 },
  { date: "2024-05-22", falabella: 81, mercadolibre: 120, ripley: 55 },
  { date: "2024-05-23", falabella: 252, mercadolibre: 290, ripley: 88 },
  { date: "2024-05-24", falabella: 294, mercadolibre: 220, ripley: 44 },
  { date: "2024-05-25", falabella: 201, mercadolibre: 250, ripley: 88 },
  { date: "2024-05-26", falabella: 213, mercadolibre: 170, ripley: 55 },
  { date: "2024-05-27", falabella: 420, mercadolibre: 460, ripley: 44 },
  { date: "2024-05-28", falabella: 233, mercadolibre: 190, ripley: 88 },
  { date: "2024-05-29", falabella: 78, mercadolibre: 130, ripley: 55 },
  { date: "2024-05-30", falabella: 340, mercadolibre: 280, ripley: 67 },
  { date: "2024-05-31", falabella: 178, mercadolibre: 230, ripley: 99 },
  { date: "2024-06-01", falabella: 178, mercadolibre: 200, ripley: 77 },
  { date: "2024-06-02", falabella: 470, mercadolibre: 410, ripley: 66 },
  { date: "2024-06-03", falabella: 103, mercadolibre: 160, ripley: 55 },
  { date: "2024-06-04", falabella: 439, mercadolibre: 380, ripley: 88 },
  { date: "2024-06-05", falabella: 88, mercadolibre: 140, ripley: 44 },
  { date: "2024-06-06", falabella: 294, mercadolibre: 250, ripley: 77 },
  { date: "2024-06-07", falabella: 323, mercadolibre: 370, ripley: 88 },
  { date: "2024-06-08", falabella: 385, mercadolibre: 320, ripley: 66 },
  { date: "2024-06-09", falabella: 438, mercadolibre: 480, ripley: 55 },
  { date: "2024-06-10", falabella: 155, mercadolibre: 200, ripley: 54 },
  { date: "2024-06-11", falabella: 92, mercadolibre: 150, ripley: 124 },
  { date: "2024-06-12", falabella: 492, mercadolibre: 420, ripley: 153 },
  { date: "2024-06-13", falabella: 81, mercadolibre: 130, ripley: 64 },
  { date: "2024-06-14", falabella: 426, mercadolibre: 380, ripley: 22 },
  { date: "2024-06-15", falabella: 307, mercadolibre: 350, ripley: 66 },
  { date: "2024-06-16", falabella: 371, mercadolibre: 310, ripley: 88 },
  { date: "2024-06-17", falabella: 475, mercadolibre: 520, ripley: 99 },
  { date: "2024-06-18", falabella: 107, mercadolibre: 170, ripley: 65 },
  { date: "2024-06-19", falabella: 341, mercadolibre: 290, ripley: 34 },
  { date: "2024-06-20", falabella: 408, mercadolibre: 450, ripley: 56 },
  { date: "2024-06-21", falabella: 169, mercadolibre: 210, ripley: 87 },
  { date: "2024-06-22", falabella: 317, mercadolibre: 270, ripley: 34 },
  { date: "2024-06-23", falabella: 480, mercadolibre: 530, ripley: 22 },
  { date: "2024-06-24", falabella: 132, mercadolibre: 180, ripley: 46 },
  { date: "2024-06-25", falabella: 141, mercadolibre: 190, ripley: 111 },
  { date: "2024-06-26", falabella: 434, mercadolibre: 380, ripley: 122 },
  { date: "2024-06-27", falabella: 448, mercadolibre: 490, ripley: 55 },
  { date: "2024-06-28", falabella: 149, mercadolibre: 200, ripley: 33 },
  { date: "2024-06-29", falabella: 103, mercadolibre: 160, ripley: 123 },
  { date: "2024-06-30", falabella: 446, mercadolibre: 400, ripley: 56 },
];

function ChartAreaInteractive() {
  const [timeRange, setTimeRange] = useState("90d");

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date);
    const referenceDate = new Date("2024-06-30");
    let daysToSubtract = 90;
    if (timeRange === "30d") {
      daysToSubtract = 30;
    } else if (timeRange === "7d") {
      daysToSubtract = 7;
    }
    const startDate = new Date(referenceDate);
    startDate.setDate(startDate.getDate() - daysToSubtract);
    return date >= startDate;
  });

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Visitantes totales</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Total de los últimos 3 meses
          </span>
          <span className="@[540px]/card:hidden">últimos 3 meses</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Últimos 3 meses</ToggleGroupItem>
            <ToggleGroupItem value="30d">Últimos 30 días</ToggleGroupItem>
            <ToggleGroupItem value="7d">Últimos 7 días</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                últimos 3 meses
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                últimos 30 días
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                últimos 7 días
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillRipley" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--primary)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--primary)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMercadolibre" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFD300" stopOpacity={1.0} />
                <stop offset="95%" stopColor="#FFD300" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="fillFalabella" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#AAD500" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#AAD500" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="ripley"
              type="natural"
              fill="url(#fillRipley)"
              stroke="var(--primary)"
              stackId="a"
            />
            <Area
              dataKey="mercadolibre"
              type="natural"
              fill="url(#fillMercadolibre)"
              stroke="#FFD300"
              stackId="a"
            />
            <Area
              dataKey="falabella"
              type="natural"
              fill="url(#fillFalabella)"
              stroke="#AAD500"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default ChartAreaInteractive;
