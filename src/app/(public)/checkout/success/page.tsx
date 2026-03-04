import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center relative overflow-hidden">
      {/* Background gradient orb */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-radial from-violet-500/10 via-indigo-500/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-lg mx-auto px-6 text-center">
        {/* Violet checkmark icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-violet-500/10 border border-violet-500/20 mb-8">
          <CheckCircle className="h-10 w-10 text-violet-400" />
        </div>

        {/* Monospace accent */}
        <span className="mono-accent block mb-8">Order Confirmed</span>

        <h1 className="editorial-display text-[clamp(2.5rem,5vw,4rem)] mb-6">
          Thank you
        </h1>

        <div className="arch-rule--violet max-w-[6rem] mx-auto mb-8" />

        <p className="editorial-body mb-3">
          Your purchase was successful.
        </p>
        <p className="editorial-caption mb-16">
          Check your email for the download link. If you don&apos;t see it,
          check your spam folder.
        </p>

        {/* Info row */}
        <div className="grid grid-cols-2 gap-4 mb-16">
          <div className="rounded-xl bg-[var(--lv-surface)] border border-[var(--lv-border-subtle)] p-8 text-center">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-violet-400 text-xs font-bold">01</span>
            </div>
            <p className="text-sm font-light text-[var(--lv-text-primary)] mb-1">
              Instant Download
            </p>
            <p className="editorial-caption text-xs">Via email link</p>
          </div>
          <div className="rounded-xl bg-[var(--lv-surface)] border border-[var(--lv-border-subtle)] p-8 text-center">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-violet-400 text-xs font-bold">02</span>
            </div>
            <p className="text-sm font-light text-[var(--lv-text-primary)] mb-1">
              Lifetime Access
            </p>
            <p className="editorial-caption text-xs">Free updates included</p>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex items-center justify-center gap-6">
          <Link href="/products" className="btn-arch">
            Browse More
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="nav-link text-[0.8125rem]"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
