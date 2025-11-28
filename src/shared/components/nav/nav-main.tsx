"use client";
import { useState } from "react";
import {
  IconDashboard,
  IconChartHistogram,
  IconClipboardData,
  IconUserSquareRounded,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@shared/components/ui/sidebar";

function NavMain() {
  const router = useRouter();
  const [path, setPath] = useState("dashboard");

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={"Dashboard"}
              isActive={path === "dashboard"}
              className="mb-2 active:bg-primary/90 active:text-primary-foreground"
              onClick={() => {
                setPath("dashboard");
                router.push("/dashboard");
              }}
            >
              <IconDashboard />
              <span>Dashboard</span>
            </SidebarMenuButton>

            <SidebarMenuButton
              tooltip={"Locación comercial"}
              isActive={path === "commercial-allocation"}
              className="mb-2 active:bg-primary/90 active:text-primary-foreground"
              onClick={() => {
                setPath("commercial-allocation");
                router.push("/dashboard/commercial-allocation");
              }}
            >
              <IconChartHistogram />
              <span>Locación comercial</span>
            </SidebarMenuButton>
            <SidebarMenuButton
              tooltip={"Reportes"}
              isActive={path === "reports"}
              className="mb-2 active:bg-primary/90 active:text-primary-foreground"
              onClick={() => {
                setPath("reports");
                router.push("/dashboard/reports");
              }}
            >
              <IconClipboardData />
              <span>Reportes</span>
            </SidebarMenuButton>
            <SidebarMenuButton
              tooltip={"Usuarios"}
              isActive={path === "user"}
              className="mb-2 active:bg-primary/90 active:text-primary-foreground"
              onClick={() => {
                setPath("users");
                router.push("/dashboard/user");
              }}
            >
              <IconUserSquareRounded />
              <span>Usuarios</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default NavMain;
