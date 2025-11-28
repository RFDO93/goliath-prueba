"use client";

import { Card, CardContent, CardHeader } from "@shared/components/ui/card";
import { Separator } from "@shared/components/ui/separator";

import { useReportsStore } from "@core/store/reports-store";

import FilterDataOptions from "@modules/dashboard/reports/components/filter-data-options";
import ButtonOptionsReport from "@modules/dashboard/reports/components/button-options-report";
import DataListGroup from "@modules/dashboard/reports/components/data-list-group";
import DataChart from "@modules/dashboard/reports/components/data-chart";
import DataList from "@modules/dashboard/reports/components/data-list";

function DataCard() {
  const typeDataReport = useReportsStore((state) => state.typeDataReport);

  return (
    <Card className="mt-6">
      <CardHeader>
        <div className="flex flex-row justify-between flex-1">
          <FilterDataOptions />
          <ButtonOptionsReport />
        </div>
      </CardHeader>
      <Separator />
      <CardContent>
        {typeDataReport === "listGroup" && <DataListGroup />}
        {typeDataReport === "chart" && <DataChart />}
        {typeDataReport === "list" && <DataList />}
      </CardContent>
    </Card>
  );
}

export default DataCard;
