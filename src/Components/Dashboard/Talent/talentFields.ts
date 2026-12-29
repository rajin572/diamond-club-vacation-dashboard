import { ContentValues, IFormField, IHotel, ISelectOption, ITalent, PassoverProgramId, TalentCard, TalentCategory } from "@/types";
import { programFields } from "@/Components/Dashboard/Content/programFields";

export const talentCard: Record<TalentCard, string> = {
  large: "Highlighted: one large card",
  top: "Top row: two big cards side by side",
  normal: "Normal: in the grid with the others",
};

export const talentFields = (programs: ISelectOption[], hotels: IHotel[]): IFormField[] => [
  { name: "name", label: "Name", required: true, description: "A new name starts hidden. Show it with the switch in the list." },
  ...programFields(programs, hotels),
  {
    name: "category",
    label: "Listed under",
    type: "select",
    required: true,
    options: [
      { value: "entertainer", label: "Entertainment" },
      { value: "scholar", label: "Scholars & Cantor" },
    ],
  },
  {
    name: "card",
    label: "Card on the website",
    type: "select",
    required: true,
    options: Object.entries(talentCard).map(([value, label]) => ({ value, label })),
  },
  { name: "tag", label: "Small line on the card", placeholder: "Motivational Entertainer" },
  { name: "description", label: "Short text on the card", type: "textarea" },
  { name: "popupTitle", label: "Title in the pop-up", placeholder: "Same as the name" },
  { name: "bio", label: "Full text in the pop-up", type: "textarea" },
  { name: "photos", label: "Photo", type: "photos", maxPhotos: 1 },
];

export const toTalentValues = (t: ITalent): ContentValues => ({
  name: t.name,
  programs: t.programs,
  hotelIds: t.hotelIds,
  category: t.category,
  card: t.card,
  tag: t.tag,
  description: t.description,
  popupTitle: t.popupTitle,
  bio: t.bio,
  photos: t.photos,
});

export const fromTalentValues = (values: ContentValues, before: ITalent | null): Omit<ITalent, "_id"> => ({
  name: String(values.name),
  programs: values.programs as PassoverProgramId[],
  hotelIds: values.hotelIds as string[],
  category: values.category as TalentCategory,
  card: values.card as TalentCard,
  tag: String(values.tag),
  description: String(values.description),
  popupTitle: String(values.popupTitle),
  bio: String(values.bio),
  photos: values.photos as string[],
  isPublished: before?.isPublished ?? false,
});
