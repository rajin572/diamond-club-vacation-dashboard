import { IHotel } from "@/types";

// Read from the website's data files on 2026-12-27. Replace with the API response once the endpoint exists.
export const SITE_HOTELS: IHotel[] = [
  {
    _id: "st-regis",
    name: "The St. Regis Kanai Resort",
    cardTitle: "The St. Regis Kanai Resort",
    cardPhotos: ["/images/site/photos/passover-collection-diamond-club-reserve.webp"],
    logos: ["/images/site/photos/logo-logo-st-regis-white.webp"],
    programs: ["diamond-club-reserve"],
    tagline: "",
    heroLogo: ["/images/site/photos/logo-st-regis-hero-logo.webp"],
    photos: [
      "/images/site/card-stregis-7.webp"
    ]
  },
  {
    _id: "edition",
    name: "The Riviera Maya EDITION at Kanai",
    cardTitle: "The Edition Resort",
    cardPhotos: ["/images/site/photos/reserve-edition-resort.webp"],
    logos: ["/images/site/photos/logo-logo-edition-white.webp"],
    programs: ["diamond-club-reserve"],
    tagline: "",
    heroLogo: ["/images/site/photos/logo-edition-hero-logo.webp"],
    photos: [
      "/images/site/card-edition-1.webp"
    ]
  },
  {
    _id: "waldorf-astoria",
    name: "Waldorf Astoria Riviera Maya",
    cardTitle: "Waldorf Astoria Riviera Maya",
    cardPhotos: ["/images/site/photos/guettaway-main-1.webp"],
    logos: ["/images/site/photos/logo-guettaway-main-2.webp"],
    programs: ["guttaway"],
    tagline: "",
    heroLogo: ["/images/site/photos/logo-waldorf-hero-logo.webp"],
    photos: [
      "/images/site/card-waldorf-aerial.webp"
    ]
  },
  {
    _id: "park-hyatt",
    name: "Park Hyatt Riviera Maya",
    cardTitle: "Park Hyatt Riviera Maya",
    cardPhotos: ["/images/site/photos/guettaway-main-3.webp"],
    logos: ["/images/site/photos/logo-park-hyatt-hero-logo.webp"],
    programs: ["guttaway"],
    tagline: "",
    heroLogo: ["/images/site/photos/logo-park-hyatt-hero-logo.webp"],
    photos: [
      "/images/site/card-park-hyatt-01.webp"
    ]
  },
  {
    _id: "casa-nizuc",
    name: "Casa Nizuc",
    cardTitle: "Casa Nizuc",
    cardPhotos: ["/images/site/photos/passover-collection-diamond-blue-by-dcv.webp"],
    logos: [],
    programs: ["blue"],
    tagline: "Luxury made accessible",
    heroLogo: ["/images/site/photos/logo-casa-nizuc-logo-white.webp"],
    photos: [
      "/images/site/card-casa-nizuc-hero-wide.webp"
    ]
  }
];
