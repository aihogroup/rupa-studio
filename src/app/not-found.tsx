import { dict } from "@/i18n/id";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container-page grid min-h-dvh place-items-center py-24 text-center">
      <div className="flex flex-col items-center gap-4">
        <p className="font-display text-[clamp(4rem,12vw,8rem)] font-semibold leading-none text-primary">404</p>
        <h1 className="font-display text-fluid-2xl font-semibold">{dict.notFound.title}</h1>
        <p className="text-muted">{dict.notFound.body}</p>
        <ButtonLink href="/">{dict.notFound.back}</ButtonLink>
      </div>
    </main>
  );
}
