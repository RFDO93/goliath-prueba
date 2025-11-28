import { Badge } from "@shared/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader className="relative">
          <CardDescription>Falabella</CardDescription>
          <CardTitle className="text-xl font-semibold tabular-nums">
            $10.000.00
          </CardTitle>
          <Badge variant="outline" className=" absolute top-0 right-2">
            <IconTrendingUp />
            +12.5%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Tendencias al alza este mes <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Visitantes del último mes</div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader className="relative">
          <CardDescription>Mercado Libre</CardDescription>
          <CardTitle className="text-xl font-semibold tabular-nums">
            $12.000.00
          </CardTitle>
          <Badge variant="outline" className=" absolute top-0 right-2">
            <IconTrendingDown />
            -20%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Tendencias a la baja este mes{" "}
            <IconTrendingDown className="size-4" />
          </div>
          <div className="text-muted-foreground">Visitantes del último mes</div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader className="relative">
          <CardDescription>Hites</CardDescription>
          <CardTitle className="text-xl font-semibold tabular-nums">
            $8.000.00
          </CardTitle>
          <Badge variant="outline" className=" absolute top-0 right-2">
            <IconTrendingUp />
            +15%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Tendencias a la alta este mes <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Visitantes del último mes</div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader className="relative">
          <CardDescription>Ripley</CardDescription>
          <CardTitle className="text-xl font-semibold tabular-nums">
            $9.500.00
          </CardTitle>
          <Badge variant="outline" className=" absolute top-0 right-2">
            <IconTrendingDown />
            +15%
          </Badge>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Tendencias a la baja este mes{" "}
            <IconTrendingDown className="size-4" />
          </div>
          <div className="text-muted-foreground">Visitantes del último mes</div>
        </CardFooter>
      </Card>
    </div>
  );
}

export default SectionCards;
