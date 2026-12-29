import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import { Switch } from "@/Components/ui/switch";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { ContentCollectionId, contentStores } from "@/data/site/contentStores";
import { newId } from "@/data/sampleStore";
import { hotelStore } from "@/data/sample/stores";
import { useProgramOptions } from "@/hooks/useProgramOptions";
import { cn } from "@/lib/utils";
import { ContentValues, IContentItem, IFormField } from "@/types";
import RecordFormModal from "./RecordFormModal";
import { collections } from "./collections";
import { programFields } from "./programFields";
// import {
//   useGetContentQuery,
//   useCreateContentMutation,
//   useUpdateContentMutation,
//   useMoveContentMutation,
//   useDeleteContentMutation,
// } from "@/redux/features/content/contentApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

interface ContentManagerProps {
  collection: ContentCollectionId;
  /** The hotel, restaurant or page whose items are listed. */
  scope?: string;
  title?: string;
  /** Tabs or a filter, left of the search. */
  actions?: React.ReactNode;
}

const limit = 10;
const textOf = (value?: string | string[]) => (Array.isArray(value) ? value.join(", ") : (value ?? ""));

const ContentManager = ({ collection, scope = "", title, actions }: ContentManagerProps) => {
  const definition = collections[collection];
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<IContentItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // TODO: wire to the contentApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetContentQuery(
  //   { collection, scope: scope || undefined, page: currentPage, limit, searchParams: search.length > 0 ? search : undefined },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const [createContent] = useCreateContentMutation();
  // const [updateContent] = useUpdateContentMutation();
  // const [moveContent] = useMoveContentMutation();
  // const [deleteContent] = useDeleteContentMutation();
  const store = contentStores[collection];
  const allItems = store.useItems();
  const items = allItems.filter((item) => item.scope === scope);
  const query = search.trim().toLowerCase();
  const filtered = query ? items.filter((item) => Object.values(item.values).some((v) => textOf(v).toLowerCase().includes(query))) : items;
  const pages = Math.max(1, Math.ceil(filtered.length / limit));
  const page = Math.min(currentPage, pages);
  const rows = filtered.slice((page - 1) * limit, page * limit);

  useEffect(() => setCurrentPage(1), [collection, scope]);

  const hasPhotos = definition.fields.some((field) => field.type === "photos");
  const subtitle = definition.fields.find((field) => ["subtitle", "tagline", "description", "text", "answer", "seoTitle"].includes(field.name));

  const extraColumns = definition.fields.filter((field) => field.column);

  const hotels = hotelStore.useItems();
  const programKey = JSON.stringify(useProgramOptions());
  const fields = useMemo<IFormField[]>(() => {
    return definition.isPerHotel && !selected
      ? [...programFields(JSON.parse(programKey), hotels, "Each hotel gets its own copy, which you can change later without changing the others."), ...definition.fields]
      : definition.fields.filter((field) => !(selected?.values.titleIn && ["title", "photos"].includes(field.name)));
  }, [definition, selected, programKey, hotels]);
  const newValues = useMemo<ContentValues | undefined>(() => {
    const programs = hotels.find((h) => h._id === scope)?.programs;
    return definition.isPerHotel && programs ? { programs, hotelIds: [scope] } : undefined;
  }, [definition, scope, hotels]);

  const validate = useCallback(
    (values: ContentValues) => {
      const scopes = values.hotelIds ?? [scope];
      return definition.validate?.(values, allItems.filter((item) => item._id !== selected?._id && scopes.includes(item.scope))) ?? null;
    },
    [definition, allItems, selected, scope]
  );

  const openForm = (item: IContentItem | null) => {
    setSelected(item);
    setIsFormOpen(true);
  };

  const handleSave = ({ programs: _programs, hotelIds, ...values }: ContentValues) => {
    const scopes = Array.isArray(hotelIds) ? hotelIds : [scope];
    // if (selected) {
    //   const body = await recordFormData(values);
    //   const res = await tryCatchWrapper(updateContent, { params: { collection, id: selected._id }, body }, { toastLoadingMessage: "Saving..." });
    //   if (!res?.success) return;
    // }
    // for (const target of selected ? [] : scopes) {
    //   const body = await recordFormData(values, { scope: target });
    //   const res = await tryCatchWrapper(createContent, { params: { collection }, body }, { toastLoadingMessage: "Saving..." });
    //   if (!res?.success) return;
    // }
    const name = textOf(values.title ?? selected?.values.title);
    if (selected) store.update(selected._id, { values: { ...selected.values, ...values } });
    else {
      store.add(...scopes.map((target) => ({ _id: newId(), scope: target, isVisible: false, values })));
      setSearch("");
      setCurrentPage(Math.ceil((items.length + 1) / limit));
    }
    toast.success(selected ? `${name} saved` : `${name} added${scopes.length > 1 ? ` to ${scopes.length} hotels` : ""}. Switch it on to show it.`);
    setIsFormOpen(false);
  };

  const handleVisible = (item: IContentItem, isVisible: boolean) => {
    // const res = await tryCatchWrapper(updateContent, { params: { collection, id: item._id }, body: { isVisible } });
    // if (!res?.success) return;
    store.update(item._id, { isVisible });
    toast.success(`${textOf(item.values.title)} is ${isVisible ? "shown on" : "hidden from"} the website`);
  };

  const handleMove = (item: IContentItem, step: 1 | -1) => {
    const index = items.indexOf(item);
    // const res = await tryCatchWrapper(moveContent, { params: { collection, id: item._id }, body: { targetId: items[index + step]._id } });
    // if (!res?.success) return;
    store.move(item._id, items[index + step]._id);
  };

  const handleDelete = (item: IContentItem) => {
    // const res = await tryCatchWrapper(deleteContent, { params: { collection, id: item._id } }, { toastLoadingMessage: "Deleting..." });
    // if (!res?.success) return;
    store.remove(item._id);
    toast.success(`${textOf(item.values.title)} deleted`);
    setIsDeleteOpen(false);
  };

  const columns: Column<IContentItem>[] = [
    {
      header: "Name",
      accessorKey: "values",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          {hasPhotos &&
            (row.values.photos?.length ? (
              <img src={row.values.photos[0]} alt="" loading="lazy" className="h-12 w-18 shrink-0 rounded-md object-contain" />
            ) : (
              <span className="h-12 w-18 shrink-0 rounded-md bg-muted" />
            ))}
          <div className={cn("w-52", extraColumns.length < 3 && "sm:w-72 xl:w-88")}>
            <p className="font-medium text-base-color whitespace-normal">{textOf(row.values.title)}</p>
            {subtitle && <p className="text-xs text-secondbase-color truncate">{textOf(row.values[subtitle.name])}</p>}
          </div>
        </div>
      ),
    },
    ...extraColumns.map((field): Column<IContentItem> => ({
      header: field.label,
      accessorKey: "values",
      render: (_, row) => <span className="block max-w-52 truncate">{textOf(row.values[field.name]) || "Not set"}</span>,
    })),
    ...(definition.isFixed
      ? []
      : [
          {
            header: "On the website",
            accessorKey: "isVisible",
            render: (_, row) => (
              <Switch
                checked={row.isVisible}
                onCheckedChange={(v) => handleVisible(row, v)}
                aria-label={`Show ${textOf(row.values.title)} on the website`}
              />
            ),
          } satisfies Column<IContentItem>,
        ]),
    {
      header: "Action",
      accessorKey: "_id",
      render: (_, row) => {
        const name = textOf(row.values.title);
        const index = items.indexOf(row);
        return (
          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" onClick={() => openForm(row)}>
              <Pencil /> Edit
            </Button>
            {!definition.isFixed && (
              <>
                <Button variant="ghost" size="sm" aria-label={`Move ${name} up`} title="Move up" disabled={index === 0 || !!query} onClick={() => handleMove(row, -1)}>
                  <ArrowUp />
                </Button>
                <Button variant="ghost" size="sm" aria-label={`Move ${name} down`} title="Move down" disabled={index === items.length - 1 || !!query} onClick={() => handleMove(row, 1)}>
                  <ArrowDown />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  aria-label={`Delete ${name}`}
                  title="Delete"
                  onClick={() => {
                    setSelected(row);
                    setIsDeleteOpen(true);
                  }}
                >
                  <Trash2 />
                </Button>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <SectionCard
      title={title ?? definition.title}
      description={definition.description ?? `${items.filter((item) => item.isVisible).length} of ${items.length} shown on the website`}
      flush
      actions={
        <>
          {actions}
          {(items.length > 5 || query) && (
            <ReuseSearchInput key={`${collection}-${scope}`} className="w-52" placeholder="Search" setSearch={setSearch} setPage={setCurrentPage} />
          )}
          {!definition.isFixed && (
            <Button variant="secondary" onClick={() => openForm(null)}>
              <Plus /> Add {definition.itemName}
            </Button>
          )}
        </>
      }
    >
      <ReusableTable
        data={rows}
        columns={columns}
        pagination={filtered.length > limit}
        currentPage={page}
        setCurrentPage={setCurrentPage}
        limit={limit}
        total={filtered.length}
        emptyText={query ? "Nothing matches this search" : `Nothing here yet. Add the first ${definition.itemName}.`}
      />

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={`${selected ? "Edit" : "Add"} ${definition.itemName}`}
        description={selected?.values.titleIn ? `Its title and main photo are in ${selected.values.titleIn}` : undefined}
        fields={fields}
        values={selected?.values ?? newValues}
        submitLabel={selected ? "Save changes" : `Add ${definition.itemName}`}
        validate={validate}
        onSave={handleSave}
      />

      <ConfirmModal<IContentItem>
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        currentRecord={selected}
        onConfirm={handleDelete}
        title={`Delete ${textOf(selected?.values.title)}?`}
        description={
          definition.isPerHotel
            ? "It is deleted only from this hotel. To take it off the website for now, switch it off instead."
            : "To take it off the website for now, switch it off instead."
        }
        confirmText="Delete"
      />
    </SectionCard>
  );
};

export default ContentManager;
