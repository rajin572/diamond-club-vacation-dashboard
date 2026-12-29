import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import { Button } from "@/Components/ui/button";
import { Switch } from "@/Components/ui/switch";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import { collections } from "@/Components/Dashboard/Content/collections";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { newId } from "@/data/sampleStore";
import { contentStores } from "@/data/site/contentStores";
import { cn } from "@/lib/utils";
import { ContentValues, IContentItem } from "@/types";
// import {
//   useGetContentQuery,
//   useCreateContentMutation,
//   useUpdateContentMutation,
//   useMoveContentMutation,
//   useDeleteContentMutation,
// } from "@/redux/features/content/contentApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

type MenuList = "menu-texts" | "menu-tabs" | "menu-headings" | "menus";

interface Target {
  list: MenuList;
  /** The restaurant, tab or heading it belongs to. */
  scope: string;
  item: IContentItem | null;
}

interface MenuEditorProps {
  /** The restaurant, or "shabbat". */
  scope: string;
  title: string;
}

interface ItemActionsProps {
  item: IContentItem;
  /** The list the item is ordered in. */
  siblings: IContentItem[];
  onVisible: (isVisible: boolean) => void;
  onMove: (step: 1 | -1) => void;
  onEdit: () => void;
  onDelete: () => void;
}

const nameOf = (item: IContentItem) => String(item.values.title);

const ItemActions = ({ item, siblings, onVisible, onMove, onEdit, onDelete }: ItemActionsProps) => {
  const name = nameOf(item);
  const index = siblings.indexOf(item);
  return (
    <div className="flex shrink-0 items-center">
      <Switch checked={item.isVisible} onCheckedChange={onVisible} aria-label={`Show ${name} on the website`} className="mr-2" />
      <Button variant="ghost" size="sm" aria-label={`Edit ${name}`} title="Edit" onClick={onEdit}>
        <Pencil />
      </Button>
      <Button variant="ghost" size="sm" aria-label={`Move ${name} up`} title="Move up" disabled={index === 0} onClick={() => onMove(-1)}>
        <ArrowUp />
      </Button>
      <Button variant="ghost" size="sm" aria-label={`Move ${name} down`} title="Move down" disabled={index === siblings.length - 1} onClick={() => onMove(1)}>
        <ArrowDown />
      </Button>
      <Button variant="ghost" size="sm" className="text-destructive" aria-label={`Delete ${name}`} title="Delete" onClick={onDelete}>
        <Trash2 />
      </Button>
    </div>
  );
};

/** A menu as the website's pop-up shows it: tabs, the headings of a tab, and the dishes under each heading. */
const MenuEditor = ({ scope, title }: MenuEditorProps) => {
  // TODO: wire to the contentApi hooks once the endpoints exist.
  // const { data: tabs } = useGetContentQuery({ collection: "menu-tabs", scope });
  // const { data: headings } = useGetContentQuery({ collection: "menu-headings", scope: tab?._id }, { skip: !tab });
  // const { data: dishes } = useGetContentQuery({ collection: "menus", limit: 100 });
  // const [createContent] = useCreateContentMutation();
  // const [updateContent] = useUpdateContentMutation();
  // const [moveContent] = useMoveContentMutation();
  // const [deleteContent] = useDeleteContentMutation();
  const texts = contentStores["menu-texts"].useItems().find((item) => item.scope === scope) ?? null;
  const allTabs = contentStores["menu-tabs"].useItems();
  const allHeadings = contentStores["menu-headings"].useItems();
  const allDishes = contentStores.menus.useItems();
  const [tabId, setTabId] = useState("");
  const [target, setTarget] = useState<Target | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const tabs = useMemo(() => allTabs.filter((item) => item.scope === scope), [allTabs, scope]);
  const tab = tabs.find((item) => item._id === tabId) ?? tabs[0];
  const headings = allHeadings.filter((item) => item.scope === tab?._id);
  const dishesOf = (headingId: string) => allDishes.filter((item) => item.scope === headingId);

  const itemName = target ? collections[target.list].itemName : "";
  const isTexts = target?.list === "menu-texts";

  const openForm = (next: Target) => {
    setTarget(next);
    setIsFormOpen(true);
  };

  const handleSave = (values: ContentValues) => {
    if (!target) return;
    const { list, item } = target;
    // const body = await recordFormData(values, item ? undefined : { scope: target.scope });
    // const res = item
    //   ? await tryCatchWrapper(updateContent, { params: { collection: list, id: item._id }, body }, { toastLoadingMessage: "Saving..." })
    //   : await tryCatchWrapper(createContent, { params: { collection: list }, body }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    if (item) contentStores[list].update(item._id, { values: { ...item.values, ...values } });
    else {
      const _id = newId();
      contentStores[list].add({ _id, scope: target.scope, isVisible: list === "menu-texts", values });
      if (list === "menu-tabs") setTabId(_id);
    }
    toast.success(item || isTexts ? `${values.title} saved` : `${values.title} added. Switch it on to show it.`);
    setIsFormOpen(false);
  };

  const handleDelete = () => {
    if (!target?.item) return;
    const { list, item } = target;
    // The server deletes what is under a tab or heading together with it.
    // const res = await tryCatchWrapper(deleteContent, { params: { collection: list, id: item._id } }, { toastLoadingMessage: "Deleting..." });
    // if (!res?.success) return;
    const under = list === "menu-tabs" ? allHeadings.filter((h) => h.scope === item._id) : list === "menu-headings" ? [item] : [];
    under.forEach((heading) => {
      dishesOf(heading._id).forEach((dish) => contentStores.menus.remove(dish._id));
      contentStores["menu-headings"].remove(heading._id);
    });
    if (list !== "menu-headings") contentStores[list].remove(item._id);
    toast.success(`${nameOf(item)} deleted`);
    setIsDeleteOpen(false);
  };

  const actionsOf = (list: MenuList, item: IContentItem, siblings: IContentItem[]) => (
    <ItemActions
      item={item}
      siblings={siblings}
      onVisible={(isVisible) => {
        // const res = await tryCatchWrapper(updateContent, { params: { collection: list, id: item._id }, body: { isVisible } });
        // if (!res?.success) return;
        contentStores[list].update(item._id, { isVisible });
        toast.success(`${nameOf(item)} is ${isVisible ? "shown on" : "hidden from"} the website`);
      }}
      onMove={(step) => {
        const targetId = siblings[siblings.indexOf(item) + step]._id;
        // const res = await tryCatchWrapper(moveContent, { params: { collection: list, id: item._id }, body: { targetId } });
        // if (!res?.success) return;
        contentStores[list].move(item._id, targetId);
      }}
      onEdit={() => openForm({ list, scope: item.scope, item })}
      onDelete={() => {
        setTarget({ list, scope: item.scope, item });
        setIsDeleteOpen(true);
      }}
    />
  );

  return (
    <SectionCard
      title={title}
      description="Arranged like the menu on the website. English and Spanish are in the same form"
      actions={
        <>
          <Button variant="outline" onClick={() => openForm({ list: "menu-texts", scope, item: texts })}>
            <Pencil /> Edit menu name and notes
          </Button>
          <Button variant="secondary" onClick={() => openForm({ list: "menu-tabs", scope, item: null })}>
            <Plus /> Add tab
          </Button>
        </>
      }
    >
      {!tab ? (
        <p className="py-8 text-center text-sm text-secondbase-color">No menu yet. Add the first tab, such as "To Begin".</p>
      ) : (
        <div className="space-y-5">
          <div className="max-w-full overflow-x-auto">
            <ReuseTabs options={tabs.map((item) => ({ value: item._id, label: nameOf(item) }))} value={tab._id} onChange={setTabId} className="w-max border border-border bg-white" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted px-4 py-2">
            <p className="text-sm text-secondbase-color">
              Tab: <span className="font-semibold text-base-color">{nameOf(tab)}</span>
              {tab.values.titleEs && ` · ${tab.values.titleEs}`}
            </p>
            {actionsOf("menu-tabs", tab, tabs)}
          </div>

          {headings.map((heading) => {
            const dishes = dishesOf(heading._id);
            return (
              <section key={heading._id} className="rounded-xl border border-border">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border p-4">
                  <div className={cn("min-w-0", !heading.isVisible && "opacity-50")}>
                    <h3 className="font-[Georgia,serif] text-xl text-base-color">{nameOf(heading)}</h3>
                    {heading.values.titleEs && <p className="text-xs text-secondbase-color">{heading.values.titleEs}</p>}
                    {heading.values.text && <p className="mt-2 text-sm text-base-color">{heading.values.text}</p>}
                  </div>
                  {actionsOf("menu-headings", heading, headings)}
                </div>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 px-4">
                  {dishes.map((dish) => (
                    <li key={dish._id} className="flex flex-wrap items-start justify-between gap-2 border-b border-border py-3">
                      <div className={cn("min-w-0 flex-1 basis-48", !dish.isVisible && "opacity-50")}>
                        <p className="text-sm font-medium text-base-color">
                          {nameOf(dish)}
                          {dish.values.price && <span className="ml-2 font-normal text-third-color">{dish.values.price}</span>}
                        </p>
                        {dish.values.text && <p className="text-xs text-secondbase-color">{dish.values.text}</p>}
                      </div>
                      {actionsOf("menus", dish, dishes)}
                    </li>
                  ))}
                </ul>
                <div className="p-4">
                  <Button variant="outline" size="sm" aria-label={`Add dish under ${nameOf(heading)}`} onClick={() => openForm({ list: "menus", scope: heading._id, item: null })}>
                    <Plus /> Add dish
                  </Button>
                </div>
              </section>
            );
          })}

          <Button variant="secondary" onClick={() => openForm({ list: "menu-headings", scope: tab._id, item: null })}>
            <Plus /> Add heading
          </Button>
        </div>
      )}

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={isTexts ? "Edit menu name and notes" : `${target?.item ? "Edit" : "Add"} ${itemName}`}
        fields={collections[target?.list ?? "menus"].fields}
        values={target?.item?.values}
        submitLabel={target?.item || isTexts ? "Save changes" : `Add ${itemName}`}
        onSave={handleSave}
      />

      <ConfirmModal<IContentItem>
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        currentRecord={target?.item ?? null}
        onConfirm={handleDelete}
        title={`Delete ${target?.item?.values.title}?`}
        description={
          target?.list === "menu-tabs"
            ? "Its headings and dishes are deleted too. To take it off the website for now, switch it off instead."
            : target?.list === "menu-headings"
              ? "Its dishes are deleted too. To take it off the website for now, switch it off instead."
              : "To take it off the website for now, switch it off instead."
        }
        confirmText="Delete"
      />
    </SectionCard>
  );
};

export default MenuEditor;
