import { Separator } from "@shared/components/ui/separator";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@shared/components/ui/card";
import FilterReports from "@modules/dashboard/reports/components/filter-reports";
import ModalDateSelection from "@modules/dashboard/reports/components/modal-date-selection";
import RangeDateButton from "@modules/dashboard/reports/components/range-date-button";
import DataCard from "@modules/dashboard/reports/components/data-card";
import ButtonOptionsReport from "@modules/dashboard/reports/components/button-options-report";

function ReportsPage() {
  return (
    <>
      <ModalDateSelection />
      <section className="p-5">
        <Card>
          <CardHeader>
            <CardTitle>Reportes</CardTitle>
            <CardDescription>Reportes de Alocación</CardDescription>
            <CardAction>
              <RangeDateButton />
            </CardAction>
          </CardHeader>
          <Separator />
          <CardContent>
            <FilterReports />
          </CardContent>
        </Card>
        <DataCard />
      </section>
    </>
  );
}

export default ReportsPage;
