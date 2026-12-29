import {
  BadgeDollarSign,
  CalendarCheck,
  MicVocal,
  FileText,
  Hotel,
  Inbox,
  LayoutDashboard,
  Newspaper,
  Palmtree,
  PartyPopper,
  Settings,
  Sparkles,
  UserRound,
  UtensilsCrossed,
} from "lucide-react";
import OverviewPage from "@/pages/Overview/Overview";
import RequestsPage from "@/pages/Requests/RequestsPage";
import ExperienceBookingsPage from "@/pages/ExperienceBookings/ExperienceBookingsPage";
import MembersPage from "@/pages/Members/MembersPage";
import ProgramsPage from "@/pages/Programs/ProgramsPage";
import HotelsPage from "@/pages/Hotels/HotelsPage";
import TalentPage from "@/pages/Talent/TalentPage";
import CasaNizucPage from "@/pages/CasaNizuc/CasaNizucPage";
import RestaurantsPage from "@/pages/Restaurants/RestaurantsPage";
import PricingPage from "@/pages/Pricing/PricingPage";
import WeddingsPage from "@/pages/Weddings/WeddingsPage";
import NewsPage from "@/pages/News/NewsPage";
import WebsitePagesPage from "@/pages/WebsitePages/WebsitePagesPage";
import SiteSettingsPage from "@/pages/SiteSettings/SiteSettingsPage";
import ProfilePage from "@/pages/Profile/ProfilePage";

export const adminRoutes = [
  {
    title: "",
    items: [{ title: "Overview", url: "overview", icon: LayoutDashboard, element: <OverviewPage /> }],
  },
  {
    title: "Guests",
    items: [
      { title: "Requests", url: "requests", icon: Inbox, element: <RequestsPage /> },
      { title: "Shabbat & GKDE", url: "experience-bookings", icon: CalendarCheck, element: <ExperienceBookingsPage /> },
      { title: "Members", url: "members", icon: UserRound, element: <MembersPage /> },
    ],
  },
  {
    title: "Passover",
    items: [
      { title: "Programs", url: "programs", icon: Sparkles, element: <ProgramsPage /> },
      { title: "Hotels & Rooms", url: "hotels", icon: Hotel, element: <HotelsPage /> },
      { title: "Talent", url: "talent", icon: MicVocal, element: <TalentPage /> },
    ],
  },
  {
    title: "Casa Nizuc",
    items: [
      { title: "Casa Nizuc Pages", url: "casa-nizuc", icon: Palmtree, element: <CasaNizucPage /> },
      { title: "Dining & Menus", url: "restaurants", icon: UtensilsCrossed, element: <RestaurantsPage /> },
      { title: "Pricing & Offer", url: "pricing", icon: BadgeDollarSign, element: <PricingPage /> },
      { title: "Weddings & Events", url: "weddings", icon: PartyPopper, element: <WeddingsPage /> },
      { title: "News Feed", url: "news", icon: Newspaper, element: <NewsPage /> },
    ],
  },
  {
    title: "Setup",
    items: [
      { title: "Website Pages", url: "website-pages", icon: FileText, element: <WebsitePagesPage /> },
      { title: "Site Settings", url: "site-settings", icon: Settings, element: <SiteSettingsPage /> },
    ],
  },
];

/** Opened from the user menu, not from the sidebar. */
export const accountRoutes = [{ title: "", items: [{ title: "My Profile", url: "profile", element: <ProfilePage /> }] }];
