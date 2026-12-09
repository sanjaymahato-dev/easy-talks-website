import { companyHead } from "@/data/founder";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { CompanyHeadFeature } from "@/components/sections/CompanyHeadFeature";
import { VisionMission } from "@/components/sections/VisionMission";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: `${companyHead.name}, ${companyHead.role}`,
  description: `${companyHead.name} is the ${companyHead.role} of ${company.brandLine}, a public speaking and leadership development institute in Nepal.`,
  path: "/company-head",
});

export default function CompanyHeadPage() {
  return (
    <>
      <PageHero
        eyebrow="Our company head"
        title={companyHead.name}
        intro={`${companyHead.role}, ${company.brandLine}`}
      />
      <CompanyHeadFeature showLink={false} />
      <VisionMission />
      <CtaBand />
    </>
  );
}