import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Title band used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="surface-dark relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="animate-beam pointer-events-none absolute -top-24 right-[12%] h-[140%] w-72 rotate-12 bg-white/[0.04] [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]"
      />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <Eyebrow tone="dark" className="animate-rise mb-5">
          {eyebrow}
        </Eyebrow>
        <h1 className="animate-rise max-w-4xl text-4xl leading-[1.05] font-medium sm:text-5xl lg:text-6xl [--delay:80ms]">
          {title}
        </h1>
        {intro && (
          <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-mist [--delay:160ms]">{intro}</p>
        )}
        {children && <div className="animate-rise mt-8 [--delay:240ms]">{children}</div>}
      </Container>
      <div aria-hidden="true" className="h-1 w-full bg-accent" />
    </section>
  );
}