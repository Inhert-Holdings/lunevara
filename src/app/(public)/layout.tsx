// No force-dynamic — allow ISR/CDN edge caching for public pages.
// The site name is cached for 1 hour via Next.js cache tags.
// Pages that need live data (products, blog) set their own revalidate.
import { Suspense } from "react";
import { unstable_cache } from "next/cache";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { AnalyticsTracker } from "@/components/public/analytics-tracker";
import { ThemeToggle } from "@/components/public/theme-toggle";
import { FeedbackWidgetLoader } from "@/components/public/feedback-widget-loader";
import { ArrowRight } from "lucide-react";

// Cache site name at edge for 1 hour — it almost never changes
const getSiteName = unstable_cache(
  async () => {
    const setting = await prisma.setting.findUnique({
      where: { key: "site_name" },
    });
    return setting?.value || "Lunevara";
  },
  ["site-name"],
  { revalidate: 3600, tags: ["settings"] }
);

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteName = await getSiteName();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navigation -- glassmorphic */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="nav-minimal">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="text-xl font-extralight tracking-[-0.03em] text-violet-400">
                L
              </span>
              <span className="text-[0.8125rem] font-light tracking-[-0.01em] text-[var(--lv-text-secondary)] group-hover:text-[var(--lv-text-primary)] transition-colors duration-300">
                {siteName}
              </span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/products" className="nav-link text-[0.8125rem]">
                Products
              </Link>
              <Link href="/blog" className="nav-link text-[0.8125rem]">
                Journal
              </Link>
              <Link
                href="/products"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow duration-300"
              >
                Get Started
                <ArrowRight className="h-3 w-3" />
              </Link>
              <ThemeToggle />
            </nav>
          </div>
          {/* Violet gradient bottom line */}
          <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        </div>
      </header>

      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
      <main className="flex-1 pt-16">{children}</main>
      <FeedbackWidgetLoader />

      {/* Footer */}
      <footer className="mt-32">
        {/* Violet gradient top line */}
        <div className="h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24">
            {/* Brand mark */}
            <div className="md:col-span-4">
              <span className="text-[4rem] leading-none block mb-6 font-extralight text-violet-500/20">
                L
              </span>
              <p className="editorial-body text-sm max-w-xs">
                Premium AI tools, business templates, and marketing playbooks.
                Buy once, own forever.
              </p>
            </div>

            {/* Navigation columns */}
            <div className="md:col-span-2 md:col-start-7">
              <span className="mono-accent block mb-6">Products</span>
              <ul className="space-y-4">
                {["AI Prompts", "Templates", "Playbooks"].map((item) => (
                  <li key={item}>
                    <Link
                      href="/products"
                      className="text-sm font-light text-[var(--lv-text-secondary)] hover:text-violet-400 transition-colors duration-300"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <span className="mono-accent block mb-6">Resources</span>
              <ul className="space-y-4">
                {[
                  { label: "Journal", href: "/blog" },
                  { label: "Contact", href: "mailto:support@lunevara.com" },
                  { label: "Support", href: "mailto:support@lunevara.com" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm font-light text-[var(--lv-text-secondary)] hover:text-violet-400 transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <span className="mono-accent block mb-6">Legal</span>
              <ul className="space-y-4">
                {[
                  { label: "Privacy", href: "/privacy" },
                  { label: "Terms", href: "/terms" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm font-light text-[var(--lv-text-secondary)] hover:text-violet-400 transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="arch-rule mb-8" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="mono-accent">
              &copy; {new Date().getFullYear()} {siteName}
            </p>
            <p className="mono-accent">All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
