/** One website form each: /inquire, /contact, Weddings & Events proposal. */
export type RequestKind = "inquiry" | "contact" | "proposal";
export type RequestStatus = "new" | "contacted" | "quoted" | "reserved" | "closed";

export interface IRequestField {
  label: string;
  value: string;
}

export interface IGuestRequest {
  _id: string;
  requestCode: string;
  kind: RequestKind;
  status: RequestStatus;
  fullName: string;
  email: string;
  phone: string;
  /** What the request is about, in the website's own words. */
  experience: string;
  hotel?: string;
  /** The team inbox that also received it. */
  inbox: string;
  wantsCallback: boolean;
  fields: IRequestField[];
  notes: string;
  createdAt: string;
}
