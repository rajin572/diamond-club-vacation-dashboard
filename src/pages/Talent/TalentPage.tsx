import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2, UserRound } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import { Switch } from "@/Components/ui/switch";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import { hotelIdsOf, hotelText } from "@/Components/Dashboard/Content/programFields";
import { fromTalentValues, talentCard, talentFields, toTalentValues } from "@/Components/Dashboard/Talent/talentFields";
import HotelCards from "@/Components/Dashboard/Shared/HotelCards";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { newId } from "@/data/sampleStore";
import { hotelStore, talentStore } from "@/data/sample/stores";
import { useProgramOptions } from "@/hooks/useProgramOptions";
import { ContentValues, ITalent } from "@/types";
// import {
//   useGetTalentQuery,
//   useCreateTalentMutation,
//   useUpdateTalentMutation,
//   useDeleteTalentMutation,
//   useUpdateTalentVisibilityMutation,
// } from "@/redux/features/talent/talentApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const TABS = [
  { value: "entertainer", label: "Entertainment", addLabel: "Add entertainment" },
  { value: "scholar", label: "Scholars & Cantor", addLabel: "Add scholar or cantor" },
];

const limit = 10;

const TalentPage = () => {
  const [search, setSearch] = useState("");
  const [hotelId, setHotelId] = useState("all");
  const [category, setCategory] = useState("entertainer");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<ITalent | null>(null);
  const [isHideOpen, setIsHideOpen] = useState(false);

  // TODO: wire to the talentApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetTalentQuery(
  //   {
  //     page: currentPage,
  //     limit,
  //     searchParams: search.length > 0 ? search : undefined,
  //     hotelId: hotelId === "all" ? undefined : hotelId,
  //     category,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const [createTalent] = useCreateTalentMutation();
  // const [updateTalent] = useUpdateTalentMutation();
  // const [deleteTalent] = useDeleteTalentMutation();
  // const [updateVisibility] = useUpdateTalentVisibilityMutation();
  const talent = talentStore.useItems();
  const programs = useProgramOptions();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const programKey = JSON.stringify(programs);
  const hotels = hotelStore.useItems();
  const tab = TABS.find((t) => t.value === category) ?? TABS[0];
  const isNew = !selected;
  // The open tab decides the list of a new entry, so only an edit asks for it.
  const fields = useMemo(
    () => talentFields(JSON.parse(programKey), hotels).filter((field) => !isNew || field.name !== "category"),
    [programKey, hotels, isNew]
  );
  const hotel = hotels.find((h) => h._id === hotelId);
  // A new entry starts with the program and hotels of the open card.
  const values = useMemo<ContentValues>(() => {
    if (selected) return toTalentValues(selected);
    return { card: "normal", ...(hotel && { programs: hotel.programs, hotelIds: hotelIdsOf(hotels, hotel.programs) }) };
  }, [selected, hotel, hotels]);
  const query = search.trim().toLowerCase();
  const here = talent.filter((t) => t.category === category && (hotelId === "all" || t.hotelIds.includes(hotelId)));
  const filtered = here.filter((t) => t.name.toLowerCase().includes(query));
  const rows = filtered.slice((currentPage - 1) * limit, currentPage * limit);
  const hidden = here.filter((t) => !t.isPublished).length;

  const openForm = (item: ITalent | null) => {
    setSelected(item);
    setIsFormOpen(true);
  };

  const handleSave = (formValues: ContentValues) => {
    const next = { category, ...formValues };
    // const body = await recordFormData(next);
    // const res = selected
    //   ? await tryCatchWrapper(updateTalent, { params: { id: selected._id }, body }, { toastLoadingMessage: "Saving..." })
    //   : await tryCatchWrapper(createTalent, { body }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    const changes = fromTalentValues(next, selected);
    if (selected) talentStore.update(selected._id, changes);
    else talentStore.addFirst({ _id: newId(), ...changes });
    toast.success(`${changes.name} ${selected ? "saved" : "added"}${selected ? "" : ", hidden for now"}`);
    setIsFormOpen(false);
  };

  const handleDelete = (item: ITalent) => {
    // const res = await tryCatchWrapper(deleteTalent, { params: { id: item._id } }, { toastLoadingMessage: "Deleting..." });
    // if (!res?.success) return;
    talentStore.remove(item._id);
    toast.success(`${item.name} deleted`);
    setIsDeleteOpen(false);
  };

  const setPublished = (item: ITalent, isPublished: boolean) => {
    // const res = await tryCatchWrapper(
    //   updateVisibility,
    //   { params: { id: item._id }, body: { isPublished } },
    //   { toastLoadingMessage: "Saving..." }
    // );
    // if (!res?.success) return;
    talentStore.update(item._id, { isPublished });
    toast.success(isPublished ? `${item.name} is shown on the website` : `${item.name} is hidden, the teaser is shown`);
    setIsHideOpen(false);
  };

  const handleToggle = (item: ITalent, isPublished: boolean) => {
    if (!isPublished) {
      setSelected(item);
      setIsHideOpen(true);
      return;
    }
    setPublished(item, true);
  };

  const columns: Column<ITalent>[] = [
    {
      header: "Name",
      accessorKey: "name",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          {row.photos[0] ? (
            <img src={row.photos[0]} alt="" loading="lazy" className="size-10 rounded-full object-cover" />
          ) : (
            <span className="flex size-10 items-center justify-center rounded-full bg-muted text-secondbase-color">
              <UserRound className="size-5" />
            </span>
          )}
          <div>
            <p className="font-medium text-base-color">{row.name}</p>
            {row.card !== "normal" && <p className="text-xs font-medium text-third-color">{talentCard[row.card]}</p>}
          </div>
        </div>
      ),
    },
    {
      header: "Programs and hotels",
      accessorKey: "programs",
      render: (_, row) => (
        <div className="max-w-64 whitespace-normal">
          <p>{programs.filter((p) => row.programs.some((id) => id === p.value)).map((p) => p.label).join(", ") || "No program"}</p>
          <p className="text-xs text-secondbase-color">{hotelText(hotels, row.programs, row.hotelIds)}</p>
        </div>
      ),
    },
    {
      header: "On the website",
      accessorKey: "isPublished",
      render: (_, row) => (
        <div className="flex items-center gap-2.5">
          <Switch
            checked={row.isPublished}
            onCheckedChange={(checked) => handleToggle(row, checked)}
            aria-label={`Show ${row.name} on the website`}
          />
          <span className="text-sm">{row.isPublished ? "Shown" : "Hidden"}</span>
        </div>
      ),
    },
    {
      header: "Action",
      accessorKey: "_id",
      render: (_, row) => (
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" onClick={() => openForm(row)}>
            <Pencil /> Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive"
            aria-label={`Delete ${row.name}`}
            title="Delete"
            onClick={() => {
              setSelected(row);
              setIsDeleteOpen(true);
            }}
          >
            <Trash2 />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <PageWraper
      title="Talent"
      description="Singers, performers and scholars of the Passover 2027 programs"
      actions={
        <Button variant="secondary" onClick={() => openForm(null)}>
          <Plus /> {tab.addLabel}
        </Button>
      }
    >
      <HotelCards
        hotels={hotels}
        value={hotelId}
        withAll
        onChange={(value) => {
          setHotelId(value);
          setCurrentPage(1);
        }}
        countText={(id) => `${talent.filter((t) => id === "all" || t.hotelIds.includes(id)).length} names`}
      />

      <div className="max-w-full overflow-x-auto">
        <ReuseTabs
          options={TABS}
          value={category}
          onChange={(value) => {
            setCategory(value);
            setCurrentPage(1);
          }}
          className="w-max border border-border bg-white"
        />
      </div>

      <SectionCard
        title={`${hotel?.name ?? "All hotels"}: ${tab.label}`}
        description={`${here.length} names: ${here.length - hidden} shown, ${hidden} hidden`}
        flush
        actions={
          <ReuseSearchInput className="w-56" placeholder="Search by name" setSearch={setSearch} setPage={setCurrentPage} />
        }
      >
        <ReusableTable
          data={rows}
          columns={columns}
          pagination={filtered.length > limit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={limit}
          total={filtered.length}
          emptyText="Nobody matches these filters"
        />
      </SectionCard>

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selected ? `Edit ${selected.name}` : tab.addLabel}
        description={selected ? undefined : `Goes to the ${tab.label} list.`}
        fields={fields}
        values={values}
        submitLabel={selected ? "Save changes" : tab.addLabel}
        onSave={handleSave}
      />

      <ConfirmModal<ITalent>
        open={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        currentRecord={selected}
        onConfirm={handleDelete}
        title={`Delete ${selected?.name}?`}
        description="To take the name off the website for now, hide it instead."
        confirmText="Delete"
      />

      <ConfirmModal<ITalent>
        open={isHideOpen}
        onCancel={() => setIsHideOpen(false)}
        currentRecord={selected}
        onConfirm={(item) => setPublished(item, false)}
        title={`Hide ${selected?.name}?`}
        description="The website shows a neutral teaser instead of the name and photo."
        confirmText="Hide"
        variant="warning"
      />
    </PageWraper>
  );
};

export default TalentPage;
