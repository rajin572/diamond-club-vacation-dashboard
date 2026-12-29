import { ContentValues, IFormField, IRestaurant } from "@/types";

export const restaurantFields: IFormField[] = [
  { name: "name", label: "Name", required: true },
  { name: "concept", label: "Type", required: true, half: true, placeholder: "Steakhouse" },
  { name: "location", label: "Location", half: true },
  { name: "tagline", label: "Line under the name" },
  { name: "text", label: "Description", type: "textarea" },
  { name: "kosherBadge", label: "Kosher label", half: true, placeholder: "Glatt Kosher" },
  { name: "kosherInfo", label: "Kosher classification", half: true, placeholder: "Kosher · Glatt Kosher, Beit Yosef" },
  { name: "openTableId", label: "OpenTable ID", placeholder: "Not connected", description: 'Without an ID, "Book your table" opens the Casa Nizuc contact page.' },
  { name: "meals", label: "Opening hours", type: "lines", description: 'One meal per line, as "Dinner: 6:00 – 10:30".' },
  { name: "hoursDays", label: "Days above the opening hours", placeholder: "Sunday – Thursday" },
  { name: "info", label: "Good to know", type: "lines" },
  { name: "photos", label: "Photos", type: "photos" },
];

export const validateRestaurant = (values: ContentValues) =>
  /^\d*$/.test(String(values.openTableId).trim()) ? null : { field: "openTableId", message: "Numbers only, for example 1561099" };

export const toRestaurantValues = (r: IRestaurant): ContentValues => ({
  name: r.name,
  concept: r.concept,
  location: r.location,
  tagline: r.tagline,
  text: r.text,
  kosherBadge: r.kosherBadge,
  kosherInfo: r.kosherInfo,
  openTableId: r.openTableId,
  meals: r.meals.map((m) => (m.hours ? `${m.meal}: ${m.hours}` : m.meal)),
  hoursDays: r.hoursDays,
  info: r.info,
  photos: r.photos,
});

export const fromRestaurantValues = (values: ContentValues): Omit<IRestaurant, "_id" | "isVisible"> => ({
  name: String(values.name),
  concept: String(values.concept),
  location: String(values.location),
  tagline: String(values.tagline),
  text: String(values.text),
  kosherBadge: String(values.kosherBadge),
  kosherInfo: String(values.kosherInfo),
  openTableId: String(values.openTableId),
  meals: (values.meals as string[]).map((line) => {
    const [meal, ...hours] = line.split(":");
    return { meal: meal.trim(), hours: hours.join(":").trim() };
  }),
  hoursDays: String(values.hoursDays),
  info: values.info as string[],
  photos: values.photos as string[],
});
