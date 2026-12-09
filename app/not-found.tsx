import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StageArt } from "@/components/media/StageArt";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="surface-dark relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-60">
        <StageArt variant="podium" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-navy/70" />
      <Container className="relative py-28 text-center lg:py-40">
        <p className="font-display text-7xl text-accent sm:text-8xl">404</p>
        <h1 className="mt-6 text-4xl font-medium sm:text-5xl">This stage is empty.</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-mist">
          The page you are looking for has moved or does not exist. Let us get you back to the spotlight.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href="/programs" variant="outline-light" size="lg">
            Explore programs
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}