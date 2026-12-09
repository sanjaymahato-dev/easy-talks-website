/**
 * Company head profile. Only company-confirmed facts are listed.
 * Add a portrait at public/images/founder/ and set `portrait` to use it.
 */
import type { SiteImage } from "./media";

export const companyHead: {
  name: string;
  role: string;
  qualification: string;
  portrait: SiteImage | null;
} = {
  name: "Sanjay Yadev",
  role: "Company Head",
  qualification: "Bachelor's Degree",
  portrait: null,
};
