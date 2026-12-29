export interface IMealHours {
  meal: string;
  hours: string;
}

/** A restaurant of the year-round Casa Nizuc. */
export interface IRestaurant {
  _id: string;
  name: string;
  concept: string;
  kosherBadge: string;
  /** The "Kosher classification" on the restaurant's page. */
  kosherInfo: string;
  tagline: string;
  text: string;
  location: string;
  info: string[];
  photos: string[];
  /** Empty: "Book your table" opens the Casa Nizuc contact page. */
  openTableId: string;
  hoursDays: string;
  meals: IMealHours[];
  isVisible: boolean;
}
