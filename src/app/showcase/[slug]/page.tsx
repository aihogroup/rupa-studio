import type { Metadata } from "next";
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

export default async function ShowcasePage({ params }: PageProps<"/showcase/[slug]">) {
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
