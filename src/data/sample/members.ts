import dayjs from "dayjs";
import { IAdmin, IMember, MemberSite, MemberStatus } from "@/types";

// SAMPLE DATA: invented people on example.com, the same ones as in the sample requests.
const ago = (days: number) => dayjs().subtract(days, "day").toISOString();

const member = (
  id: number,
  fullName: string,
  phone: string,
  site: MemberSite,
  status: MemberStatus,
  created: number,
  lastLogin?: number
): IMember => {
  const username = fullName.toLowerCase().replace(/[^a-z]+/g, ".");
  return {
    _id: String(id),
    fullName,
    username,
    email: `${username}@example.com`,
    phone,
    site,
    status,
    createdAt: ago(created),
    lastLoginAt: lastLogin === undefined ? undefined : ago(lastLogin),
  };
};

export const SAMPLE_MEMBERS: IMember[] = [
  member(1, "Michael Placeholder", "+1 555-0109", "diamond-club", "active", 7, 1),
  member(2, "Chana Example", "+1 555-0112", "guettaway", "active", 14, 3),
  member(3, "Joseph Example", "+972 55-555-0117", "diamond-club", "active", 6, 5),
  member(4, "Benjamin Placeholder", "+1 555-0119", "diamond-club", "active", 38, 12),
  member(5, "Adam Sample", "+1 555-0121", "guettaway", "active", 50, 2),
  member(6, "Ariel Test", "+1 555-0135", "diamond-club", "blocked", 60, 30),
];

export const SAMPLE_ADMIN: IAdmin[] = [
  { _id: "1", fullName: "DCV Admin", email: "info@dcvacations.com", lastLoginAt: ago(0) },
];
