import { useRef, useState } from "react";
import { FileText, Upload } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Switch } from "@/Components/ui/switch";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import ContentManager from "@/Components/Dashboard/Content/ContentManager";
import { settingsStore } from "@/data/sample/stores";
import { IInboxRoute, ISiteDocument, ISiteSwitch, SiteDocumentStatus } from "@/types";
// import {
//   useGetSiteSettingsQuery,
//   useUpdateSiteSwitchMutation,
//   useUpdateInboxMutation,
//   useUploadSiteDocumentMutation,
// } from "@/redux/features/siteSettings/siteSettingsApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const TABS = [
  { label: "Pages", value: "pages" },
  { label: "Contact details", value: "contacts" },
  { label: "Inboxes", value: "inboxes" },
  { label: "Form choices", value: "forms" },
  { label: "Brochures", value: "documents" },
];

const FORM_LISTS = [
  { scope: "experience", title: "Experience" },
  { scope: "referral", title: "How did you hear about us" },
  { scope: "community", title: "Community style" },
  { scope: "event", title: "Event type" },
];

const documentStatus: Record<SiteDocumentStatus, { label: string; theme: "success" | "error" }> = {
  published: { label: "On the website", theme: "success" },
  missing: { label: "Missing", theme: "error" },
};

const isEmailList = (value: string) => value.split(",").every((email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()));

const InboxRow = ({ inbox, onSave }: { inbox: IInboxRoute; onSave: (inbox: IInboxRoute, emails: string) => void }) => {
  const [emails, setEmails] = useState(inbox.emails);
  const isValid = isEmailList(emails);
  return (
    <li className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_auto] gap-3 lg:gap-6 lg:items-center py-4">
      <Label htmlFor={`inbox-${inbox._id}`} className="block">
        <span className="block text-sm font-medium text-base-color">{inbox.title}</span>
        <span className="block text-sm font-normal text-secondbase-color mt-0.5">{inbox.description}</span>
      </Label>
      <div>
        <Input id={`inbox-${inbox._id}`} value={emails} onChange={(e) => setEmails(e.target.value)} aria-invalid={!isValid} />
        {!isValid && <p className="text-sm text-destructive mt-1">Enter valid addresses, separated by commas.</p>}
      </div>
      <Button variant="outline" disabled={!isValid || emails === inbox.emails} onClick={() => onSave(inbox, emails)}>
        Save
      </Button>
    </li>
  );
};

const SiteSettingsPage = () => {
  // TODO: wire to the siteSettingsApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetSiteSettingsQuery();
  // const [updateSwitch] = useUpdateSiteSwitchMutation();
  // const [updateInbox] = useUpdateInboxMutation();
  // const [uploadDocument] = useUploadSiteDocumentMutation();
  const settings = settingsStore.useItems()[0];
  const [tab, setTab] = useState("pages");
  const [selected, setSelected] = useState<ISiteSwitch | null>(null);
  const [isOffOpen, setIsOffOpen] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const uploadTarget = useRef<ISiteDocument | null>(null);

  const setSwitch = (item: ISiteSwitch, isOn: boolean) => {
    // const res = await tryCatchWrapper(updateSwitch, { params: { id: item._id }, body: { isOn } }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    settingsStore.update("settings", { switches: settings.switches.map((i) => (i._id === item._id ? { ...i, isOn } : i)) });
    toast.success(`${item.title} is ${isOn ? "on" : "off"}`);
    setIsOffOpen(false);
  };

  const saveInbox = (inbox: IInboxRoute, emails: string) => {
    // const res = await tryCatchWrapper(updateInbox, { params: { id: inbox._id }, body: { emails } }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    settingsStore.update("settings", { inboxes: settings.inboxes.map((i) => (i._id === inbox._id ? { ...i, emails } : i)) });
    toast.success(`${inbox.title} inbox saved`);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const target = uploadTarget.current;
    e.target.value = "";
    if (!file || !target) return;
    // const formData = new FormData();
    // formData.append("file", file);
    // const res = await tryCatchWrapper(uploadDocument, { params: { id: target._id }, body: formData }, { toastLoadingMessage: "Uploading..." });
    // if (!res?.success) return;
    settingsStore.update("settings", {
      documents: settings.documents.map((d) => (d._id === target._id ? { ...d, file: file.name, status: "published" } : d)),
    });
    toast.success(`${target.title} replaced`);
  };

  return (
    <PageWraper title="Site Settings" description="Page switches, contact details, inboxes, form choices and brochures">
      <div className="max-w-full overflow-x-auto">
        <ReuseTabs options={TABS} value={tab} onChange={setTab} className="w-max border border-border bg-white" />
      </div>

      {tab === "contacts" && <ContentManager collection="contacts" />}
      {tab === "forms" && FORM_LISTS.map((list) => <ContentManager key={list.scope} collection="form-options" {...list} />)}

      {tab === "pages" && (
        <SectionCard title="Pages and features" description="Turn parts of the website on or off">
          <ul className="divide-y divide-border">
            {settings.switches.map((item) => (
              <li key={item._id} className="flex items-center justify-between gap-6 py-4">
                <div>
                  <p className="text-sm font-medium text-base-color">{item.title}</p>
                  <p className="text-sm text-secondbase-color mt-0.5">{item.description}</p>
                  <p className="text-xs text-third-color mt-1">{item.path}</p>
                </div>
                <Switch
                  checked={item.isOn}
                  aria-label={item.title}
                  onCheckedChange={(isOn) => {
                    if (isOn) return setSwitch(item, true);
                    setSelected(item);
                    setIsOffOpen(true);
                  }}
                />
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      {tab === "inboxes" && (
        <SectionCard title="Where requests are emailed" description="Separate several addresses with commas">
          <ul className="divide-y divide-border">
            {settings.inboxes.map((inbox) => (
              <InboxRow key={inbox._id} inbox={inbox} onSave={saveInbox} />
            ))}
          </ul>
        </SectionCard>
      )}

      {tab === "documents" && (
        <SectionCard title="Brochures" description="The PDF files guests can open. Terms are in Programs">
          <input ref={fileInput} type="file" accept="application/pdf" className="hidden" onChange={handleUpload} />
          <ul className="divide-y divide-border">
            {settings.documents.map((doc) => (
              <li key={doc._id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="flex items-start gap-3 min-w-0">
                  <FileText className="size-5 shrink-0 text-third-color mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-base-color">{doc.title}</p>
                    <p className="text-xs text-secondbase-color mt-0.5 break-all">{doc.file}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Tag theme={documentStatus[doc.status].theme}>{documentStatus[doc.status].label}</Tag>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      uploadTarget.current = doc;
                      fileInput.current?.click();
                    }}
                  >
                    <Upload /> {doc.status === "missing" ? "Upload" : "Replace"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      <ConfirmModal<ISiteSwitch>
        open={isOffOpen}
        onCancel={() => setIsOffOpen(false)}
        currentRecord={selected}
        onConfirm={(item) => setSwitch(item, false)}
        title={`Turn off ${selected?.title}?`}
        description={selected?.description}
        confirmText="Turn off"
        variant="warning"
      />
    </PageWraper>
  );
};

export default SiteSettingsPage;
