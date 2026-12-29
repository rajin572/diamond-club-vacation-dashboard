import { ContentValues } from "@/types";

/**
 * Form values as multipart data. A photo added in the browser has a "blob:" address: it is sent as a file, and
 * its place in the list is marked with "upload:<number>", so the order of old and new photos is kept.
 */
export const recordFormData = async (values: ContentValues, extra: Record<string, unknown> = {}) => {
  const formData = new FormData();
  const data: ContentValues = {};
  let uploads = 0;
  for (const [name, value] of Object.entries(values)) {
    if (!Array.isArray(value)) {
      data[name] = value;
      continue;
    }
    const list: string[] = [];
    for (const entry of value) {
      if (!entry.startsWith("blob:")) {
        list.push(entry);
        continue;
      }
      const blob = await (await fetch(entry)).blob();
      formData.append("files", blob, `photo-${uploads}.${blob.type.split("/")[1] ?? "jpg"}`);
      list.push(`upload:${uploads++}`);
    }
    data[name] = list;
  }
  formData.append("data", JSON.stringify({ ...extra, values: data }));
  return formData;
};
