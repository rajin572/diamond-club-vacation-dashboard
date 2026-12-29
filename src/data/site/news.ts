import { INewsItem } from "@/types";

// Read from the website's data files on 2026-12-27. Replace with the API response once the endpoint exists.
export const SITE_NEWS: INewsItem[] = [
  {
    _id: "press-release-2026-12-21",
    date: "2026-12-21",
    category: "Press release",
    title: "Casa Nizuc Sets a New Standard for Kosher Hospitality in Cancún and Worldwide",
    summary: "Marriott and Diamond Club Vacations announce the soft opening of the year-round kosher program at Casa Nizuc, A Tribute Portfolio Resort, on December 21, 2026 in the Mexican Caribbean.",
    image: "/images/site/card-casa-nizuc-pool.webp",
    pdfHref: "/brochures/casa-nizuc-press-release-2026-12-21.pdf",
    cta: "Read the press release (PDF)",
    isPublished: true
  }
];
