import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/shared/button-link";
import { LogoMark } from "@/components/shared/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <LogoMark className="h-14 w-14 opacity-70" />
      <h1 className="mt-8 font-heading text-6xl font-extrabold text-gradient-navy dark:text-gradient-gold">
        404
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <ButtonLink
        href="/"
        size="lg"
        className="mt-8 rounded-full bg-navy hover:bg-navy-light text-white"
      >
        <ArrowLeft className="size-4" /> Retour à l&apos;accueil
      </ButtonLink>
    </div>
  );
}
