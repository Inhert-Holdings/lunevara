export const revalidate = 600; // ISR: rebuild every 10 minutes

import Link from "next/link";
import { prisma } from "@/lib/db";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/public/scroll-reveal";

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div>
      {/* Header */}
      <section className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <ScrollReveal>
            <span className="mono-accent block mb-6">Journal</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="editorial-display text-[clamp(2.5rem,6vw,5rem)] mb-6">
              Insights &<br />Guides
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="editorial-body max-w-lg">
              Actionable strategies to grow your business, boost productivity,
              and ship faster.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <div className="arch-rule" />
      </div>

      {/* Posts */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-32">
              <p className="editorial-body">No posts yet.</p>
              <p className="editorial-caption mt-2">Check back soon.</p>
            </div>
          ) : (
            <div>
              {posts.map((post, i) => (
                <ScrollReveal key={post.id} delay={i * 80}>
                  <Link href={`/blog/${post.slug}`}>
                    <article className="group py-10 border-b border-[var(--rule)] last:border-0">
                      <div className="flex items-start justify-between gap-8">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-4 mb-4">
                            <span className="section-number">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {post.publishedAt && (
                              <span className="mono-accent">
                                {post.publishedAt.toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </span>
                            )}
                          </div>
                          <h2 className="text-xl md:text-2xl font-light tracking-[-0.02em] text-[var(--lv-text-primary)] group-hover:text-violet-400 transition-colors duration-300 mb-3">
                            {post.title}
                          </h2>
                          {post.excerpt && (
                            <p className="editorial-caption line-clamp-2 max-w-lg">
                              {post.excerpt}
                            </p>
                          )}
                        </div>
                        <div className="shrink-0 mt-8">
                          <div className="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--lv-border-subtle)] group-hover:border-violet-500/30 group-hover:bg-violet-500/10 transition-all duration-300">
                            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--lv-text-muted)] group-hover:text-violet-400 transition-colors duration-300" />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
