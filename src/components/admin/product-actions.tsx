"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

export function ProductActions({ productId }: { productId: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this product?")) return;

    await fetch(`/api/products/${productId}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2 justify-end">
      <Link href={`/admin/products/${productId}/edit`}>
        <Button variant="outline" size="sm">
          <Pencil className="h-4 w-4" />
        </Button>
      </Link>
      <Button variant="outline" size="sm" onClick={handleDelete}>
        <Trash2 className="h-4 w-4 text-red-500" />
      </Button>
    </div>
  );
}
