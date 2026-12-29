import {
  MemberSite,
  MemberStatus,
  ExperienceBookingStatus,
  ExperiencePackage,
  PassoverProgramId,
  RequestKind,
  RequestStatus,
} from "@/types";

type TagTheme = "error" | "warning" | "success" | "blue" | "purple" | "orange";
type Labelled<T extends string> = Record<T, { label: string; theme: TagTheme }>;

export const programLabel: Record<PassoverProgramId, string> = {
  "diamond-club-reserve": "Diamond Club Reserve",
  guttaway: "Guettaway",
  blue: "Casa Nizuc by DCV",
};

export const requestKindLabel: Record<RequestKind, string> = {
  inquiry: "Inquiry",
  contact: "Contact message",
  proposal: "Casa Nizuc event request",
};

export const requestStatus: Labelled<RequestStatus> = {
  new: { label: "New", theme: "orange" },
  contacted: { label: "Contacted", theme: "blue" },
  quoted: { label: "Quoted", theme: "purple" },
  reserved: { label: "Reserved", theme: "success" },
  closed: { label: "Closed", theme: "warning" },
};

export const packageLabel: Record<ExperiencePackage, string> = { gkde: "GKDE", shabbat: "Shabbat" };

export const bookingStatus: Labelled<ExperienceBookingStatus> = {
  requested: { label: "Awaiting payment", theme: "orange" },
  processing: { label: "Processing", theme: "blue" },
  paid: { label: "Paid", theme: "success" },
  declined: { label: "Declined", theme: "error" },
  review: { label: "Needs review", theme: "purple" },
  cancelled: { label: "Cancelled", theme: "warning" },
};

export const memberStatus: Labelled<MemberStatus> = {
  active: { label: "Active", theme: "success" },
  blocked: { label: "Blocked", theme: "error" },
};

export const memberSiteLabel: Record<MemberSite, string> = {
  "diamond-club": "Diamond Club",
  guettaway: "Guettaway",
};
