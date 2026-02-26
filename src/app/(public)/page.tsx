// Revalidate homepage every 5 minutes — products rarely change
export const revalidate = 300;

import Link from "next/link";
import { prisma } from "@/lib/db";
import { ArrowRight, Zap, Shield, Infinity, Sparkles, Package, FileText } from "lucide-react";
import { ScrollReveal } from "@/components/public/scroll-reveal";

const PRODUCT_GRADIENTS = [
  "gradient-bg-1",
  "gradient-bg-2",
  "gradient-bg-3",
  "gradient-bg-4",
  "gradient-bg-5",
  "gradient-bg-1",
];

const PRODUCT_ICONS = [Sparkles, Package, FileText, Zap, Sparkles, Package];

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { status: "published" },
    take: 8,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[100vh] flex items-end pb-24 md:pb-32 overflow-hidden noise-overlay">
        <div className="absolute inset-0 grid-pattern" />

        {/* Violet gradient orb */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-radial from-violet-500/15 via-indigo-500/5 to-transparent blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8">
          {/* Monospace accent */}
          <div className="anim-fade-up mb-8 md:mb-12">
            <span className="mono-accent">Est. 2024 -- Digital Goods</span>
          </div>

          {/* LCP element — anim-slide-up (transform only, no opacity:0) so browser
              measures this as LCP immediately at first paint */}
          <h1 className="anim-slide-up editorial-display text-[clamp(2.5rem,7vw,5.5rem)] mb-8 md:mb-10">
            Tools crafted
            <br />
            for <span className="shimmer-text">the bold</span>
          </h1>

          {/* Animated gradient line under headline */}
          <div className="anim-fade-up anim-delay-2 arch-rule--violet max-w-2xl mb-8 md:mb-10" />

          {/* Sub copy */}
          <div className="anim-fade-up anim-delay-2 flex flex-col md:flex-row md:items-end md:justify-between gap-8 max-w-4xl">
            <p className="editorial-body text-base md:text-lg max-w-md">
              AI prompts, business templates, and marketing playbooks
              -- crafted to save you hundreds of hours.
            </p>
            <Link
              href="/products"
              className="btn-arch shrink-0"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Trust line */}
          <div className="anim-fade-up anim-delay-4 flex items-center gap-8 mt-16 md:mt-24">
            {["Instant download", "Secure checkout", "Lifetime access"].map(
              (item) => (
                <span key={item} className="mono-accent flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                  <span>{item}</span>
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* ===== WHY ===== */}
      <section className="py-32 md:py-48">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-6">
              <div className="arch-rule flex-1" />
              <span className="mono-accent">Why Lunevara</span>
              <div className="arch-rule flex-1" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="editorial-display text-[clamp(2rem,5vw,4rem)] text-center mb-6">
              Success is built <span className="shimmer-text">differently</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="editorial-body text-center max-w-lg mx-auto mb-24">
              Stop reinventing the wheel. Our proven systems give you a head
              start with professional-grade resources.
            </p>
          </ScrollReveal>

          {/* Numbered sections with icons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
            {[
              {
                num: "01",
                title: "Instant Access",
                desc: "Purchase and download in seconds. No waiting, no approval process, no DRM locks. Your tools, immediately.",
                Icon: Zap,
              },
              {
                num: "02",
                title: "Secure & Private",
                desc: "Every transaction encrypted and processed through Stripe. Your data stays yours -- always.",
                Icon: Shield,
              },
              {
                num: "03",
                title: "Lifetime Ownership",
                desc: "No subscriptions, no recurring charges. Buy once, download forever. All future updates included.",
                Icon: Infinity,
              },
            ].map((item, i) => (
              <ScrollReveal key={item.num} delay={i * 120}>
                <div className={`py-12 ${i === 0 ? "md:col-start-1" : i === 1 ? "md:col-start-2 md:mt-16" : "md:col-start-1"}`}>
                  <div className="border-l-2 border-violet-500/30 pl-6">
                    <div className="flex items-start gap-5 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                        <item.Icon className="h-5 w-5 text-violet-400" />
                      </div>
                      <span className="section-number mt-2.5 shrink-0">{item.num}</span>
                    </div>
                    <h3 className="text-xl font-light tracking-[-0.02em] text-[var(--lv-text-primary)] mb-3">
                      {item.title}
                    </h3>
                    <p className="editorial-body text-sm max-w-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      {products.length > 0 && (
        <section className="py-32 md:py-48">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-16">
                <div>
                  <span className="mono-accent block mb-4">002 / Collection</span>
                  <h2 className="editorial-display text-[clamp(2rem,4vw,3.5rem)]">
                    Selected works
                  </h2>
                </div>
                <Link
                  href="/products"
                  className="hidden md:flex items-center gap-2 nav-link text-sm"
                >
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="arch-rule mb-12" />

            {/* Product grid with gradient backgrounds */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {products.slice(0, 6).map((product, i) => {
                const Icon = PRODUCT_ICONS[i % PRODUCT_ICONS.length];
                const gradient = PRODUCT_GRADIENTS[i % PRODUCT_GRADIENTS.length];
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
                              loading={i < 2 ? "eager" : "lazy"}
                              decoding="async"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                <Icon className="h-8 w-8 text-white/60" />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="p-6 md:p-8">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <h3 className="text-base font-light tracking-[-0.01em] text-[var(--lv-text-primary)] group-hover:text-white transition-colors duration-500">
                              {product.title}
                            </h3>
                            <span className="shrink-0 mt-0.5 text-xs font-medium px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-400 border border-violet-500/20">
                              ${Number(product.price).toFixed(0)}
                            </span>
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

            <div className="text-center mt-16 md:hidden">
              <Link href="/products" className="btn-arch">
                View All Products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ===== TESTIMONIAL ===== */}
      <section className="py-32 md:py-48 relative">
        {/* Subtle violet gradient behind quote */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/[0.03] to-transparent pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 sm:px-8">
          <ScrollReveal>
            <div className="arch-rule--violet mb-16" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-16">
            <ScrollReveal>
              <span className="quote-mark leading-none block">&ldquo;</span>
            </ScrollReveal>

            <div>
              <ScrollReveal delay={150}>
                <blockquote className="editorial-display text-[clamp(1.5rem,3vw,2.5rem)] mb-12">
                  These templates saved me months of work. The quality is
                  extraordinary -- worth every penny.
                </blockquote>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="arch-rule mb-6 max-w-[4rem]" />
                <p className="text-sm font-light text-[var(--lv-text-primary)]">
                  Jordan Mitchell
                </p>
                <p className="mono-accent mt-1">Founder, GrowthLab</p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT YOU GET ===== */}
      <section className="py-32 md:py-48">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
            {/* Left */}
            <div>
              <ScrollReveal>
                <span className="mono-accent block mb-6">003 / Included</span>
                <h2 className="editorial-display text-[clamp(2rem,4vw,3.5rem)] mb-8">
                  Everything you need
                  <br />
                  to <span className="shimmer-text">ship faster</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <p className="editorial-body max-w-md mb-12">
                  Every product comes with professional quality, instant access,
                  and a commercial license. No subscriptions, no upsells.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <Link href="/products" className="btn-arch">
                  Browse Products <ArrowRight className="h-4 w-4" />
                </Link>
              </ScrollReveal>
            </div>

            {/* Right -- numbered items */}
            <div className="space-y-0">
              {[
                { title: "Instant Digital Delivery", desc: "Download immediately after purchase, no waiting" },
                { title: "Commercial License Included", desc: "Use in client projects and your own business" },
                { title: "Lifetime Free Updates", desc: "Every improvement we make, you get for free" },
                { title: "Professional Quality", desc: "Built by experienced entrepreneurs and creators" },
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 80} direction="left">
                  <div className="py-6 border-b border-[var(--rule)] flex items-start gap-6 group">
                    <span className="section-number mt-0.5 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-light text-[var(--lv-text-primary)] mb-1 group-hover:text-violet-400 transition-colors duration-300">
                        {item.title}
                      </p>
                      <p className="editorial-caption text-xs">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-32 md:py-48 relative overflow-hidden">
        {/* Gradient orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-radial from-violet-500/10 via-indigo-500/5 to-transparent blur-[100px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
          <ScrollReveal>
            <div className="arch-rule--violet mb-16" />
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="editorial-display text-[clamp(2.5rem,7vw,6rem)] text-center mb-8">
              Ready to build
              <br />
              something <span className="shimmer-text">extraordinary</span>?
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="editorial-body text-center max-w-md mx-auto mb-16">
              Join creators who ship faster with our premium toolkits.
              One purchase. Lifetime access.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <Link href="/products" className="btn-arch text-base px-12 py-5">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
