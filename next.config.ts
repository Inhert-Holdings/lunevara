import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep heavy server-only packages out of the client bundle
  serverExternalPackages: [
    "bcryptjs",
    "nodemailer",
    "puppeteer",
    "pdfkit",
    "ssh2",
    "sharp",
    "mariadb",
    "pg",
    "better-sqlite3",
  ],
  experimental: {
    // Tree-shake component libraries — only bundle what's actually imported
    optimizePackageImports: ["lucide-react", "recharts", "@base-ui/react"],
  },
  turbopack: {
    // Fix workspace root detection when multiple lockfiles exist
    root: __dirname,
  },
  async headers() {
    const securityHeaders = [
      // ── Clickjacking protection ───────────────────────────────────────────
      {
        key: "X-Frame-Options",
        value: "DENY",
      },
      // ── MIME sniffing protection ──────────────────────────────────────────
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      // ── Referrer policy ──────────────────────────────────────────────────
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      // ── HSTS — max-age 1 year + includeSubDomains + preload ──────────────
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains; preload",
      },
      // ── Cross-Origin-Opener-Policy — isolates window from popups ─────────
      {
        key: "Cross-Origin-Opener-Policy",
        value: "same-origin-allow-popups", // allow-popups needed for Stripe checkout
      },
      // ── Permissions policy — disable sensors/camera/mic ──────────────────
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), payment=(self https://js.stripe.com)",
      },
      // ── Content Security Policy ───────────────────────────────────────────
      // Next.js requires unsafe-inline for hydration scripts.
      // Stripe requires js.stripe.com + checkout.stripe.com.
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          // Next.js inline hydration scripts + Stripe JS
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com",
          // Inline styles (Tailwind + shadcn)
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          // Images: self + data URIs + Vercel image CDN + any HTTPS
          "img-src 'self' data: blob: https:",
          // Fonts: Google Fonts CDN
          "font-src 'self' https://fonts.gstatic.com",
          // API calls: self + Stripe API + Vercel analytics
          "connect-src 'self' https://api.stripe.com https://checkout.stripe.com",
          // Stripe iframes for 3D Secure
          "frame-src https://js.stripe.com https://hooks.stripe.com https://checkout.stripe.com",
          // Block <object> and <embed> entirely
          "object-src 'none'",
          // Restrict base tag hijacking
          "base-uri 'self'",
          // Restrict where forms can POST
          "form-action 'self' https://checkout.stripe.com",
          // Block mixed content
          "upgrade-insecure-requests",
        ].join("; "),
      },
    ];

    return [
      {
        // Apply to all routes
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: "/api/files/:path*",
      },
    ];
  },
};

export default nextConfig;
