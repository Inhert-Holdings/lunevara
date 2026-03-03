import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { DownloadButton } from "@/components/public/download-button";
import { AlertTriangle, Clock, Package } from "lucide-react";

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const download = await prisma.download.findUnique({
    where: { token },
    include: {
      order: {
        include: { product: true },
      },
    },
  });

  if (!download) notFound();

  const isExpired = new Date() > download.expiresAt;
  const maxDownloads = 5;
  const isMaxed = download.downloadCount >= maxDownloads;

  return (
    <div className="min-h-[70vh] flex items-center justify-center relative overflow-hidden">
      {/* Background orb */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-radial from-violet-500/10 via-indigo-500/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-lg mx-auto px-4 text-center">
        {/* Product icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-violet-500/10 border border-violet-500/20 mb-8">
          <Package className="h-10 w-10 text-violet-400" />
        </div>

        <h1 className="editorial-display text-[clamp(1.75rem,4vw,2.5rem)] mb-3">
          Download Your Product
        </h1>
        <p className="editorial-body text-sm mb-10">
          {download.order.product.title}
        </p>

        {isExpired ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-8 space-y-3">
            <AlertTriangle className="h-8 w-8 text-red-400 mx-auto" />
            <p className="text-sm font-medium text-red-400">
              This download link has expired.
            </p>
            <p className="editorial-caption text-xs">
              Please contact support for a new download link.
            </p>
          </div>
        ) : isMaxed ? (
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-8 space-y-3">
            <AlertTriangle className="h-8 w-8 text-amber-400 mx-auto" />
            <p className="text-sm font-medium text-amber-400">
              Maximum download limit reached ({maxDownloads} downloads).
            </p>
            <p className="editorial-caption text-xs">
              Please contact support if you need to download again.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <DownloadButton
              token={token}
              filePath={download.order.product.filePath}
              productTitle={download.order.product.title}
            />
            <div className="flex items-center justify-center gap-2 editorial-caption text-xs">
              <Clock className="h-3 w-3" />
              <span>
                {maxDownloads - download.downloadCount} downloads remaining
                &middot; Expires{" "}
                {download.expiresAt.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
