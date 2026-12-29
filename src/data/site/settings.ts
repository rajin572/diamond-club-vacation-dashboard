import { ISiteSettings } from "@/types";

// The website's switches, inboxes and documents on 2026-12-27.
export const SITE_SETTINGS: ISiteSettings = {
  switches: [
    { _id: "casa-nizuc-year-round", title: "Casa Nizuc, year-round", description: "Off shows Coming Soon on every /casa-nizuc page.", path: "/casa-nizuc", isOn: true },
    { _id: "weddings-events", title: "Weddings & Events", description: "Off shows Coming Soon.", path: "/weddings-events", isOn: true },
    { _id: "experience-booking", title: "Shabbat and GKDE booking buttons", description: "Off keeps the pages and disables their Book buttons.", path: "/casa-nizuc/book", isOn: true },
    { _id: "ou-supervision", title: "OU kosher supervision", description: "The Orthodox Union line and pop-up.", path: "/casa-nizuc", isOn: true },
  ],
  inboxes: [
    { _id: "default", title: "General", description: "Contact form, year-round and private event inquiries", emails: "info@dcvacations.com" },
    { _id: "diamond-club-reserve", title: "Diamond Club Reserve", description: "St. Regis and EDITION inquiries", emails: "Reserve@dcvacations.com" },
    { _id: "guttaway", title: "Guettaway", description: "Waldorf Astoria and Park Hyatt inquiries, and the Guettaway contact form", emails: "Guettaway@dcvacations.com, info@guettaways.com" },
    { _id: "blue", title: "Casa Nizuc", description: "Passover at Casa Nizuc, Shabbat and GKDE bookings, wedding proposals", emails: "Casanizuc@dcvacations.com" },
  ],
  documents: [
    { _id: "brochure-reserve", title: "Diamond Club Reserve brochure", group: "Brochure", file: "/brochures/diamond-club-reserve.pdf", status: "published" },
    { _id: "brochure-guettaway", title: "Guettaway Pesach 2027 info book", group: "Brochure", file: "/brochures/guettaway-pesach-2027-info-book.pdf", status: "published" },
  ],
};
