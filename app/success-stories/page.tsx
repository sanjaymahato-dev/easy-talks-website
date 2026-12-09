import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { StoriesSection } from "@/components/sections/StoriesSection";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Student Success Stories",
  description:
    "Success stories from Easy Talks public speaking and leadership development participants across Nepal.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Student success stories"
        title="Real people. Real progress."
        intro="Every story on this page is shared with the permission of the student who lived it."
      />
      <StoriesSection headingLevel="h1" />
      <StatsBand overlap={false} />
      <CtaBand title="Write your own success story" />
    </>
  );
}