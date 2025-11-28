"use client";

import { useReportsStore } from "@core/store/reports-store";
import { Button } from "@shared/components/ui/button";
import { ButtonGroup } from "@shared/components/ui/button-group";
import { IconChartBar, IconList, IconListDetails } from "@tabler/icons-react";

function ButtonOptionsReport() {
  const typeDataReport = useReportsStore((state) => state.typeDataReport);
  const updateTypeDataReport = useReportsStore(
    (state) => state.updateTypeDataReport
  );

  const handleSelectReportType = (type: typeof typeDataReport) => {
    updateTypeDataReport(type);
  };
  return (
    <ButtonGroup>
      <Button
        variant={typeDataReport === "listGroup" ? "default" : "outline"}
        onClick={() => handleSelectReportType("listGroup")}
      >
        <IconListDetails />
      </Button>
      <Button
        variant={typeDataReport === "chart" ? "default" : "outline"}
        onClick={() => handleSelectReportType("chart")}
      >
        <IconChartBar />
      </Button>
      <Button
        variant={typeDataReport === "list" ? "default" : "outline"}
        onClick={() => handleSelectReportType("list")}
      >
        <IconList />
      </Button>
    </ButtonGroup>
  );
}

export default ButtonOptionsReport;
