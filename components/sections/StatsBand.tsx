import { stats, statSourceNotes, type StatSource } from "@/data/site";
import { Container } from "@/components/ui/Container";

const markers: Record<StatSource, string> = { company: "*", facebook: "†" };

/** Company reach and social-profile figures, each marked with its source. */
export function StatsBand({ overlap = true }: { overlap?: boolean }) {
  return (
    <section aria-labelledby="stats-title" className={overlap ? "relative z-10 -mt-16 lg:-mt-20" : "py-16"}>
      <h2 id="stats-title" className="sr-only">
        Easy Talks in numbers
      </h2>
      <Container>
        <div className="rounded-[1.75rem] border border-line bg-white p-2 shadow-xl shadow-navy/5">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col-reverse px-5 py-7 sm:px-8 ${index % 2 === 1 ? "border-l border-line" : ""} ${index >= 2 ? "border-t border-line lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="mt-2 text-sm leading-snug text-muted">
                  {stat.label}
                  <span aria-hidden="true" className="text-accent">
                    {markers[stat.source]}
                  </span>
                </dt>
                <dd className="font-display text-4xl font-medium tracking-tight text-navy sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-4 space-y-1 px-2 text-xs text-muted">
          {(Object.keys(statSourceNotes) as StatSource[]).map((source) => (
            <p key={source}>
              <span aria-hidden="true" className="text-accent">
                {markers[source]}{" "}
              </span>
              <span className="sr-only">{source === "company" ? "Company figures: " : "Facebook figures: "}</span>
              {statSourceNotes[source]}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}