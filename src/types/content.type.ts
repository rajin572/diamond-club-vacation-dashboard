/** The text and photo fields of one content item, by field name. Lists hold one line or one photo address each. */
export type ContentValues = Record<string, string | string[]>;

/** One item of a website list, such as a room, a menu line or a question. */
export interface IContentItem {
  _id: string;
  /** What the item belongs to: a hotel, a restaurant, a page or a gallery. Empty when the list has no groups. */
  scope: string;
  isVisible: boolean;
  values: ContentValues;
}

export interface ISelectOption {
  value: string;
  label: string;
}

export type FormFieldType = "text" | "textarea" | "lines" | "number" | "email" | "url" | "date" | "select" | "multiselect" | "photos";

export interface IFormField {
  name: string;
  label: string;
  /** Starts a new part of the form, with this heading. */
  heading?: string;
  type?: FormFieldType;
  required?: boolean;
  description?: string;
  placeholder?: string;
  options?: ISelectOption[] | ((values: ContentValues) => ISelectOption[]);
  /** Shares a row with the next field on wide screens. */
  half?: boolean;
  /** Also shown as a column of the list. */
  column?: boolean;
  maxPhotos?: number;
  /** Light logos: shown whole, on a dark background. */
  isLogo?: boolean;
  /** For a multiselect: other fields that follow the new choice. */
  onPick?: (picked: string[], before: string[], values: ContentValues) => ContentValues;
}

export interface IContentCollection {
  id: string;
  title: string;
  /** One item, in lower case: "room". */
  itemName: string;
  description?: string;
  /** The website address where the list is shown. */
  path?: string;
  /** The website's code decides which items exist: they can be edited, not added, moved, hidden or deleted. */
  isFixed?: boolean;
  /** The add form asks for programs and hotels. Every chosen hotel gets its own item. */
  isPerHotel?: boolean;
  /** A rule of the website across fields or the other items of the same hotels. Returns the field to mark and the message. */
  validate?: (values: ContentValues, others: IContentItem[]) => { field: string; message: string } | null;
  fields: IFormField[];
}
