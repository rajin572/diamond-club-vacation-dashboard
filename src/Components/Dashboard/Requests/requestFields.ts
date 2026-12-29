import { IFormField, ISelectOption } from "@/types";

/** For a guest who called or wrote, so that every lead is in one list. */
export const requestFields = (aboutLabel: string, options: ISelectOption[]): IFormField[] => [
  { name: "experience", label: aboutLabel, type: "select", required: true, options },
  { name: "fullName", label: "Guest name", required: true },
  { name: "email", label: "Email", type: "email", required: true, half: true },
  { name: "phone", label: "Phone", required: true, half: true },
  { name: "message", label: "What they asked for", type: "textarea", required: true },
  { name: "notes", label: "Team notes", type: "textarea" },
];
