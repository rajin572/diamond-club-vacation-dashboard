import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import GalleryManager from "@/Components/Dashboard/Content/GalleryManager";
import ContentManager from "@/Components/Dashboard/Content/ContentManager";
import PageTexts from "@/Components/Dashboard/Content/PageTexts";
import { ContentCollectionId } from "@/data/site/contentStores";

const TABS: { value: ContentCollectionId; label: string }[] = [
  { value: "wedding-venues", label: "Venues" },
  { value: "wedding-capacity", label: "Capacity chart" },
  { value: "wedding-dining", label: "Dining" },
  { value: "resort-levels", label: "Resort levels" },
  { value: "gallery", label: "Gallery" },
  { value: "sections", label: "Page texts" },
];

const WeddingsPage = () => {
  const [tab, setTab] = useState<ContentCollectionId>("wedding-venues");

  return (
    <PageWraper title="Weddings & Events" description="Content of the Weddings & Events page. Proposals arrive in Requests">
      <div className="max-w-full overflow-x-auto">
        <ReuseTabs
          options={TABS}
          value={tab}
          onChange={(value) => setTab(value as ContentCollectionId)}
          className="w-max border border-border bg-white"
        />
      </div>
      {tab === "gallery" ? (
        <GalleryManager scope="weddings" title="Celebration gallery" />
      ) : tab === "sections" ? (
        <PageTexts scope="weddings" title="Weddings & Events: Page texts" />
      ) : (
        <ContentManager key={tab} collection={tab} />
      )}
    </PageWraper>
  );
};

export default WeddingsPage;
