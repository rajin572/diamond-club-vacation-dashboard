export type MemberStatus = "active" | "blocked";
/** The website whose login page and logo the member sees. */
export type MemberSite = "diamond-club" | "guettaway";

/** A guest who signed up on the website. */
export interface IMember {
  _id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  site: MemberSite;
  status: MemberStatus;
  createdAt: string;
  lastLoginAt?: string;
}

/** The account that signs in to this dashboard. */
export interface IAdmin {
  _id: string;
  fullName: string;
  email: string;
  lastLoginAt?: string;
}
