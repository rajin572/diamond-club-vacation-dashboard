import { useState } from "react";
import dayjs from "dayjs";
import { AlertTriangle, CheckCircle2, CreditCard, Download, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import { Button } from "@/Components/ui/button";
import RecordFormModal from "@/Components/Dashboard/Content/RecordFormModal";
import { bookingFields, emptyBooking, fromBookingValues, validateBooking } from "@/Components/Dashboard/ExperienceBookings/bookingFields";
import ExperienceBookingModal from "@/Components/Dashboard/ExperienceBookings/ExperienceBookingModal";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import StatCards from "@/Components/Dashboard/Shared/StatCards";
import { bookingStatus, packageLabel } from "@/Components/Dashboard/Shared/labels";
import { newId } from "@/data/sampleStore";
import { bookingStore, pricingStore } from "@/data/sample/stores";
import { ContentValues, ExperienceBookingStatus, ExperiencePackage, IExperienceBooking } from "@/types";
import { experienceQuote } from "@/utils/experienceQuote";
import { exportCsv } from "@/utils/exportCsv";
import { money } from "@/utils/money";
// import {
//   useGetExperienceBookingsQuery,
//   useCreateExperienceBookingMutation,
//   useUpdateExperienceBookingStatusMutation,
// } from "@/redux/features/experienceBooking/experienceBookingApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const PACKAGE_OPTIONS = [
  { label: "All packages", value: "all" },
  { label: "GKDE", value: "gkde" },
  { label: "Shabbat", value: "shabbat" },
];
const STATUS_OPTIONS = [
  { label: "All statuses", value: "all" },
  ...Object.entries(bookingStatus).map(([value, { label }]) => ({ value, label })),
];

const limit = 10;
const guestCount = (b: IExperienceBooking) => b.adults + b.kids + b.babies + b.infants;
const total = (list: IExperienceBooking[]) => list.reduce((sum, b) => sum + b.total, 0);

const ExperienceBookingsPage = () => {
  const [search, setSearch] = useState("");
  const [pkg, setPkg] = useState("all");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState<IExperienceBooking | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  // TODO: wire to the experienceBookingApi hooks once the endpoints exist.
  // const { data, isFetching } = useGetExperienceBookingsQuery(
  //   {
  //     page: currentPage,
  //     limit,
  //     searchParams: search.length > 0 ? search : undefined,
  //     pkg: pkg === "all" ? undefined : pkg,
  //     status: status === "all" ? undefined : status,
  //   },
  //   { refetchOnMountOrArgChange: true }
  // );
  // const [createBooking] = useCreateExperienceBookingMutation();
  // const [updateStatus] = useUpdateExperienceBookingStatusMutation();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const bookings = bookingStore.useItems();
  const pricing = pricingStore.useItems()[0];
  const query = search.trim().toLowerCase();
  const filtered = bookings
    .filter(
      (b) =>
        (pkg === "all" || b.pkg === pkg) &&
        (status === "all" || b.status === status) &&
        `${b.name} ${b.email} ${b.reference} ${b.hotelConfirmation}`.toLowerCase().includes(query)
    )
    .sort((a, b) => a.start.localeCompare(b.start));
  const rows = filtered.slice((currentPage - 1) * limit, currentPage * limit);

  const withStatus = (value: ExperienceBookingStatus) => bookings.filter((b) => b.status === value);
  const active = bookings.filter((b) => b.status !== "cancelled" && b.status !== "declined");

  const changeStatus = (booking: IExperienceBooking, next: ExperienceBookingStatus, _reason?: string) => {
    // const res = await tryCatchWrapper(
    //   updateStatus,
    //   { params: { id: booking._id }, body: { status: next, reason: _reason } },
    //   { toastLoadingMessage: "Saving..." }
    // );
    // if (!res?.success) return;
    bookingStore.update(booking._id, { status: next });
    toast.success(`${booking.reference}: ${bookingStatus[next].label}`);
    setIsDetailOpen(false);
    setIsCancelOpen(false);
  };

  const handleCreate = (values: ContentValues) => {
    const { name, email, phone, hotelConfirmation, pkg: kind, start, end, ...guests } = fromBookingValues(values);
    // The API works out the price itself, from the same rules.
    // const res = await tryCatchWrapper(createBooking, { body: fromBookingValues(values) }, { toastLoadingMessage: "Saving..." });
    // if (!res?.success) return;
    const _id = newId();
    const bookedOn = dayjs().format("YYYY-MM-DD");
    const booking: IExperienceBooking = {
      _id,
      reference: `CN-${_id.slice(-4).toUpperCase()}${dayjs().format("mmss")}`,
      pkg: kind,
      status: "requested",
      start,
      end,
      bookedOn,
      ...guests,
      ...experienceQuote(kind, start, end, bookedOn, guests, pricing),
      name,
      email,
      phone,
      hotelConfirmation,
    };
    bookingStore.add(booking);
    toast.success(`Booking added: ${money(booking.total)}`);
    setIsFormOpen(false);
    setSelected(booking);
    setIsDetailOpen(true);
  };

  const handleExport = () =>
    exportCsv(
      "shabbat-gkde-bookings.csv",
      ["Reference", "Package", "Status", "Name", "Email", "Phone", "Start", "End", "Adults", "Children", "Young children", "Infants", "Hotel confirmation", "Total USD"],
      filtered.map((b) => [
        b.reference, packageLabel[b.pkg], bookingStatus[b.status].label, b.name, b.email, b.phone, b.start, b.end,
        b.adults, b.kids, b.babies, b.infants, b.hotelConfirmation, b.total,
      ])
    );

  const columns: Column<IExperienceBooking>[] = [
    {
      header: "Guest",
      accessorKey: "name",
      render: (_, row) => (
        <div>
          <p className="font-medium text-base-color">{row.name}</p>
          <p className="text-xs text-secondbase-color">{row.reference}</p>
        </div>
      ),
    },
    { header: "Package", accessorKey: "pkg", render: (value: ExperiencePackage) => packageLabel[value] },
    {
      header: "Dates",
      accessorKey: "start",
      render: (_, row) => `${dayjs(row.start).format("MMM D")} to ${dayjs(row.end).format("MMM D")}`,
    },
    { header: "Guests", accessorKey: "adults", render: (_, row) => guestCount(row) },
    { header: "Hotel no.", accessorKey: "hotelConfirmation", render: (value: string) => value || "Not provided" },
    { header: "Total", accessorKey: "total", render: (value: number) => <span className="font-medium tabular-nums">{money(value)}</span> },
    {
      header: "Status",
      accessorKey: "status",
      render: (value: ExperienceBookingStatus) => <Tag theme={bookingStatus[value].theme}>{bookingStatus[value].label}</Tag>,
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
      title="Shabbat & GKDE"
      description="Experience bookings of the year-round Casa Nizuc"
      actions={
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={handleExport}>
            <Download /> Export
          </Button>
          <Button variant="secondary" onClick={() => setIsFormOpen(true)}>
            <Plus /> Add booking
          </Button>
        </div>
      }
    >
      <StatCards
        cards={[
          { label: "Awaiting payment", value: money(total(withStatus("requested"))), hint: `${withStatus("requested").length} bookings`, icon: CreditCard },
          { label: "Paid", value: money(total(withStatus("paid"))), hint: `${withStatus("paid").length} bookings`, icon: CheckCircle2 },
          { label: "Needs review", value: String(withStatus("review").length), hint: "Payment result unclear", icon: AlertTriangle },
          { label: "Guests booked", value: String(active.reduce((sum, b) => sum + guestCount(b), 0)), hint: "Without declined and cancelled", icon: Users },
        ]}
      />

      <SectionCard
        title={`${filtered.length} ${filtered.length === 1 ? "booking" : "bookings"}`}
        flush
        actions={
          <>
            <ReuseSearchInput className="w-72" placeholder="Name, reference or hotel number" setSearch={setSearch} setPage={setCurrentPage} />
            <ReuseFilterSelect
              options={PACKAGE_OPTIONS}
              value={pkg}
              onChange={(value) => {
                setPkg(value);
                setCurrentPage(1);
              }}
            />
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
          emptyText="No bookings match these filters"
        />
      </SectionCard>

      <ExperienceBookingModal
        open={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        booking={selected}
        onStatusChange={changeStatus}
        onCancelBooking={() => {
          setIsDetailOpen(false);
          setIsCancelOpen(true);
        }}
      />

      <RecordFormModal
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Add booking"
        description="For a guest who books by phone. The price follows Pricing & Offer."
        fields={bookingFields}
        values={emptyBooking}
        validate={validateBooking}
        submitLabel="Add booking"
        onSave={handleCreate}
      />

      <ConfirmModal<IExperienceBooking>
        open={isCancelOpen}
        onCancel={() => setIsCancelOpen(false)}
        currentRecord={selected}
        onConfirm={(booking, reason) => changeStatus(booking, "cancelled", reason)}
        title="Cancel this booking?"
        description={`${selected?.name}, ${selected?.reference}. Refunds are made in the payment portal, not here.`}
        confirmText="Cancel booking"
        cancelText="Keep booking"
        variant="danger"
        withReason
      />
    </PageWraper>
  );
};

export default ExperienceBookingsPage;
