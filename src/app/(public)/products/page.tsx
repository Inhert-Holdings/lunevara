export const revalidate = 300; // ISR: rebuild every 5 minutes

import Link from "next/link";
import { prisma } from "@/lib/db";
import { ArrowUpRight, Sparkles, Package, FileText, Palette, Zap } from "lucide-react";
import { ScrollReveal } from "@/components/public/scroll-reveal";

const GRADIENTS = ["gradient-bg-1", "gradient-bg-2", "gradient-bg-3", "gradient-bg-4", "gradient-bg-5"];
const ICONS = [Sparkles, Package, FileText, Palette, Zap];

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { status: "published" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      {/* Header */}
      <section className="pt-24 pb-20 relative overflow-hidden">
        {/* Subtle orb */}
        <div className="absolute top-[-100px] right-[-200px] w-[500px] h-[500px] rounded-full bg-radial from-violet-500/10 via-transparent to-transparent blur-[80px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
          <ScrollReveal>
            <span className="mono-accent block mb-6">001 / Collection</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="editorial-display text-[clamp(2.5rem,6vw,5rem)] mb-6">
              All Products
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="editorial-body max-w-lg">
              Premium toolkits crafted for entrepreneurs and creators.
              Instant download, lifetime access.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="arch-rule--violet" />
      </div>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          {products.length === 0 ? (
            <div className="text-center py-32">
              <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-8">
                <Package className="h-8 w-8 text-violet-400" />
              </div>
              <p className="editorial-body">No products available yet.</p>
              <p className="editorial-caption mt-2">Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {products.map((product, i) => {
                const Icon = ICONS[i % ICONS.length];
                const gradient = GRADIENTS[i % GRADIENTS.length];
                return (
                  <ScrollReveal key={product.id} delay={i * 80}>
                    <Link href={`/products/${product.slug}`} className="group block">
                      <div className="product-card">
                        <div className={`aspect-[16/10] relative img-reveal ${gradient}`}>
                          {product.previewImage ? (
                            <img
                              src={product.previewImage}
                              alt={product.title}
                              className="w-full h-full object-cover"
                              width={800}
                              height={500}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <Icon className="h-8 w-8 text-white/60" />
                              </div>
                            </div>
                          )}
                          {/* Price badge */}
                          <div className="absolute top-4 right-4">
                            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/20 backdrop-blur-sm">
                              ${Number(product.price).toFixed(0)}
                            </span>
                          </div>
                        </div>
                        <div className="p-6 md:p-8">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <h3 className="text-base font-light tracking-[-0.01em] text-[var(--lv-text-primary)] group-hover:text-violet-400 transition-colors duration-300">
                              {product.title}
                            </h3>
                            <div className="shrink-0">
                              <div className="w-7 h-7 flex items-center justify-center rounded-lg border border-[var(--lv-border-subtle)] group-hover:border-violet-500/30 group-hover:bg-violet-500/10 transition-all duration-300">
                                <ArrowUpRight className="h-3 w-3 text-[var(--lv-text-muted)] group-hover:text-violet-400 transition-colors duration-300" />
                              </div>
                            </div>
                          </div>
                          <p className="editorial-caption line-clamp-2">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
