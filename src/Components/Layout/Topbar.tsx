import { useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { Bell, CreditCard, ExternalLink, Inbox, LucideIcon, Tag as TagIcon } from "lucide-react";
import { SidebarTrigger } from "../ui/sidebar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { SAMPLE_OVERVIEW } from "@/data/sample/overview";
import { SITE_PRICING } from "@/data/site/pricing";

interface INotification {
  title: string;
  body: string;
  to: string;
  icon: LucideIcon;
}

// TODO: replace with the notifications API once the endpoint exists.
const { stats } = SAMPLE_OVERVIEW;
const notifications: INotification[] = [
  { title: `${stats.newRequests} new requests`, body: `${stats.callbacksWaiting} asked for a callback.`, to: "/admin/requests", icon: Inbox },
  { title: "A payment needs review", body: "Check it before the guest pays again.", to: "/admin/experience-bookings", icon: CreditCard },
  { title: "Soft opening offer", body: `Runs through ${dayjs(SITE_PRICING.offer.validThrough).format("MMMM D, YYYY")}.`, to: "/admin/pricing", icon: TagIcon },
];

const Topbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between w-full gap-3">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
          Design preview: guests and bookings are sample data
        </span>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://dcvacations.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-secondary-color hover:underline"
        >
          View website <ExternalLink className="size-3.5" />
        </a>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={`Notifications, ${notifications.length}`}
              className="relative flex size-9 items-center justify-center rounded-full border border-border bg-white hover:bg-muted transition-colors cursor-pointer"
            >
              <Bell className="size-4.5 text-base-color" />
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                {notifications.length}
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <p className="px-4 py-3 font-semibold text-base-color border-b border-border">Notifications</p>
            {notifications.map(({ title, body, to, icon: Icon }) => (
              <Link
                key={title}
                to={to}
                onClick={() => setOpen(false)}
                className="flex gap-3 px-4 py-3 hover:bg-muted transition-colors"
              >
                <Icon className="size-4 shrink-0 mt-0.5 text-third-color" />
                <span>
                  <span className="block text-sm font-medium text-base-color">{title}</span>
                  <span className="block text-xs text-secondbase-color">{body}</span>
                </span>
              </Link>
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default Topbar;
