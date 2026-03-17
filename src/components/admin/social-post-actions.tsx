"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Copy, Trash2, Check } from "lucide-react";
import { useState } from "react";

export function SocialPostActions({
  postId,
  content,
}: {
  postId: string;
  content: string;
}) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleDelete() {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/social/${postId}`, { method: "DELETE" });
    router.refresh();
  }

  async function handleMarkPosted() {
    await fetch(`/api/social/${postId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "posted", postedAt: new Date() }),
    });
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={handleCopy}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </Button>
      <Button variant="outline" size="sm" onClick={handleMarkPosted}>
        Mark Posted
      </Button>
      <Button variant="outline" size="sm" onClick={handleDelete}>
        <Trash2 className="h-4 w-4 text-red-500" />
      </Button>
    </div>
  );
}
