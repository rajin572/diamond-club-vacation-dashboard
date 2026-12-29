import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import PageParts, { IPagePart } from "@/Components/Dashboard/Content/PageParts";

const top: IPagePart = { topic: "Top of the page" };
const intro: IPagePart = { topic: "Introduction" };
const prices: IPagePart = { link: { text: "Prices, the special offer and booking rules", to: "/admin/pricing", label: "Pricing & Offer" } };

/** Every page of the year-round Casa Nizuc in the order of its menu, and its parts from top to bottom. */
const TABS: { value: string; label: string; parts: IPagePart[] }[] = [
  { value: "home", label: "Main page", parts: [top, intro, { cards: ["Rooms & Suites", "Kosher Dining", "Shabbat", "Beach Club", "La Aldea", "Events"] }] },
  {
    value: "resort",
    label: "The Resort",
    parts: [
      top,
      intro,
      { topic: "Heading: Pools & Beach", list: { collection: "resort-features", scope: "resort-pools" } },
      { topic: "Heading: Sports & Fitness", list: { collection: "resort-features", scope: "resort-sports" } },
      { topic: "Heading: Family & Entertainment", list: { collection: "resort-features", scope: "resort-family" } },
      { topic: "Shul" },
      { topic: "La Aldea" },
      { topic: "Heading: Coming Soon", list: { collection: "resort-features", scope: "resort-soon" } },
    ],
  },
  {
    value: "rooms",
    label: "Rooms & Suites",
    parts: [top, intro, { link: { text: "The rooms are the ones of Casa Nizuc in Hotels & Rooms", to: "/admin/hotels", label: "Hotels & Rooms" } }],
  },
  {
    value: "dining",
    label: "Kosher Dining",
    parts: [
      top,
      intro,
      { topic: "Heading over the restaurants" },
      { link: { text: "The restaurants, their hours and menus", to: "/admin/restaurants", label: "Dining & Menus" } },
      { topic: "End of the page" },
      { topic: "Booking text on the restaurant pages" },
      { topic: "Kosher supervision pop-up" },
      { topic: "Line in every menu pop-up" },
    ],
  },
  { value: "ofek", label: "Ofek", parts: [{ topic: "Story" }, { topic: "Rooftop highlights" }] },
  {
    value: "shabbat",
    label: "Shabbat",
    parts: [
      top,
      intro,
      { topic: "Heading over the timeline", list: { collection: "shabbat-schedule" } },
      { topic: "Heading over the meals", list: { collection: "shabbat-meals" } },
      { topic: "Shabbos times of the week" },
      { topic: "Prices" },
      prices,
      { topic: "Motzei Shabbat" },
      { topic: "Heading over the questions", list: { collection: "faq", scope: "shabbat" } },
    ],
  },
  {
    value: "gkde",
    label: "GKDE",
    parts: [
      top,
      { topic: "Heading over what is included", list: { collection: "gkde-included" } },
      { topic: "Prices" },
      prices,
      { topic: "Heading over the questions", list: { collection: "faq", scope: "gkde" } },
    ],
  },
  { value: "experiences", label: "Experiences & Packages", parts: [top, intro, { list: { collection: "casa-experiences" } }] },
  {
    value: "calendar",
    label: "Calendar",
    parts: [
      top,
      { topic: "Heading over the holidays", list: { collection: "holidays" } },
      { topic: "Heading over the photos", gallery: "casa-calendar" },
    ],
  },
  { value: "about", label: "About", parts: [top, intro, { topic: "Our vision" }, { topic: "The people" }, { topic: "End of the page" }] },
  {
    value: "other",
    label: "News, contact & booking",
    parts: [
      { topic: "News page" },
      { link: { text: "The news items", to: "/admin/news", label: "News Feed" } },
      { topic: "Contact page" },
      { topic: "Booking page" },
    ],
  },
];

const CasaNizucPage = () => {
  const [tab, setTab] = useState(TABS[0].value);
  const current = TABS.find((t) => t.value === tab) ?? TABS[0];

  return (
    <PageWraper title="Casa Nizuc Pages" description="The year-round Casa Nizuc. Each tab is a page of the website, from top to bottom">
      <div className="max-w-full overflow-x-auto">
        <ReuseTabs options={TABS} value={tab} onChange={setTab} className="w-max border border-border bg-white" />
      </div>
      <PageParts key={tab} scope={`casa-${tab}`} parts={current.parts} />
    </PageWraper>
  );
};

export default CasaNizucPage;
