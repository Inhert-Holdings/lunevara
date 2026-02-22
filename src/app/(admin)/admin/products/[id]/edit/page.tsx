import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Product</h1>
      <ProductForm
        product={{
          id: product.id,
          title: product.title,
          description: product.description,
          price: product.price.toString(),
          status: product.status,
          featured: product.featured,
          filePath: product.filePath,
          previewImage: product.previewImage,
        }}
      />
    </div>
  );
}
