import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import { Separator } from "@shared/components/ui/separator";

import ListCommercialAllocation from "@modules/dashboard/commercial-allocation/components/list-commercial-allocation";
import ButtonAddCommercialAllocation from "@modules/dashboard/commercial-allocation/components/button-add-commercial-allocation";

function CommercialAllocationPage() {
  return (
    <section className="p-5">
      <Card>
        <CardHeader>
          <CardTitle>Alocación comercial</CardTitle>
          <CardDescription>Carga archivo alocación comercial.</CardDescription>
          <CardAction>
            <ButtonAddCommercialAllocation />
          </CardAction>
        </CardHeader>
        <Separator />
        <CardContent>
          <ListCommercialAllocation />
        </CardContent>
      </Card>
    </section>
  );
}

export default CommercialAllocationPage;
