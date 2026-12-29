import { useMemo, useState } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import { Button } from "@/Components/ui/button";
import ContentManager from "@/Components/Dashboard/Content/ContentManager";
import PageTexts, { IPageBlock } from "@/Components/Dashboard/Content/PageTexts";
import GalleryManager from "@/Components/Dashboard/Content/GalleryManager";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import { logos } from "@/Components/Dashboard/Content/collections";
import HotelCards from "@/Components/Dashboard/Shared/HotelCards";
import { hotelStore } from "@/data/sample/stores";
import { contentStores } from "@/data/site/contentStores";
import { ContentValues, IFormField } from "@/types";
// import { useGetHotelsQuery, useUpdateHotelMutation } from "@/redux/features/hotel/hotelApi";
// import { recordFormData } from "@/utils/recordFormData";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const TABS = [
  { value: "rooms", label: "Rooms & Suites" },
  { value: "dining", label: "Dining" },
  { value: "pools", label: "Pools & Beaches" },
  { value: "wellness", label: "Wellness" },
  { value: "spa", label: "Spa" },
  { value: "gallery", label: "Gallery" },
  { value: "sections", label: "Hotel page" },
] as const;
type Tab = (typeof TABS)[number]["value"];

/** The headings and cards of a hotel's page, in the order of the website. */
const PAGE_BLOCKS: IPageBlock[] = [
  { heading: "Heading over the cards", topics: ["Rooms & Suites", "Pools & Beach", "Wellness & Fitness", "Spa", "Gallery"], columns: 5, isOnPage: true },
  { heading: "Dining", topics: ["Dining", "Kosher Supervision", "Chef"], columns: 2, wide: "Dining", isOnPage: true },
  { heading: "Heading over the program cards", topics: ["Entertainment", "Kids Program", "Scholars & Cantor"], columns: 3, isOnPage: true },
  { heading: "Local Attractions", topics: ["Local Attractions", "Beach Club", "La Aldea"], columns: 3, isOnPage: true },
  { heading: "Inside the pages these cards open", topics: ["Holiday Culinary Experiences", "Day Camp"], columns: 3 },
];

/** Lists that have their own photo gallery on the hotel page. */
const GALLERIES: Partial<Record<Tab, string>> = { dining: "Dining gallery", pools: "Pools gallery", wellness: "Wellness gallery", spa: "Spa gallery" };

const fields: IFormField[] = [
  { name: "name", label: "Hotel name", required: true },
  { name: "tagline", label: "Line under the name" },
  { name: "photos", label: "Main photo of the hotel page", type: "photos", maxPhotos: 1 },
  { name: "heroLogo", label: "Logo over the main photo", type: "photos", maxPhotos: 1, isLogo: true },
];

/** The card of a hotel is on the page of its program. */
const cardFields: IFormField[] = [
  { name: "cardTitle", label: "Card: name", required: true },
  { name: "cardPhotos", label: "Card: photo", type: "photos", maxPhotos: 1 },
  logos,
];

const HotelsPage = () => {
  // TODO: wire to the hotelApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetHotelsQuery();
  // const [updateHotel] = useUpdateHotelMutation();
  const hotels = hotelStore.useItems();
  const rooms = contentStores.rooms.useItems();
  const gallery = contentStores.gallery.useItems();
  const spa = contentStores.spa.useItems();
  const [hotelId, setHotelId] = useState(hotels[0]?._id);
  const [tab, setTab] = useState<Tab>("rooms");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const hotel = hotels.find((h) => h._id === hotelId) ?? hotels[0];
  // A program with one hotel has no page with cards: its link opens the hotel.
  const hasCard = hotels.some((other) => other._id !== hotel._id && other.programs.some((id) => hotel.programs.includes(id)));
  const values = useMemo<ContentValues>(() => {
    const { name, tagline, photos, heroLogo, cardTitle, cardPhotos, logos } = hotel;
    return { name, tagline, photos, heroLogo, cardTitle, cardPhotos, logos };
  }, [hotel]);

  const handleSave = (next: ContentValues) => {
    // const res = await tryCatchWrapper(
    //   updateHotel,
    //   { params: { id: hotel._id }, body: await recordFormData(next) },
    //   { toastLoadingMessage: "Saving..." }
    // );
    // if (!res?.success) return;
    hotelStore.update(hotel._id, {
      name: String(next.name),
      tagline: String(next.tagline),
      photos: next.photos as string[],
      heroLogo: next.heroLogo as string[],
      ...(hasCard && { cardTitle: String(next.cardTitle), cardPhotos: next.cardPhotos as string[], logos: next.logos as string[] }),
    });
    toast.success("Hotel saved");
    setIsFormOpen(false);
  };

  return (
    <PageWraper title="Hotels & Rooms" description="The five hotels of the Passover programs. Casa Nizuc's rooms are also used on its year-round pages">
      <HotelCards
        hotels={hotels}
        value={hotel._id}
        onChange={setHotelId}
        countText={(id) => `${rooms.filter((room) => room.scope === id).length} rooms`}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-full overflow-x-auto">
          <ReuseTabs options={[...TABS]} value={tab} onChange={(value) => setTab(value as Tab)} className="w-max border border-border bg-white" />
        </div>
        <Button variant="outline" onClick={() => setIsFormOpen(true)}>
          <Pencil /> Edit hotel
        </Button>
      </div>

      {tab === "gallery" ? (
        <GalleryManager key={hotel._id} scope={hotel._id} title={`${hotel.name}: Gallery`} />
      ) : tab === "sections" ? (
        <PageTexts
          key={hotel._id}
          scope={hotel._id}
          title={`${hotel.name}: Hotel page`}
          description="Arranged like the hotel's page on the website. Only for this hotel"
          blocks={PAGE_BLOCKS}
          photos={{
            Dining: gallery.find((item) => item.scope === `${hotel._id}-dining`)?.values.photos?.[0],
            Spa: spa.find((item) => item.scope === hotel._id)?.values.photos?.[0],
          }}
        />
      ) : (
        <ContentManager
          key={`${hotel._id}-${tab}`}
          collection={tab}
          scope={hotel._id}
          title={`${hotel.name}: ${TABS.find((t) => t.value === tab)?.label}`}
        />
      )}
      {GALLERIES[tab] && (
        <GalleryManager key={`${hotel._id}-${tab}-photos`} scope={`${hotel._id}-${tab}`} title={`${hotel.name}: ${GALLERIES[tab]}`} />
      )}

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={`Edit ${hotel.name}`}
        fields={hasCard ? [...fields, ...cardFields] : fields}
        values={values}
        submitLabel="Save changes"
        onSave={handleSave}
      />
    </PageWraper>
  );
};

export default HotelsPage;
