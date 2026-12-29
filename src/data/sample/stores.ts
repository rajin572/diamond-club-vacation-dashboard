import { createSampleStore } from "@/data/sampleStore";
import { SITE_HOTELS } from "@/data/site/hotels";
import { SITE_NEWS } from "@/data/site/news";
import { SITE_PRICING } from "@/data/site/pricing";
import { SITE_RESTAURANTS } from "@/data/site/restaurants";
import { SITE_SETTINGS } from "@/data/site/settings";
import { SITE_TALENT } from "@/data/site/talent";
import { SAMPLE_BOOKINGS } from "./experienceBookings";
import { SAMPLE_MEMBERS, SAMPLE_ADMIN } from "./members";
import { SAMPLE_REQUESTS } from "./requests";

export const hotelStore = createSampleStore(SITE_HOTELS);
export const restaurantStore = createSampleStore(SITE_RESTAURANTS);
export const talentStore = createSampleStore(SITE_TALENT);
export const newsStore = createSampleStore(SITE_NEWS);
/** One item each: the prices and the settings. */
export const pricingStore = createSampleStore([{ _id: "pricing", ...SITE_PRICING }]);
export const settingsStore = createSampleStore([{ _id: "settings", ...SITE_SETTINGS }]);
export const requestStore = createSampleStore(SAMPLE_REQUESTS);
export const bookingStore = createSampleStore(SAMPLE_BOOKINGS);
export const memberStore = createSampleStore(SAMPLE_MEMBERS);
export const adminStore = createSampleStore(SAMPLE_ADMIN);
