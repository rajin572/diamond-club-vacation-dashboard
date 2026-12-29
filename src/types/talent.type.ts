import { PassoverProgramId } from "./common.type";

export type TalentCategory = "entertainer" | "scholar";
/** How big the card is on the website: one large card, two in the top row, or the grid under them. */
export type TalentCard = "large" | "top" | "normal";

export interface ITalent {
  _id: string;
  name: string;
  programs: PassoverProgramId[];
  /** Where the person appears: all hotels of the programs, or some of them. */
  hotelIds: string[];
  category: TalentCategory;
  card: TalentCard;
  /** Small line on the card, such as "Program MC". */
  tag: string;
  /** Short text of the card. */
  description: string;
  /** Title of the pop-up. Empty: the name. */
  popupTitle: string;
  /** Full text of the pop-up. */
  bio: string;
  photos: string[];
  /** false shows the neutral teaser on the website instead of the name and photo. */
  isPublished: boolean;
}
