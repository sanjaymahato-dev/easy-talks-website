import { contact } from "./site";

export type TrainingLocation = {
  id: "kathmandu" | "pokhara" | "online";
  name: string;
  mode: string;
  detail: string;
};

export const locations: TrainingLocation[] = [
  {
    id: "kathmandu",
    name: "Kathmandu",
    mode: "Physical classes",
    detail: contact.address.full,
  },
  {
    id: "pokhara",
    name: "Pokhara",
    mode: "Physical classes",
    // Pokhara venue address not yet supplied.
    detail: "Venue details are shared when you inquire.",
  },
  {
    id: "online",
    name: "Online",
    mode: "Online classes",
    detail: "Join from anywhere in Nepal.",
  },
];

/** Search used for the Google Map. The full postal address geocodes imprecisely, so the mall name is used. */
export const mapQuery = "CTC Mall, Sundhara, Kathmandu";
