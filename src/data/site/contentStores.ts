import { IContentItem } from "@/types";
import { createSampleStore } from "@/data/sampleStore";
import attractions from "./content/attractions.json";
import casaExperiences from "./content/casa-experiences.json";
import contacts from "./content/contacts.json";
import dining from "./content/dining.json";
import faq from "./content/faq.json";
import formOptions from "./content/form-options.json";
import gallery from "./content/gallery.json";
import gkdeIncluded from "./content/gkde-included.json";
import holidays from "./content/holidays.json";
import kidsActivities from "./content/kids-activities.json";
import kidsAges from "./content/kids-ages.json";
import kidsPrograms from "./content/kids-programs.json";
import kidsTeam from "./content/kids-team.json";
import kidsTexts from "./content/kids-texts.json";
import menuHeadings from "./content/menu-headings.json";
import menuTabs from "./content/menu-tabs.json";
import menuTexts from "./content/menu-texts.json";
import menus from "./content/menus.json";
import pages from "./content/pages.json";
import pools from "./content/pools.json";
import programs from "./content/programs.json";
import resortFeatures from "./content/resort-features.json";
import resortLevels from "./content/resort-levels.json";
import rooms from "./content/rooms.json";
import sections from "./content/sections.json";
import shabbatMeals from "./content/shabbat-meals.json";
import shabbatSchedule from "./content/shabbat-schedule.json";
import spa from "./content/spa.json";
import terms from "./content/terms.json";
import weddingCapacity from "./content/wedding-capacity.json";
import weddingDining from "./content/wedding-dining.json";
import weddingVenues from "./content/wedding-venues.json";
import wellness from "./content/wellness.json";

// The website's own content on 2026-12-27, one list per file. Replace with useGetContentQuery once the endpoint exists.
export const contentStores = {
  "attractions": createSampleStore<IContentItem>(attractions as IContentItem[]),
  "casa-experiences": createSampleStore<IContentItem>(casaExperiences as IContentItem[]),
  "contacts": createSampleStore<IContentItem>(contacts as IContentItem[]),
  "dining": createSampleStore<IContentItem>(dining as IContentItem[]),
  "faq": createSampleStore<IContentItem>(faq as IContentItem[]),
  "form-options": createSampleStore<IContentItem>(formOptions as IContentItem[]),
  "gallery": createSampleStore<IContentItem>(gallery as IContentItem[]),
  "gkde-included": createSampleStore<IContentItem>(gkdeIncluded as IContentItem[]),
  "holidays": createSampleStore<IContentItem>(holidays as IContentItem[]),
  "kids-activities": createSampleStore<IContentItem>(kidsActivities as IContentItem[]),
  "kids-ages": createSampleStore<IContentItem>(kidsAges as IContentItem[]),
  "kids-programs": createSampleStore<IContentItem>(kidsPrograms as IContentItem[]),
  "kids-team": createSampleStore<IContentItem>(kidsTeam as IContentItem[]),
  "kids-texts": createSampleStore<IContentItem>(kidsTexts as IContentItem[]),
  "menu-headings": createSampleStore<IContentItem>(menuHeadings as IContentItem[]),
  "menu-tabs": createSampleStore<IContentItem>(menuTabs as IContentItem[]),
  "menu-texts": createSampleStore<IContentItem>(menuTexts as IContentItem[]),
  "menus": createSampleStore<IContentItem>(menus as IContentItem[]),
  "pages": createSampleStore<IContentItem>(pages as unknown as IContentItem[]),
  "pools": createSampleStore<IContentItem>(pools as IContentItem[]),
  "programs": createSampleStore<IContentItem>(programs as IContentItem[]),
  "resort-features": createSampleStore<IContentItem>(resortFeatures as IContentItem[]),
  "resort-levels": createSampleStore<IContentItem>(resortLevels as IContentItem[]),
  "rooms": createSampleStore<IContentItem>(rooms as IContentItem[]),
  "sections": createSampleStore<IContentItem>(sections as unknown as IContentItem[]),
  "shabbat-meals": createSampleStore<IContentItem>(shabbatMeals as IContentItem[]),
  "shabbat-schedule": createSampleStore<IContentItem>(shabbatSchedule as IContentItem[]),
  "spa": createSampleStore<IContentItem>(spa as IContentItem[]),
  "terms": createSampleStore<IContentItem>(terms as IContentItem[]),
  "wedding-capacity": createSampleStore<IContentItem>(weddingCapacity as IContentItem[]),
  "wedding-dining": createSampleStore<IContentItem>(weddingDining as IContentItem[]),
  "wedding-venues": createSampleStore<IContentItem>(weddingVenues as IContentItem[]),
  "wellness": createSampleStore<IContentItem>(wellness as IContentItem[]),
};

export type ContentCollectionId = keyof typeof contentStores;
