"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Rocket, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050507] relative overflow-hidden">
      <div className="hero-orb top-[-200px] left-1/2 -translate-x-1/2" />
      <div className="absolute inset-0 grid-pattern" />

      <div className="relative w-full max-w-sm px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 mb-5 glow-violet">
            <Rocket className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white">Welcome back</h1>
          <p className="text-sm text-zinc-600 mt-1">Sign in to admin panel</p>
        </div>

        <div className="card-dark !rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-xs text-center">
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-medium text-zinc-400">Email</label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="admin@example.com"
                className="h-10 bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-700 text-sm focus:border-violet-500/50 focus:ring-violet-500/20"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-medium text-zinc-400">Password</label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="h-10 bg-white/[0.03] border-white/[0.06] text-white placeholder:text-zinc-700 text-sm focus:border-violet-500/50 focus:ring-violet-500/20"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 btn-primary text-sm flex items-center justify-center gap-2 disabled:opacity-40"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[10px] text-zinc-700 mt-8">Lunevara Admin</p>
      </div>
    </div>
  );
}
