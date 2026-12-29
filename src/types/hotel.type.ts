import { PassoverProgramId } from "./common.type";

/** The website has five fixed hotels: only their content changes. Rooms, dining, pools, wellness, spa and gallery are content lists with the hotel's id as scope. */
export interface IHotel {
  _id: string;
  name: string;
  /** Name, photo and logos on the card of the program page. */
  cardTitle: string;
  cardPhotos: string[];
  logos: string[];
  programs: PassoverProgramId[];
  tagline: string;
  /** Main photo of the hotel page. */
  photos: string[];
  /** Logo over the main photo. */
  heroLogo: string[];
}
