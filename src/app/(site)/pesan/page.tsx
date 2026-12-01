import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import { dict } from "@/i18n/id";
import { getProjects } from "@/features/catalog/repository";
import { InquiryForm } from "@/features/inquiry/components/inquiry-form";

export const metadata: Metadata = {
  title: dict.inquiry.title,
  description: dict.inquiry.lead,
  alternates: { canonical: "/pesan" },
};

export default async function OrderPage() {
  const projects = await getProjects();
  const designs = projects.map((p) => ({ slug: p.slug, label: `${p.concept} — ${p.brand} (${p.sectorLabel})` }));

  return (
    <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_1.6fr]">
      <div className="flex flex-col gap-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-fluid-sm text-muted">
            <li>
              <Link href="/" className="inline-flex min-h-10 items-center hover:text-fg hover:underline">
                {dict.nav.catalog}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-4" />
            </li>
            <li aria-current="page" className="font-semibold text-fg">
              {dict.nav.order}
            </li>
          </ol>
        </nav>
        <h1 className="font-display text-fluid-3xl font-semibold leading-tight tracking-tight">{dict.inquiry.title}</h1>
        <p className="text-fluid-lg text-muted">{dict.inquiry.lead}</p>
        <ol className="mt-4 flex flex-col gap-3 text-fluid-sm">
          {dict.process.steps.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-semibold text-on-primary">
                {i + 1}
              </span>
              <span>
                <strong className="block">{s.title}</strong>
                <span className="text-muted">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Suspense fallback={<FormSkeleton />}>
        <InquiryForm designs={designs} />
      </Suspense>
    </div>
  );
}

function FormSkeleton() {
  return (
    <div role="status" aria-label="Memuat formulir" className="flex flex-col gap-6 rounded-[var(--radius-lg)] border border-line bg-surface p-8">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <div className="shimmer h-4 w-32 rounded" />
          <div className="shimmer h-12 rounded-[var(--radius-md)]" />
        </div>
      ))}
    </div>
  );
}
