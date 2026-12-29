import { ContentCollectionId } from "@/data/site/contentStores";
import { IContentCollection, IFormField } from "@/types";

const title: IFormField = { name: "title", label: "Name", required: true };
const heading: IFormField = { name: "title", label: "Title", required: true };
const subtitle: IFormField = { name: "subtitle", label: "Short line under the name" };
const description: IFormField = { name: "description", label: "Description", type: "textarea" };
const text: IFormField = { name: "text", label: "Text", type: "textarea" };
const linkText: IFormField = { name: "button", label: "Link text" };
const photos: IFormField = { name: "photos", label: "Photos", type: "photos" };
const photo: IFormField = { name: "photos", label: "Photo", type: "photos", maxPhotos: 1 };
/** The logos over the photo of a program or hotel card. */
export const logos: IFormField = { name: "logos", label: "Card: logos", type: "photos", maxPhotos: 4, isLogo: true };
const details = (example: string): IFormField => ({
  name: "details",
  label: "Details",
  type: "lines",
  description: `One per line, as "Label: value". ${example}`,
});
const amenities = (example: string): IFormField => ({
  name: "amenities",
  label: "Lists",
  type: "lines",
  description: `One list per line. Separate its items with a semicolon. ${example}`,
});
const highlights: IFormField = { name: "highlights", label: "Highlights", type: "lines" };
const number = (name: string, label: string, column = false): IFormField => ({ name, label, type: "number", half: true, column });
const options = (...values: string[]) => values.map((value) => ({ value, label: value }));

/** The day camp page has one director per hotel, in a box above the team. */
const DIRECTOR_BOX = "Our Director";

type Definition = Omit<IContentCollection, "id">;

/** The fields of each website list. A new list needs an entry here and a file in src/data/site/content. */
export const collections: Record<ContentCollectionId, Definition> = {
  rooms: {
    title: "Rooms & Suites",
    itemName: "room",
    fields: [
      title,
      { name: "titleNote", label: "Small print under the name", placeholder: "Ocean View or Partial Ocean View" },
      { ...subtitle, label: "Beds and view", placeholder: "1 King Bed · Ocean View" },
      description,
      details("Room Size: 592 sq. ft."),
      amenities("Bathroom: Rain shower; Bathtub"),
      photos,
    ],
  },
  dining: {
    title: "Dining",
    itemName: "restaurant",
    fields: [title, subtitle, description, details("Dress Code: Resort casual"), photos],
  },
  pools: {
    title: "Pools & Beaches",
    itemName: "pool",
    fields: [title, subtitle, description, details("Hours: 9:00 AM to 6:00 PM"), amenities("Features: Ocean view; Cabanas"), photos],
  },
  wellness: {
    title: "Wellness & Fitness",
    itemName: "activity",
    fields: [title],
  },
  spa: {
    title: "Spa",
    itemName: "spa",
    fields: [title, subtitle, description, details("Hours: 8:00 AM to 11:00 PM"), amenities("Treatments: Massages; Facials"), photos],
  },
  gallery: { title: "Gallery", itemName: "photo", fields: [photo] },
  programs: {
    title: "Programs",
    itemName: "program",
    isFixed: true,
    description: "The website has these three programs. Edit their texts, photos and logos",
    path: "/offerings/passover-collection-2027",
    fields: [
      heading,
      { name: "tagline", label: "Line under the title" },
      { name: "kicker", label: "Small line above the title", half: true, placeholder: "Passover 2027" },
      { name: "location", label: "Location", half: true, column: true },
      highlights,
      { name: "aboutTitle", label: "Heading of the About text" },
      { name: "about", label: "About text", type: "textarea", description: "Leave an empty line between paragraphs. **Two stars** make text bold." },
      { ...photo, label: "Main photo of the program page" },
      { name: "cardText", label: "Card: line under the title" },
      { ...photo, name: "cardPhotos", label: "Card: photo" },
      logos,
    ],
  },
  sections: {
    title: "Page texts",
    itemName: "text",
    isFixed: true,
    fields: [
      { name: "kicker", label: "Small line above the title" },
      heading,
      { ...text, description: "Leave an empty line between paragraphs. **Two stars** make text bold." },
      { name: "textEs", label: "Text in Spanish", type: "textarea" },
      { name: "points", label: "Lines", type: "lines" },
      { name: "note", label: "Note" },
      { name: "button", label: "Button text" },
      { name: "button2", label: "Second button text" },
      { name: "sideButton", label: "Button on the edge of the screen" },
      photo,
    ],
  },
  attractions: {
    title: "Local attractions",
    itemName: "attraction",
    isPerHotel: true,
    fields: [
      title,
      { ...description, label: "Short text on the card" },
      { name: "details", label: "Full text", type: "textarea" },
      { name: "mapUrl", label: "Google Maps link", type: "url", placeholder: "https://maps.google.com/..." },
      photo,
    ],
  },
  "kids-programs": { title: "Kids program", itemName: "kids program", isPerHotel: true, fields: [title, description, photo] },
  "kids-texts": {
    title: "Day camp information",
    itemName: "information",
    isPerHotel: true,
    fields: [
      { ...heading, placeholder: "Children’s Dining" },
      {
        name: "section",
        label: "Place on the page",
        type: "select",
        required: true,
        column: true,
        options: options("Top of the page", "Checklist", "Left column", "Box on the right"),
        description: "Texts in the same place show under each other, in the order of the list.",
      },
      { ...text, description: "Leave an empty line between paragraphs." },
      { name: "points", label: "Checklist", type: "lines" },
      photos,
    ],
  },
  "kids-team": {
    title: "Day camp team",
    itemName: "team member",
    isPerHotel: true,
    fields: [
      title,
      {
        name: "section",
        label: "Box on the page",
        type: "select",
        required: true,
        column: true,
        options: options(DIRECTOR_BOX, "Our Team"),
        description: "Our Director is one person in a box of their own with a large photo. Our Team is one box with everyone else, in the order of the list.",
      },
      { name: "role", label: "Role", column: true },
      { name: "bio", label: "About", type: "textarea" },
      photo,
    ],
    validate: (values, others) => {
      if (values.section !== DIRECTOR_BOX) return null;
      const director = others.find((item) => item.values.section === DIRECTOR_BOX);
      if (director) return { field: "section", message: `${director.values.title} is already Our Director there. Move that person to Our Team first.` };
      return values.photos.length ? null : { field: "photos", message: "Our Director needs a photo" };
    },
  },
  "kids-activities": { title: "Day camp activities", itemName: "activity", isPerHotel: true, fields: [title, description] },
  "kids-ages": {
    title: "Age groups",
    itemName: "age group",
    isPerHotel: true,
    fields: [title, { name: "ages", label: "Ages", column: true, placeholder: "Ages 6–9" }, { name: "note", label: "Note" }],
  },
  terms: {
    title: "Terms & conditions",
    itemName: "section",
    isPerHotel: true,
    fields: [
      { ...heading, label: "Heading" },
      { ...text, required: true, description: "Leave an empty line between paragraphs. Start a line with ## for a small heading." },
    ],
  },
  "menu-texts": {
    title: "Menu name and notes",
    itemName: "menu",
    fields: [
      { ...title, label: "Menu name", half: true },
      { name: "wordmark", label: "Name in large letters", half: true, description: "Empty: the menu name in capitals." },
      { name: "subtitle", label: "Line under the name in English", half: true },
      { name: "subtitleEs", label: "Line under the name in Spanish", half: true },
      { name: "kicker", label: "Small line above the headings in English", half: true },
      { name: "kickerEs", label: "Small line above the headings in Spanish", half: true },
      { name: "priceNote", label: "Note at the end in English", half: true },
      { name: "priceNoteEs", label: "Note at the end in Spanish", half: true },
      { name: "footer", label: "Line under the tabs" },
    ],
  },
  "menu-tabs": {
    title: "Menu tabs",
    itemName: "tab",
    fields: [
      { ...title, label: "Tab in English", half: true, placeholder: "Friday Night Dinner" },
      { name: "titleEs", label: "Tab in Spanish", half: true },
    ],
  },
  "menu-headings": {
    title: "Menu headings",
    itemName: "heading",
    fields: [
      { ...title, label: "Heading in English", half: true, placeholder: "Rotating Salad Selection" },
      { name: "titleEs", label: "Heading in Spanish", half: true },
      { ...text, label: "Line under the heading in English", placeholder: "Chef's Selection of Two Salads" },
      { name: "textEs", label: "Line under the heading in Spanish", type: "textarea" },
      { name: "layout", label: "Dishes", type: "select", required: true, options: options("With description", "Names only"), description: "Names only: short dishes in a row, without descriptions." },
    ],
  },
  menus: {
    title: "Menu",
    itemName: "dish",
    fields: [
      { ...title, label: "Name in English", half: true },
      { name: "titleEs", label: "Name in Spanish", half: true },
      { name: "price", label: "Price", half: true, column: true, placeholder: "MX$ 120.00" },
      { name: "supplement", label: "GKDE supplement", half: true, placeholder: "MX$180" },
      { ...text, label: "Description in English" },
      { name: "textEs", label: "Description in Spanish", type: "textarea" },
      { name: "tag", label: "Label", half: true, placeholder: "Hot · Kosher Pareve" },
      { name: "tagEs", label: "Label in Spanish", half: true, placeholder: "Caliente · Kosher Parve" },
    ],
  },
  "casa-experiences": {
    title: "Experiences & packages",
    itemName: "experience",
    path: "/casa-nizuc/experiences",
    fields: [heading, { name: "label", label: "Small line above the title", column: true }, text, { name: "button", label: "Button text" }, photo],
  },
  "shabbat-schedule": {
    title: "Shabbat timeline",
    itemName: "step",
    path: "/casa-nizuc/shabbat",
    fields: [heading, { name: "when", label: "When", required: true, column: true, placeholder: "Friday afternoon" }, text],
  },
  "shabbat-meals": {
    title: "Shabbat meals",
    itemName: "meal",
    path: "/casa-nizuc/shabbat",
    fields: [heading, { name: "when", label: "When", column: true }, text, linkText, photo],
  },
  "gkde-included": { title: "Included in GKDE", itemName: "item", path: "/casa-nizuc/gkde", fields: [heading, text, linkText, photo] },
  "resort-features": {
    title: "Resort features",
    itemName: "feature",
    path: "/casa-nizuc/resort",
    fields: [
      title,
      { name: "tag", label: "Label", placeholder: "Adults only" },
      text,
      linkText,
      photo,
    ],
  },
  holidays: {
    title: "Holidays & school breaks",
    itemName: "holiday",
    path: "/casa-nizuc/calendar",
    fields: [
      title,
      { name: "date", label: "Date", required: true, half: true, column: true, placeholder: "April 2027" },
      { name: "link", label: "Page that opens on click", placeholder: "/offerings/passover-collection-2027" },
      photo,
    ],
  },
  faq: {
    title: "Questions",
    itemName: "question",
    fields: [
      { ...heading, label: "Question" },
      { name: "answer", label: "Answer", type: "textarea", required: true },
    ],
  },
  "wedding-venues": {
    title: "Event venues",
    itemName: "venue",
    path: "/weddings-events",
    fields: [
      title,
      { name: "tagline", label: "Line under the name" },
      { name: "level", label: "Level", half: true, placeholder: "3rd Level" },
      number("sqft", "Size (sq. ft.)", true),
      number("cocktail", "Cocktail guests", true),
      number("banquet", "Banquet guests", true),
      number("theater", "Theater seats"),
      description,
      { name: "features", label: "Features", type: "lines" },
      {
        name: "idealFor",
        label: "Ideal for",
        type: "lines",
        description:
          "One per line. The buttons over the venues use these words: chuppah or ceremony for Ceremonies & Chuppahs, cocktail, welcome or badeken for Receptions. Banquets & Dancing lists venues for 100 or more banquet guests.",
      },
      photos,
    ],
  },
  "wedding-capacity": {
    title: "Capacity chart",
    itemName: "space",
    path: "/weddings-events",
    fields: [
      title,
      {
        name: "section",
        label: "Part of the chart",
        type: "select",
        required: true,
        options: options("3rd-Level Meeting & Celebration Spaces", "Specialty Event Venues & Terraces"),
      },
      { name: "level", label: "Level", half: true, column: true },
      { name: "sqft", label: "Size (sq. ft.)", half: true, column: true, placeholder: "2207 + 290" },
      ...["Cocktail", "Banquet", "Theater", "School", "U-form"].map((label, index) => ({
        name: label.toLowerCase().replace("-", ""),
        label,
        half: true,
        column: index < 2,
        placeholder: "—",
      })),
    ],
  },
  "wedding-dining": {
    title: "Event dining",
    itemName: "venue",
    path: "/weddings-events",
    fields: [
      title,
      { name: "category", label: "Type", half: true, column: true },
      { name: "kosher", label: "Kosher standard", half: true },
      { name: "location", label: "Location", column: true },
      description,
      highlights,
      photo,
    ],
  },
  "resort-levels": {
    title: "Resort levels",
    itemName: "level",
    path: "/weddings-events",
    fields: [title, { name: "level", label: "Level", required: true, column: true }, description, highlights],
  },
  pages: {
    title: "Website pages",
    itemName: "page",
    isFixed: true,
    description: "Turn pages on or off in Site Settings",
    fields: [
      { ...heading, label: "Page title" },
      { name: "seoTitle", label: "Title in search results", description: "The site adds “Diamond Club Vacations” at the end." },
      { name: "seoDescription", label: "Text in search results", type: "textarea" },
      {
        name: "indexed",
        label: "Show in search engines",
        type: "select",
        required: true,
        options: [
          { value: "yes", label: "Yes" },
          { value: "no", label: "No" },
        ],
      },
      { ...photo, label: "Main photo" },
    ],
  },
  contacts: {
    title: "Contact details",
    itemName: "contact",
    description: "Shown on the contact pages, in the footer and in the emails to guests",
    fields: [
      { ...title, label: "Brand" },
      { name: "email", label: "Email", type: "email", required: true, half: true, column: true },
      { name: "phone", label: "Phone", half: true, column: true },
      { name: "whatsapp", label: "WhatsApp", half: true, column: true },
      { name: "instagram", label: "Instagram account", half: true },
      { name: "website", label: "Website", half: true },
      { name: "address", label: "Address", type: "textarea" },
    ],
  },
  "form-options": { title: "Form choices", itemName: "choice", fields: [{ ...title, label: "Choice" }] },
};
