import Image from "next/image";

import NavMain from "@shared/components/nav/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@shared/components/ui/sidebar";

import LogoGoliathMini from "@shared/assets/imgs/logo-goliath-mini.png";
import { Button } from "@shared/components/ui/button";

import type { SidebarProdType } from "./types/type";
import { IconLogout } from "@tabler/icons-react";
import { logoutSession } from "@core/helpers/logout";
import { redirect } from "next/navigation";
import ButtonLogout from "./components/button-logout";

function SidebarMenuDashboard(props: SidebarProdType) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="flex place-content-center ">
            <a
              href="#"
              className="bg-[#e5e5e5] flex flex-row gap-2 rounded-lg py-2 px-4 w-full justify-center items-center"
            >
              <Image
                src={LogoGoliathMini}
                alt="Goliath Logo mini"
                width={32}
                height={32}
              />
              <span className="text-base text-[#e5e5e5] dark:text-[#171717] font-semibold">
                Goliath
              </span>
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
        {/*<NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <ButtonLogout />
      </SidebarFooter>
    </Sidebar>
  );
}

export default SidebarMenuDashboard;
