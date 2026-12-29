import { ContentValues, IFormField, IHotel, ISelectOption } from "@/types";

/** The hotels of any of these programs. */
export const hotelsOf = (hotels: IHotel[], programs: string[]) => hotels.filter((h) => h.programs.some((program) => programs.includes(program)));

export const hotelIdsOf = (hotels: IHotel[], programs: string[]) => hotelsOf(hotels, programs).map((h) => h._id);

/** "All 2 hotels", or the names of the chosen ones. */
export const hotelText = (hotels: IHotel[], programs: string[], hotelIds: string[]) => {
  const all = hotelsOf(hotels, programs);
  const chosen = all.filter((h) => hotelIds.includes(h._id));
  if (all.length > 1 && chosen.length === all.length) return `All ${all.length} hotels`;
  return chosen.map((h) => h.name).join(", ") || "No hotel chosen";
};

/** The two choices of everything that belongs to a program. Choosing a program selects all its hotels. */
export const programFields = (
  programs: ISelectOption[],
  hotels: IHotel[],
  description = "All hotels of a chosen program are selected. Remove a hotel that should not show it."
): IFormField[] => [
  {
    name: "programs",
    label: "Programs",
    type: "multiselect",
    required: true,
    options: programs,
    onPick: (picked, before, values) => {
      const chosen = (values.hotelIds as string[]) ?? [];
      const added = hotelIdsOf(hotels, picked.filter((program) => !before.includes(program)));
      return { hotelIds: hotelIdsOf(hotels, picked).filter((id) => chosen.includes(id) || added.includes(id)) };
    },
  },
  {
    name: "hotelIds",
    label: "Hotels",
    type: "multiselect",
    required: true,
    placeholder: "Choose a program first",
    description,
    options: (values: ContentValues) =>
      hotelsOf(hotels, (values.programs as string[]) ?? []).map((h) => ({ value: h._id, label: h.name })),
  },
];
