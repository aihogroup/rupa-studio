"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/button";

/**
 * Drawer navigation for small screens, built on native <dialog>
 * (focus trap, Esc to close and inert background for free).
 */
export function MobileNav({
  links,
  orderLabel,
}: {
  links: { href: string; label: string }[];
  orderLabel: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  // Close the drawer when the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label="Buka menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="grid size-12 place-items-center rounded-full hover:bg-surface-muted md:hidden"
      >
        <Menu aria-hidden className="size-6" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onClick={(e) => e.target === ref.current && close()}
        className="ms-auto me-0 h-dvh max-h-none w-[min(84vw,360px)] bg-surface p-0 text-fg shadow-3 backdrop:bg-black/40 open:motion-safe:animate-[rise_var(--dur-base)_var(--ease-standard)]"
      >
        <div className="flex h-full flex-col gap-2 p-4 pt-[max(16px,env(safe-area-inset-top))]">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={close}
            className="grid size-12 place-items-center self-end rounded-full hover:bg-surface-muted"
          >
            <X aria-hidden className="size-6" />
          </button>
          <nav aria-label="Navigasi seluler">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className="flex min-h-14 items-center rounded-[var(--radius-sm)] px-4 text-fluid-lg font-medium hover:bg-surface-muted"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/pesan" onClick={close} className={buttonClass({ size: "lg" }, "mt-auto mb-[env(safe-area-inset-bottom)]")}>
            {orderLabel}
          </Link>
        </div>
      </dialog>
    </>
  );
}
