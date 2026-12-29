export interface ISiteSwitch {
  _id: string;
  title: string;
  description: string;
  path: string;
  isOn: boolean;
}

export interface IInboxRoute {
  _id: string;
  title: string;
  description: string;
  emails: string;
}

export type SiteDocumentStatus = "published" | "missing";

export interface ISiteDocument {
  _id: string;
  title: string;
  group: string;
  file: string;
  status: SiteDocumentStatus;
}

export interface ISiteSettings {
  switches: ISiteSwitch[];
  inboxes: IInboxRoute[];
  documents: ISiteDocument[];
}
