import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/public/scroll-reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug, status: "published" },
  });
  if (!post) return {};
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || "",
    keywords: post.keywords || undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug, status: "published" },
  });

  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 sm:px-8 py-16 md:py-24">
      {/* Back */}
      <ScrollReveal>
        <Link
          href="/blog"
          className="inline-flex items-center gap-3 mono-accent hover:text-violet-400 transition-colors duration-300 mb-16"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Journal
        </Link>
      </ScrollReveal>

      {/* Header */}
      <header className="mb-20">
        <ScrollReveal delay={100}>
          {post.publishedAt && (
            <span className="mono-accent block mb-6">
              {post.publishedAt.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          )}
          <h1 className="editorial-display text-[clamp(2rem,5vw,3.5rem)]">
            {post.title}
          </h1>
        </ScrollReveal>
      </header>

      <div className="arch-rule mb-16" />

      {/* Content */}
      <ScrollReveal delay={200}>
        <div
          className="prose-editorial"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </ScrollReveal>

      {/* Footer CTA */}
      <div className="arch-rule mt-20 mb-16" />

      <ScrollReveal delay={100}>
        <div className="text-center py-12">
          <p className="editorial-body mb-8">
            Ready to take action? Browse our premium toolkits.
          </p>
          <Link href="/products" className="btn-arch">
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>

      <div className="arch-rule mt-12 mb-8" />

      <div className="flex items-center justify-between">
        <Link
          href="/blog"
          className="mono-accent hover:text-violet-400 transition-colors duration-300 flex items-center gap-2"
        >
          <ArrowLeft className="h-3 w-3" /> All posts
        </Link>
        <Link
          href="/products"
          className="mono-accent hover:text-violet-400 transition-colors duration-300"
        >
          Products
        </Link>
      </div>
    </article>
  );
}
