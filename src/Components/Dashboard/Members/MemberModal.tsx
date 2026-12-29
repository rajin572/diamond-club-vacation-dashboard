import dayjs from "dayjs";
import { Link } from "react-router-dom";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import DetailField from "@/Components/Dashboard/Shared/DetailField";
import {
  bookingStatus,
  memberSiteLabel,
  memberStatus,
  packageLabel,
  requestKindLabel,
  requestStatus,
} from "@/Components/Dashboard/Shared/labels";
import { bookingStore, requestStore } from "@/data/sample/stores";
import { IMember } from "@/types";

interface MemberModalProps {
  open: boolean;
  onClose: () => void;
  member: IMember | null;
  onEdit: () => void;
  onSendLink: () => void;
  onBlock: () => void;
}

const niceDate = (value?: string) => (value ? dayjs(value).format("MMM D, YYYY") : "Never");

const MemberModal = ({ open, onClose, member, onEdit, onSendLink, onBlock }: MemberModalProps) => {
  const bookings = bookingStore.useItems();
  const requests = requestStore.useItems();
  if (!member) return null;

  const isTheirs = (item: { email: string }) => item.email === member.email;
  const history = [
    ...bookings.filter(isTheirs).map((b) => ({ id: b.reference, to: "/admin/experience-bookings", state: undefined, text: `${packageLabel[b.pkg]} booking ${b.reference}`, ...bookingStatus[b.status] })),
    ...requests.filter(isTheirs).map((r) => ({ id: r.requestCode, to: "/admin/requests", state: { kind: r.kind }, text: `${requestKindLabel[r.kind]} ${r.requestCode}`, ...requestStatus[r.status] })),
  ];

  return (
    <ReusableModal
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={member.fullName}
      description={`Member since ${niceDate(member.createdAt)}`}
      maxWidth="sm:max-w-2xl"
      footer={
        <>
          <Button variant="outline" className={member.status === "blocked" ? undefined : "text-destructive"} onClick={onBlock}>
            {member.status === "blocked" ? "Unblock" : "Block login"}
          </Button>
          {member.status !== "blocked" && (
            <Button variant="outline" onClick={onSendLink}>
              Send password link
            </Button>
          )}
          <Button variant="secondary" onClick={onEdit}>
            Edit
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <DetailField label="Login" value={<Tag theme={memberStatus[member.status].theme}>{memberStatus[member.status].label}</Tag>} />
          <DetailField label="Username" value={member.username} />
          <DetailField label="Login page" value={memberSiteLabel[member.site]} />
          <DetailField label="Email" value={member.email} />
          <DetailField label="Phone" value={member.phone || "Not provided"} />
          <DetailField label="Last login" value={niceDate(member.lastLoginAt)} />
        </div>

        <section>
          <h3 className="text-sm font-semibold text-base-color mb-3">Requests and bookings</h3>
          {history.length === 0 && <p className="text-sm text-secondbase-color">Nothing with this email address yet.</p>}
          {history.length > 0 && (
            <ul className="divide-y divide-border rounded-lg border border-border">
              {history.map((item) => (
                <li key={item.id}>
                  <Link to={item.to} state={item.state} className="flex items-center justify-between gap-3 px-4 py-3 text-sm hover:bg-muted">
                    <span className="text-base-color">{item.text}</span>
                    <Tag theme={item.theme}>{item.label}</Tag>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </ReusableModal>
  );
};

export default MemberModal;
