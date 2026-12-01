import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { dict } from "@/i18n/id";

/**
 * Floating action bar shown on every showcase. Same position, size and
 * behaviour on all demos (consistent FAB). Styled with neutral tokens that
 * read well on light and dark showcase backgrounds alike.
 */
export function ShowcaseToolbar({ slug, concept }: { slug: string; concept: string }) {
  return (
    <div
      role="region"
      aria-label="Navigasi katalog"
      className="fixed inset-x-0 bottom-0 z-[80] flex justify-center px-4 pb-[max(16px,env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-[#121118]/90 p-1.5 text-white shadow-[0_16px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md font-[family-name:var(--font-jakarta)]">
        <Link
          href="/#katalog"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold hover:bg-white/10 focus-visible:outline-white"
        >
          <ArrowLeft aria-hidden className="size-4" />
          {dict.showcase.back}
        </Link>
        <span className="hidden px-2 text-xs text-white/70 sm:inline">
          {dict.showcase.concept}: <strong className="text-white">{concept}</strong>
        </span>
        <Link
          href={`/pesan?desain=${slug}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-[#121118] transition-transform hover:scale-[1.03] active:scale-95 focus-visible:outline-white"
        >
          <ShoppingBag aria-hidden className="size-4" />
          {dict.showcase.order}
        </Link>
      </div>
    </div>
  );
}
