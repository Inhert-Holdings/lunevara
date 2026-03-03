"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";

interface DownloadButtonProps {
  token: string;
  filePath: string | null;
  productTitle: string;
}

export function DownloadButton({
  token,
  filePath,
  productTitle,
}: DownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    if (!filePath) return;
    setDownloading(true);

    // Record download
    await fetch(`/api/download/${token}`, { method: "POST" });

    // Trigger file download
    const link = document.createElement("a");
    link.href = filePath;
    link.download = productTitle.replace(/[^a-zA-Z0-9]/g, "_");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloading(false);
  }

  if (!filePath) {
    return (
      <div className="card-dark !border-amber-500/20 p-6">
        <p className="text-sm text-amber-400 font-medium">
          Product file is not available yet. Please contact support.
        </p>
      </div>
    );
  }

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className="btn-primary w-full max-w-xs mx-auto h-14 text-base flex items-center justify-center gap-3 font-bold disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {downloading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          Starting download...
        </>
      ) : (
        <>
          <Download className="h-5 w-5" />
          Download Now
        </>
      )}
    </button>
  );
}
