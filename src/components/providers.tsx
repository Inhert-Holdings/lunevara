"use client";

import { ThemeProvider } from "next-themes";

/**
 * Global providers — theme only.
 * TooltipProvider (@base-ui/react, 11 MB) moved to admin layout — public pages
 * never use tooltips and we don't want it in the public JS bundle.
 * SessionProvider removed — admin uses getServerSession() server-side only.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
      {children}
    </ThemeProvider>
  );
}
