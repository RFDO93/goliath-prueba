import type { Metadata } from "next";

import "./globals.css";
import { AppProviders } from "@core/contexts/app-providers";

export const metadata: Metadata = {
  title: "Goliath",
  description: "Sistema de gestión empresarial Goliath",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
