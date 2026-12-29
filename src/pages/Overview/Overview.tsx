import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { ArrowRight, CreditCard, Inbox, Users } from "lucide-react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import GroupedBarChart from "@/Components/Charts/GroupedBarChart";
import StatCards from "@/Components/Dashboard/Shared/StatCards";
import SectionCard from "@/Components/Dashboard/Shared/SectionCard";
import { bookingStatus, packageLabel, requestKindLabel, requestStatus } from "@/Components/Dashboard/Shared/labels";
import { SAMPLE_OVERVIEW } from "@/data/sample/overview";
import { IExperienceBooking, IGuestRequest } from "@/types";
import { formatDateTime } from "@/utils/dateFormet";
import { money } from "@/utils/money";
// import { useGetDashboardOverviewQuery } from "@/redux/features/dashboard/dashboardApi";

const ViewAll = ({ to }: { to: string }) => (
  <Link to={to} className="flex items-center gap-1 text-sm font-medium text-secondary-color hover:underline">
    View all <ArrowRight className="size-3.5" />
  </Link>
);

const requestColumns: Column<IGuestRequest>[] = [
  {
    header: "Guest",
    accessorKey: "fullName",
    render: (_, row) => (
      <div>
        <p className="font-medium text-base-color">{row.fullName}</p>
        <p className="text-xs text-secondbase-color">
          {requestKindLabel[row.kind]}, {formatDateTime(row.createdAt)}
        </p>
      </div>
    ),
  },
  { header: "About", accessorKey: "experience", render: (_, row) => row.hotel ?? row.experience },
  {
    header: "Status",
    accessorKey: "status",
    render: (_, row) => <Tag theme={requestStatus[row.status].theme}>{requestStatus[row.status].label}</Tag>,
  },
];

const bookingColumns: Column<IExperienceBooking>[] = [
  {
    header: "Guest",
    accessorKey: "name",
    render: (_, row) => (
      <div>
        <p className="font-medium text-base-color">{row.name}</p>
        <p className="text-xs text-secondbase-color">
          {packageLabel[row.pkg]}, {row.adults + row.kids + row.babies + row.infants} guests
        </p>
      </div>
    ),
  },
  { header: "Starts", accessorKey: "start", render: (value: string) => dayjs(value).format("ddd, MMM D") },
  { header: "Total", accessorKey: "total", render: (value: number) => <span className="font-medium">{money(value)}</span> },
  {
    header: "Status",
    accessorKey: "status",
    render: (_, row) => <Tag theme={bookingStatus[row.status].theme}>{bookingStatus[row.status].label}</Tag>,
  },
];

const OverviewPage = () => {
  const navigate = useNavigate();

  // TODO: wire to useGetDashboardOverviewQuery once the endpoint exists.
  // const { data, isFetching } = useGetDashboardOverviewQuery();
  // const overview = data?.data;
  const overview = SAMPLE_OVERVIEW;
  const { stats } = overview;
  const mostInterest = Math.max(...overview.interest.map((item) => item.count));

  return (
    <PageWraper title="Overview" description="Guest requests, Casa Nizuc bookings and what needs your attention">
      <StatCards
        cards={[
          { label: "New requests", value: String(stats.newRequests), hint: `${stats.callbacksWaiting} asked for a callback`, icon: Inbox },
          { label: "Awaiting payment", value: money(stats.awaitingPaymentTotal), hint: `${stats.awaitingPayment} Shabbat and GKDE bookings`, icon: CreditCard },
          { label: "Guests arriving", value: String(stats.guestsArriving), hint: "Shabbat and GKDE, next 14 days", icon: Users },
        ]}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <SectionCard title="Requests per week" description="All website forms, last 8 weeks">
          <GroupedBarChart
            data={overview.requestsPerWeek}
            xKey="week"
            height={270}
            caption="Requests per week"
            series={[{ key: "requests", label: "Requests", color: "#b88124" }]}
          />
        </SectionCard>

        <SectionCard title="Upcoming booking value" description="By start date, next 6 weeks">
          <GroupedBarChart
            data={overview.valuePerWeek}
            xKey="week"
            height={243}
            caption="Upcoming booking value per week"
            series={[
              { key: "gkde", label: "GKDE", color: "#b88124" },
              { key: "shabbat", label: "Shabbat", color: "#1b5e9b" },
            ]}
            formatValue={money}
            formatTick={(value) => (value >= 1000 ? `$${value / 1000}K` : `$${value}`)}
          />
        </SectionCard>

        <SectionCard title="What guests ask about" description="Requests by hotel or subject">
          <ul className="space-y-3.5">
            {overview.interest.map((item) => (
              <li key={item.label}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-base-color truncate">{item.label}</span>
                  <span className="font-semibold text-base-color">{item.count}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-muted">
                  <div className="h-full rounded-full bg-[#b88124]" style={{ width: `${(item.count / mostInterest) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <SectionCard title="Latest requests" actions={<ViewAll to="/admin/requests" />} flush>
          <ReusableTable data={overview.recentRequests} columns={requestColumns} onRowClick={(row) => navigate("/admin/requests", { state: { kind: row.kind } })} />
        </SectionCard>
        <SectionCard title="Next arrivals" actions={<ViewAll to="/admin/experience-bookings" />} flush>
          <ReusableTable
            data={overview.upcomingBookings}
            columns={bookingColumns}
            onRowClick={() => navigate("/admin/experience-bookings")}
          />
        </SectionCard>
      </div>
    </PageWraper>
  );
};

export default OverviewPage;
