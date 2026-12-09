import { getProgram } from "@/data/programs";
import { pageMetadata } from "@/lib/metadata";
import { ProgramDetail } from "@/components/sections/ProgramDetail";

export const metadata = pageMetadata({
  title: "Public Speaking Training in Nepal",
  description:
    "Overcome stage fear and speak confidently in public. 15-day Public Speaking training by Easy Talks in Kathmandu, Pokhara and online across Nepal, with a certificate.",
  path: "/programs/public-speaking",
});

export default function PublicSpeakingPage() {
  return <ProgramDetail program={getProgram("public-speaking")} />;
}