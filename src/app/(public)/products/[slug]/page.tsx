export const revalidate = 300; // ISR: rebuild every 5 minutes

import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/public/buy-button";
import { ScrollReveal } from "@/components/public/scroll-reveal";
import { Check, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug, status: "published" },
  });
  if (!product) return {};
  return {
    title: `${product.title} -- Lunevara`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug, status: "published" },
  });

  if (!product) notFound();

  const features = [
    "Instant digital download",
    "Professional quality content",
    "Lifetime access to updates",
    "Commercial use license",
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left -- Image area with gradient */}
        <ScrollReveal direction="left">
          <div className="space-y-0">
            <div className="aspect-square relative rounded-2xl overflow-hidden border border-violet-500/20 gradient-bg-1 img-reveal">
              {product.previewImage ? (
                <img
                  src={product.previewImage}
                  alt={product.title}
                  className="w-full h-full object-cover"
                  width={800}
                  height={800}
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                    <Sparkles className="h-12 w-12 text-white/50" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Right -- Product Details */}
        <div className="space-y-10">
          <ScrollReveal delay={100}>
            <div>
              <span className="mono-accent block mb-6">Digital Product</span>
              <h1 className="editorial-display text-[clamp(1.75rem,3vw,2.75rem)] mb-10">
                {product.title}
              </h1>

              <span className="text-[clamp(2rem,4vw,3rem)] font-light tracking-[-0.04em] text-white block">
                ${Number(product.price).toFixed(2)}
              </span>
            </div>
          </ScrollReveal>

          <div className="arch-rule--violet" />

          <ScrollReveal delay={200}>
            <div className="editorial-body text-sm space-y-4">
              {product.description.split("\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </ScrollReveal>

          <div className="arch-rule" />

          {/* What's included -- violet checkmarks */}
          <ScrollReveal delay={300}>
            <div className="space-y-0">
              <span className="mono-accent block mb-6">Included</span>
              {features.map((item) => (
                <div
                  key={item}
                  className="py-4 border-b border-[var(--rule)] flex items-center gap-4"
                >
                  <div className="w-5 h-5 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3 text-violet-400" />
                  </div>
                  <span className="text-sm font-light text-[var(--lv-text-primary)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Buy */}
          <ScrollReveal delay={400}>
            <BuyButton productId={product.id} price={Number(product.price)} />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
