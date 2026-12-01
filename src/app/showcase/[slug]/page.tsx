import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProject } from "@/features/catalog/repository";
import { hasShowcase, showcaseLoaders, showcaseSlugs } from "@/features/showcases/registry";
import { ShowcaseToolbar } from "@/features/showcases/shared/showcase-toolbar";

export function generateStaticParams() {
  return showcaseSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/showcase/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: `${project.brand} — Demo ${project.concept}`,
    description: project.summary,
    alternates: { canonical: `/showcase/${slug}` },
    openGraph: { images: [{ url: project.cover, alt: project.coverAlt }] },
  };
}

type Params = PageProps<"/showcase/[slug]">["params"];

/**
 * The URL param is read inside a Suspense boundary so client navigations
 * between showcases can show an instant shell (Cache Components guidance).
 * Known slugs are prerendered via generateStaticParams, so the fallback is
 * only visible during a navigation that has not been prefetched.
 */
export default function ShowcasePage({ params }: PageProps<"/showcase/[slug]">) {
  return (
    <Suspense fallback={<ShowcaseFallback />}>
      <ShowcaseContent params={params} />
    </Suspense>
  );
}

function ShowcaseFallback() {
  return (
    <div aria-busy="true" aria-label="Memuat demo" className="grid min-h-dvh place-items-center bg-surface">
      <div className="shimmer h-48 w-[min(90vw,640px)] rounded-[var(--radius-lg)]" />
    </div>
  );
}

async function ShowcaseContent({ params }: { params: Params }) {
  const { slug } = await params;
  if (!hasShowcase(slug)) notFound();

  const [{ default: Showcase }, project] = await Promise.all([showcaseLoaders[slug](), getProject(slug)]);

  return (
    <>
      <Showcase />
      <ShowcaseToolbar slug={slug} concept={project?.concept ?? ""} />
    </>
  );
}
