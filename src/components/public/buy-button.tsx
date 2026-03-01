"use client";

import { useState } from "react";
import { Lock, Loader2 } from "lucide-react";

// Plain input styles — avoids pulling @base-ui/react into the public bundle
const inputClass =
  "w-full h-12 px-4 rounded-lg bg-transparent border border-[rgba(255,255,255,0.06)] text-[#f0f0f0] placeholder:text-[#6b7280] text-sm font-light focus:outline-none focus:border-violet-500/40 transition-colors duration-200";

interface BuyButtonProps {
  productId: string;
  price: number;
}

export function BuyButton({ productId, price }: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  async function handleBuy() {
    if (!email) return;
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, email, name }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-[var(--lv-border-subtle)] bg-[var(--lv-surface)] p-8 md:p-10 space-y-6">
      <div className="space-y-2">
        <label htmlFor="buy-name" className="mono-accent block">
          Name <span className="text-[var(--lv-text-muted)]">(optional)</span>
        </label>
        <input
          id="buy-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className={inputClass}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="buy-email" className="mono-accent block">
          Email <span className="text-violet-400">*</span>
        </label>
        <input
          id="buy-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className={inputClass}
        />
      </div>
      <button
        onClick={handleBuy}
        disabled={loading || !email}
        className="w-full h-14 btn-primary text-sm flex items-center justify-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed mt-2"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Processing
          </>
        ) : (
          <>
            Purchase -- ${price.toFixed(2)}
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-2 mono-accent">
        <Lock className="h-3 w-3 text-violet-400" />
        Secure checkout via Stripe
      </p>
    </div>
  );
}
