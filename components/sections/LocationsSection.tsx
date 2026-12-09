import { Building2, MapPin, MonitorPlay } from "lucide-react";
import { locations } from "@/data/locations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = { kathmandu: Building2, pokhara: MapPin, online: MonitorPlay };

export function LocationsSection() {
  return (
    <section aria-labelledby="locations-title" className="surface-dark bg-navy py-20 text-white lg:py-28">
      <Container>
        <SectionHeading
          id="locations-title"
          tone="dark"
          eyebrow="Where you can learn"
          title="In the classroom or online. Wherever you are in Nepal."
          intro="Join physical classes in Kathmandu or Pokhara, or train online from any district in the country."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:grid-cols-3">
          {locations.map((location) => {
            const Icon = icons[location.id];
            return (
              <li key={location.id} className="reveal flex flex-col bg-navy p-8 sm:p-10">
                <Icon aria-hidden="true" className="size-7 text-accent" />
                <h3 className="mt-8 text-3xl font-medium">{location.name}</h3>
                <p className="mt-1 text-sm font-semibold tracking-[0.14em] text-mist uppercase">{location.mode}</p>
                <p className="mt-5 leading-relaxed text-white/85">{location.detail}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}