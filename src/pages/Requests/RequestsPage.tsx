import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Download, PhoneCall, Plus } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ReuseTabs from "@/Components/ui/CustomUi/ReuseTabs";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import RequestDetailModal from "@/Components/Dashboard/Requests/RequestDetailModal";
import { requestFields } from "@/Components/Dashboard/Requests/requestFields";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { requestKindLabel, requestStatus } from "@/Components/Dashboard/Shared/labels";
import { newId } from "@/data/sampleStore";
import { requestStore } from "@/data/sample/stores";
import { contentStores } from "@/data/site/contentStores";
import { ContentValues, IGuestRequest, RequestKind, RequestStatus } from "@/types";
import { formatDateTime, formetDateAndTime } from "@/utils/dateFormet";
import { exportCsv } from "@/utils/exportCsv";
// import { useGetRequestsQuery, useCreateRequestMutation, useUpdateRequestMutation } from "@/redux/features/request/requestApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const STATUS_OPTIONS = [
  { label: "All statuses", value: "all" },
  ...Object.entries(requestStatus).map(([value, { label }]) => ({ value, label })),
];

const limit = 10;

/** One tab for each website form, with the page it is on. `about` is the first question when the office adds one. */
const FORMS: Record<RequestKind, { tab: string; add: string; about: string; source: string }> = {
  inquiry: {
    tab: "Inquiry",
    add: "Add inquiry",
    about: "Experience",
    source: "Guests who want to book a trip. From the Inquire page (/inquire)",
  },
  contact: {
    tab: "Contact Us messages",
    add: "Add contact message",
    about: "Contact page",
    source: "Questions from guests. From the Contact Us pages (/contact and /casa-nizuc/contact)",
  },
  proposal: {
    tab: "Casa Nizuc weddings & events",
    add: "Add Casa Nizuc event request",
    about: "Event type",
    source: "Guests who plan a wedding or event at Casa Nizuc. From the Weddings & Events page (/weddings-events)",
  },
};
const CONTACT_PAGES = ["Diamond Club Vacations", "Casa Nizuc by Diamond Club Vacations"];

const RequestsPage = () => {
  const [search, setSearch] = useState("");
  /** Set when another page opens a request: the list starts on its form. */
  const openedKind = (useLocation().state as { kind?: RequestKind } | null)?.kind;
  const [kind, setKind] = useState<RequestKind>(openedKind ?? "inquiry");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<IGuestRequest | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // TODO: wire to the requestApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetRequestsQuery(
  //   {
  //     page: currentPage,
  //     limit,
  //     searchParams: search.length > 0 ? search : undefined,
  //     kind,
  //     status: status === "all" ? undefined : status,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const [createRequest] = useCreateRequestMutation();
  // const [updateRequest] = useUpdateRequestMutation();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const requests = requestStore.useItems();
  const formOptions = contentStores["form-options"].useItems();
  const fields = useMemo(() => {
    const titles = (scope: string) => formOptions.filter((o) => o.scope === scope).map(({ values }) => String(values.title));
    // Written like the website's own emails: "Wedding · Casa Nizuc".
    const options: Record<RequestKind, string[]> = {
      inquiry: titles("experience"),
      contact: CONTACT_PAGES,
      proposal: titles("event").map((title) => `${title} · Casa Nizuc`),
    };
    return requestFields(FORMS[kind].about, options[kind].map((value) => ({ value, label: value })));
  }, [formOptions, kind]);
  const query = search.trim().toLowerCase();
  const filtered = requests.filter(
    (r) =>
      r.kind === kind &&
      (status === "all" || r.status === status) &&
      `${r.fullName} ${r.email} ${r.phone} ${r.requestCode} ${r.experience} ${r.hotel ?? ""}`.toLowerCase().includes(query)
  );
  const rows = filtered.slice((currentPage - 1) * limit, currentPage * limit);

  const tabs = (Object.keys(FORMS) as RequestKind[]).map((value) => ({
    value,
    label: FORMS[value].tab,
    badge: requests.filter((r) => r.kind === value && r.status === "new").length,
  }));
  const addLabel = FORMS[kind].add;

  const handleSave = (request: IGuestRequest, changes: { status: RequestStatus; notes: string }) => {
    // const res = await tryCatchWrapper(
    //   updateRequest,
    //   { params: { id: request._id }, body: changes },
    //   { toastLoadingMessage: "Saving..." }
    // );
    // if (res?.success) setIsDetailOpen(false);
    requestStore.update(request._id, changes);
    toast.success("Request updated");
    setIsDetailOpen(false);
  };

  const handleCreate = ({ experience, fullName, email, phone, message, notes }: ContentValues) => {
    // const res = await tryCatchWrapper(
    //   createRequest,
    //   { body: { kind, experience, fullName, email, phone, message, notes } },
    //   { toastLoadingMessage: "Saving..." }
    // );
    // if (!res?.success) return;
    const number = Math.max(1000, ...requests.map((r) => Number(r.requestCode.split("-")[1]))) + 1;
    requestStore.addFirst({
      _id: newId(),
      requestCode: `RQ-${number}`,
      kind,
      status: "new",
      fullName: String(fullName),
      email: String(email).toLowerCase(),
      phone: String(phone),
      experience: String(experience),
      inbox: "Not emailed: added by the team",
      wantsCallback: false,
      fields: [{ label: "Request", value: String(message) }],
      notes: String(notes),
      createdAt: new Date().toISOString(),
    });
    toast.success(`${requestKindLabel[kind]} added`);
    setIsFormOpen(false);
  };

  const handleExport = () =>
    exportCsv(
      `${kind}-requests.csv`,
      ["Request", "Type", "Status", "Name", "Email", "Phone", "Experience", "Hotel", "Received", "Details", "Notes"],
      filtered.map((r) => [
        r.requestCode,
        requestKindLabel[r.kind],
        requestStatus[r.status].label,
        r.fullName,
        r.email,
        r.phone,
        r.experience,
        r.hotel ?? "",
        formetDateAndTime(r.createdAt),
        r.fields.map((f) => `${f.label}: ${f.value}`).join("; "),
        r.notes,
      ])
    );

  const columns: Column<IGuestRequest>[] = [
    {
      header: "Guest",
      accessorKey: "fullName",
      render: (_, row) => (
        <div>
          <p className="font-medium text-base-color">{row.fullName}</p>
          <p className="text-xs text-secondbase-color">{row.email}</p>
        </div>
      ),
    },
    {
      header: "About",
      accessorKey: "experience",
      render: (_, row) => (
        <div>
          <p className="text-base-color">{row.hotel ?? row.experience}</p>
          {row.hotel && <p className="text-xs text-secondbase-color">{row.experience}</p>}
        </div>
      ),
    },
    {
      header: "Phone",
      accessorKey: "phone",
      render: (_, row) => (
        <div>
          <p>{row.phone}</p>
          {row.wantsCallback && (
            <p className="flex items-center gap-1 text-xs font-medium text-third-color">
              <PhoneCall className="size-3" /> Wants a callback
            </p>
          )}
        </div>
      ),
    },
    { header: "Received", accessorKey: "createdAt", render: (value: string) => formatDateTime(value) },
    {
      header: "Status",
      accessorKey: "status",
      render: (value: RequestStatus) => <Tag theme={requestStatus[value].theme}>{requestStatus[value].label}</Tag>,
    },
    {
      header: "Action",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSelected(row);
            setIsDetailOpen(true);
          }}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <PageWraper
      title="Requests"
      description="Every form sent from the website, and the calls you add yourself"
      actions={
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={handleExport}>
            <Download /> Export
          </Button>
          <Button variant="secondary" onClick={() => setIsFormOpen(true)}>
            <Plus /> {addLabel}
          </Button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <ReuseTabs
          options={tabs}
          value={kind}
          onChange={(value) => {
            setKind(value as RequestKind);
            setCurrentPage(1);
          }}
          className="w-max border border-border bg-white"
        />
      </div>

      <SectionCard
        title={`${FORMS[kind].tab}: ${filtered.length}`}
        description={FORMS[kind].source}
        flush
        actions={
          <>
            <ReuseSearchInput className="w-72" placeholder="Name, email, phone or hotel" setSearch={setSearch} setPage={setCurrentPage} />
            <ReuseFilterSelect
              options={STATUS_OPTIONS}
              value={status}
              onChange={(value) => {
                setStatus(value);
                setCurrentPage(1);
              }}
            />
          </>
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
          emptyText="No requests match these filters"
        />
      </SectionCard>

      <RequestDetailModal
        open={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        request={selected}
        onSave={handleSave}
      />

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={addLabel}
        description="For a guest who called or wrote to you."
        fields={fields}
        submitLabel={addLabel}
        onSave={handleCreate}
      />
    </PageWraper>
  );
};

export default RequestsPage;
