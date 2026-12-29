import { useMemo, useState } from "react";
import { toast } from "sonner";
import { contentStores } from "@/data/site/contentStores";
import { ContentValues, IContentItem, IFormField } from "@/types";
import RecordFormModal from "./RecordFormModal";
import { collections } from "./collections";
// import { useGetContentQuery, useUpdateContentMutation } from "@/redux/features/content/contentApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const fieldName = (item: IContentItem, name: string) => `${item._id}/${name}`;

/** The texts of a page by topic, and the one form that edits a topic. Render `form` once. */
export const usePageTopics = (scope: string) => {
  // TODO: wire to the contentApi hooks once the endpoints exist.
  // const { data } = useGetContentQuery({ collection: "sections", scope });
  // const [updateContent] = useUpdateContentMutation();
  const sections = contentStores.sections.useItems();
  const [topic, setTopic] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const groups = useMemo(() => {
    const byTopic = new Map<string, IContentItem[]>();
    sections
      .filter((item) => item.scope === scope)
      .forEach((item) => byTopic.set(String(item.values.group), [...(byTopic.get(String(item.values.group)) ?? []), item]));
    return byTopic;
  }, [sections, scope]);
  const open = groups.get(topic);

  const fields = useMemo<IFormField[]>(
    () =>
      (open ?? []).flatMap((item) =>
        collections.sections.fields
          .filter((field) => field.name in item.values)
          .map((field, index) => ({
            ...field,
            name: fieldName(item, field.name),
            heading: index === 0 && open && open.length > 1 ? String(item.values.place) : undefined,
          }))
      ),
    [open]
  );
  const values = useMemo<ContentValues>(
    () => Object.fromEntries((open ?? []).flatMap((item) => Object.entries(item.values).map(([name, value]) => [fieldName(item, name), value]))),
    [open]
  );

  const openTopic = (name: string) => {
    setTopic(name);
    setIsFormOpen(true);
  };

  const handleSave = (next: ContentValues) => {
    open?.forEach((item) => {
      const own = Object.keys(item.values).filter((name) => fieldName(item, name) in next);
      const changes = Object.fromEntries(own.map((name) => [name, next[fieldName(item, name)]]));
      // const res = await tryCatchWrapper(updateContent, { params: { collection: "sections", id: item._id }, body: await recordFormData(changes) });
      // if (!res?.success) return;
      contentStores.sections.update(item._id, { values: { ...item.values, ...changes } });
    });
    toast.success(`${topic} saved`);
    setIsFormOpen(false);
  };

  const form = (
    <RecordFormModal
      open={isFormOpen}
      onClose={() => setIsFormOpen(false)}
      title={`Edit ${topic}`}
      description={open?.length === 1 && open[0].values.place ? String(open[0].values.place) : undefined}
      fields={fields}
      values={values}
      submitLabel="Save changes"
      onSave={handleSave}
    />
  );

  return { groups, openTopic, form };
};
