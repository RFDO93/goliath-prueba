"use client";

import { useReportsStore } from "@core/store/reports-store";
import { Button } from "@shared/components/ui/button";
import { IconCalendarMonth } from "@tabler/icons-react";

function RangeDateButton() {
  const dateRange = useReportsStore((state) => state.dateRange);
  const clearDateRange = useReportsStore((state) => state.clearDateRange);

  const handleOpenModal = () => {
    clearDateRange();
  };

  if (!dateRange.startDate || !dateRange.endDate) {
    return null;
  }

  return (
    <Button onClick={handleOpenModal}>
      <IconCalendarMonth />
      {dateRange.startDate} - {dateRange.endDate}
    </Button>
  );
}

export default RangeDateButton;
