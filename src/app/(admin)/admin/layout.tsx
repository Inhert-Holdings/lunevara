export const dynamic = "force-dynamic";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    // Render children without sidebar (for login page)
    // The proxy handles redirecting non-login admin pages
    return <>{children}</>;
  }

  return (
    <TooltipProvider>
      <div className="flex min-h-screen">
        <AdminSidebar />
        <main className="flex-1 bg-[#050507] p-8 overflow-auto">{children}</main>
      </div>
    </TooltipProvider>
  );
}
