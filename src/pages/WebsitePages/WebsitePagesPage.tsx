import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import ContentManager from "@/Components/Dashboard/Content/ContentManager";
import PageTexts from "@/Components/Dashboard/Content/PageTexts";

const TABS = [
  { value: "pages", label: "All pages" },
  { value: "home", label: "Home" },
  { value: "about", label: "About" },
  { value: "passover", label: "Passover Collection" },
];

const WebsitePagesPage = () => {
  const [tab, setTab] = useState(TABS[0].value);

  return (
    <PageWraper
      title="Website Pages"
      description="Titles, main photos and search engine text of every page. Hotel, Casa Nizuc and wedding texts are on their own pages"
    >
      <div className="max-w-full overflow-x-auto">
        <ReuseTabs options={TABS} value={tab} onChange={setTab} className="w-max border border-border bg-white" />
      </div>
      {tab === "pages" ? (
        <ContentManager collection="pages" title="Pages" />
      ) : (
        <PageTexts key={tab} scope={tab} title={`${TABS.find((t) => t.value === tab)?.label}: Page texts`} />
      )}
    </PageWraper>
  );
};

export default WebsitePagesPage;
