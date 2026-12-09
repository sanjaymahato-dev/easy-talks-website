import { getProgram } from "@/data/programs";
import { pageMetadata } from "@/lib/metadata";
import { ProgramDetail } from "@/components/sections/ProgramDetail";

export const metadata = pageMetadata({
  title: "Leadership Development Training in Nepal",
  description:
    "Build leadership confidence, teamwork, communication and decision-making. 15-day Leadership Development training by Easy Talks, online and in Kathmandu and Pokhara.",
  path: "/programs/leadership-development",
});

export default function LeadershipDevelopmentPage() {
  return <ProgramDetail program={getProgram("leadership-development")} />;
}