import PreloadDataProviders from "@core/contexts/preload-data-providers";
import HeaderSiteDashboard from "@shared/components/layout/header-site-dashboard";
import SidebarMenuDashboard from "@shared/components/layout/sidebar-menu-dashboard";
import { SidebarInset, SidebarProvider } from "@shared/components/ui/sidebar";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <PreloadDataProviders>
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <SidebarMenuDashboard variant="inset" />
        <SidebarInset>
          <HeaderSiteDashboard />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              {children}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </PreloadDataProviders>
  );
}

export default DashboardLayout;
