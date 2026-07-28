import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { CtaFinal } from "@/components/home/cta-final";
import { buildMetadata } from "@/lib/seo";
import { getAllPosts, getAllCategories } from "@/lib/blog";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description:
    "Analyses, méthodologies et retours d'expérience sur la data science, l'intelligence artificielle, le business intelligence et les statistiques, par NK STAT CONSULTING.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <>
      <PageHero
        eyebrow="Notre blog"
        title="Analyses et perspectives sur la donnée"
        description="Méthodologies, retours d'expérience et actualités data science, IA et business intelligence par nos experts."
        breadcrumbLabel="Blog"
      />

      <section className="section bg-background">
        <div className="section-inner">
          <BlogExplorer posts={posts} categories={categories} />
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
