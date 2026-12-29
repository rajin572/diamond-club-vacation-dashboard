import { useMemo, useState } from "react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import MemberModal from "@/Components/Dashboard/Members/MemberModal";
import Notice from "@/Components/Dashboard/Shared/Notice";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { memberSiteLabel, memberStatus } from "@/Components/Dashboard/Shared/labels";
import { memberStore } from "@/data/sample/stores";
import { ContentValues, IFormField, IMember, MemberSite, MemberStatus } from "@/types";
import { formatDate, formatDateTime } from "@/utils/dateFormet";
// import {
//   useGetMembersQuery,
//   useUpdateMemberMutation,
//   useSendMemberPasswordLinkMutation,
// } from "@/redux/features/member/memberApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const STATUS_OPTIONS = [
  { label: "All logins", value: "all" },
  ...Object.entries(memberStatus).map(([value, { label }]) => ({ value, label })),
];

const fields: IFormField[] = [
  { name: "fullName", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true, half: true },
  { name: "phone", label: "Phone", half: true },
  { name: "username", label: "Username", required: true, half: true, description: "The login page asks for it." },
  {
    name: "site",
    label: "Login page",
    type: "select",
    required: true,
    half: true,
    description: "Decides the logo they see.",
    options: Object.entries(memberSiteLabel).map(([value, label]) => ({ value, label })),
  },
];

const limit = 10;

const MembersPage = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isBlockOpen, setIsBlockOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // TODO: wire to the memberApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetMembersQuery(
  //   {
  //     page: currentPage,
  //     limit,
  //     searchParams: search.length > 0 ? search : undefined,
  //     status: status === "all" ? undefined : status,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const [updateMember] = useUpdateMemberMutation();
  // const [sendPasswordLink] = useSendMemberPasswordLinkMutation();
  const members = memberStore.useItems();
  const selected = members.find((m) => m._id === selectedId) ?? null;
  const query = search.trim().toLowerCase();
  const filtered = members.filter(
    (m) => (status === "all" || m.status === status) && `${m.fullName} ${m.username} ${m.email} ${m.phone}`.toLowerCase().includes(query)
  );
  const rows = filtered.slice((currentPage - 1) * limit, currentPage * limit);

  const values = useMemo<ContentValues | undefined>(() => {
    if (!selected) return undefined;
    const { fullName, email, phone, username, site } = selected;
    return { fullName, email, phone, username, site };
  }, [selected]);
  const validate = useMemo(
    () => (next: ContentValues) => {
      const others = members.filter((m) => m._id !== selectedId);
      const same = (a: string, b: unknown) => a.toLowerCase() === String(b).trim().toLowerCase();
      if (/\s/.test(String(next.username).trim())) return { field: "username", message: "No spaces" };
      if (others.some((m) => same(m.email, next.email))) return { field: "email", message: "This email already has a login" };
      if (others.some((m) => same(m.username, next.username))) return { field: "username", message: "This username is taken" };
      return null;
    },
    [members, selectedId]
  );

  const handleSave = (next: ContentValues) => {
    if (!selected) return;
    const changes = {
      fullName: String(next.fullName),
      email: String(next.email).toLowerCase(),
      phone: String(next.phone),
      username: String(next.username),
      site: next.site as MemberSite,
    };
    // const res = await tryCatchWrapper(updateMember, { params: { id: selected._id }, body: changes }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    memberStore.update(selected._id, changes);
    toast.success("Member saved");
    setIsFormOpen(false);
  };

  const handleSendLink = () => {
    // await tryCatchWrapper(sendPasswordLink, { params: { id: selected?._id } }, { toastLoadingMessage: "Sending..." });
    toast.info("Preview only: no email was sent");
  };

  const handleBlock = (item: IMember) => {
    const next: MemberStatus = item.status === "blocked" ? "active" : "blocked";
    // const res = await tryCatchWrapper(updateMember, { params: { id: item._id }, body: { status: next } });
    // if (!res?.success) return;
    memberStore.update(item._id, { status: next });
    toast.success(next === "blocked" ? `${item.fullName} can no longer log in` : `${item.fullName} can log in again`);
    setIsBlockOpen(false);
  };

  const columns: Column<IMember>[] = [
    {
      header: "Name",
      accessorKey: "fullName",
      render: (_, row) => (
        <div>
          <p className="font-medium text-base-color">{row.fullName}</p>
          <p className="text-xs text-secondbase-color">{row.email}</p>
        </div>
      ),
    },
    { header: "Username", accessorKey: "username" },
    { header: "Login page", accessorKey: "site", render: (value: MemberSite) => memberSiteLabel[value] },
    { header: "Signed up", accessorKey: "createdAt", render: (value: string) => formatDate(value) },
    { header: "Last login", accessorKey: "lastLoginAt", render: (value?: string) => (value ? formatDateTime(value) : "Never") },
    {
      header: "Login",
      accessorKey: "status",
      render: (value: MemberStatus) => <Tag theme={memberStatus[value].theme}>{memberStatus[value].label}</Tag>,
    },
    {
      header: "Action",
      accessorKey: "_id",
      render: (_, row) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSelectedId(row._id);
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
      title="Members"
      description="Guests who signed up on the website"
    >
      <Notice title="Guests cannot sign up yet">
        The website's login page says "Member login is coming soon". When sign-up is built, each guest who signs up appears here.
      </Notice>

      <SectionCard
        title={`${filtered.length} ${filtered.length === 1 ? "member" : "members"}`}
        flush
        actions={
          <>
            <ReuseSearchInput className="w-64" placeholder="Name, username or email" setSearch={setSearch} setPage={setCurrentPage} />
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
          emptyText="No members match these filters"
        />
      </SectionCard>

      <MemberModal
        open={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        member={selected}
        onEdit={() => {
          setIsDetailOpen(false);
          setIsFormOpen(true);
        }}
        onSendLink={handleSendLink}
        onBlock={() => {
          setIsDetailOpen(false);
          if (selected?.status === "blocked") handleBlock(selected);
          else setIsBlockOpen(true);
        }}
      />

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Edit member"
        fields={fields}
        values={values}
        validate={validate}
        submitLabel="Save changes"
        onSave={handleSave}
      />

      <ConfirmModal<IMember>
        open={isBlockOpen}
        onCancel={() => setIsBlockOpen(false)}
        currentRecord={selected}
        onConfirm={handleBlock}
        title={`Block ${selected?.fullName}?`}
        description="They can no longer log in. Their requests and bookings stay as they are."
        confirmText="Block login"
      />
    </PageWraper>
  );
};

export default MembersPage;
