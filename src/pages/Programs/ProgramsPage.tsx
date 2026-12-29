import { useState } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import { Button } from "@/Components/ui/button";
import ContentManager from "@/Components/Dashboard/Content/ContentManager";
import PageTexts from "@/Components/Dashboard/Content/PageTexts";
import GalleryManager from "@/Components/Dashboard/Content/GalleryManager";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import { collections } from "@/Components/Dashboard/Content/collections";
import HotelCards from "@/Components/Dashboard/Shared/HotelCards";
import { hotelStore } from "@/data/sample/stores";
import { ContentCollectionId, contentStores } from "@/data/site/contentStores";
import { useProgramOptions } from "@/hooks/useProgramOptions";
import { ContentValues } from "@/types";
// import { useGetContentQuery, useUpdateContentMutation } from "@/redux/features/content/contentApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const TABS: { value: string; label: string; lists: ContentCollectionId[] }[] = [
  { value: "attractions", label: "Local attractions", lists: ["attractions"] },
  { value: "kids", label: "Kids & day camp", lists: ["kids-texts", "kids-programs", "kids-activities", "kids-ages", "kids-team"] },
  { value: "terms", label: "Terms", lists: ["terms"] },
  { value: "sections", label: "Program page", lists: [] },
];

const ProgramsPage = () => {
  // TODO: wire to the contentApi hooks once the endpoints exist.
  // const { data } = useGetContentQuery({ collection: "programs" });
  // const [updateContent] = useUpdateContentMutation();
  const hotels = hotelStore.useItems();
  const programs = contentStores.programs.useItems();
  const attractions = contentStores.attractions.useItems();
  const options = useProgramOptions();
  const [hotelId, setHotelId] = useState(hotels[0]?._id);
  const [tab, setTab] = useState(TABS[0].value);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const hotel = hotels.find((h) => h._id === hotelId) ?? hotels[0];
  const program = programs.find((item) => hotel.programs.some((id) => id === item._id)) ?? programs[0];
  const programName = options.find((option) => option.value === program._id)?.label;

  const handleSave = (values: ContentValues) => {
    // const res = await tryCatchWrapper(
    //   updateContent,
    //   { params: { collection: "programs", id: program._id }, body: await recordFormData(values) },
    //   { toastLoadingMessage: "Saving..." }
    // );
    // if (!res?.success) return;
    contentStores.programs.update(program._id, { values: { ...program.values, ...values } });
    toast.success(`${programName} saved`);
    setIsFormOpen(false);
  };

  return (
    <PageWraper title="Programs" description="Passover Collection 2027: program texts, attractions, kids program and terms of each hotel">
      <HotelCards
        hotels={hotels}
        value={hotel._id}
        onChange={setHotelId}
        countText={(id) => `${attractions.filter((item) => item.scope === id).length} attractions`}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-full overflow-x-auto">
          <ReuseTabs options={TABS} value={tab} onChange={setTab} className="w-max border border-border bg-white" />
        </div>
        <Button variant="outline" onClick={() => setIsFormOpen(true)}>
          <Pencil /> Edit {programName}
        </Button>
      </div>

      {TABS.find((t) => t.value === tab)?.lists.map((list) => (
        <ContentManager
          key={`${list}-${hotel._id}`}
          collection={list}
          scope={hotel._id}
          title={`${hotel.name}: ${collections[list].title}`}
        />
      ))}
      {tab === "kids" && (
        <GalleryManager key={`${hotel._id}-day-camp`} scope={`${hotel._id}-day-camp`} title={`${hotel.name}: Day camp gallery`} />
      )}
      {tab === "sections" && (
        <PageTexts
          key={program._id}
          scope={program._id}
          title={`${programName}: Program page`}
          description="The pages of the program itself. Its hotels share them"
        />
      )}

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={`Edit ${programName}`}
        fields={collections.programs.fields}
        values={program.values}
        submitLabel="Save changes"
        onSave={handleSave}
      />
    </PageWraper>
  );
};

export default ProgramsPage;
