import dayjs from "dayjs";
import { Mail } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import DetailField from "@/Components/Dashboard/Shared/DetailField";
import Notice from "@/Components/Dashboard/Shared/Notice";
import QuoteLines from "./QuoteLines";
import { bookingStatus, packageLabel } from "@/Components/Dashboard/Shared/labels";
import { ExperienceBookingStatus, IExperienceBooking } from "@/types";

interface ExperienceBookingModalProps {
  open: boolean;
  onClose: () => void;
  booking: IExperienceBooking | null;
  onStatusChange: (booking: IExperienceBooking, status: ExperienceBookingStatus) => void;
  onCancelBooking: (booking: IExperienceBooking) => void;
}

const niceDate = (value: string) => dayjs(value).format("ddd, MMM D, YYYY");

const ExperienceBookingModal = ({ open, onClose, booking, onStatusChange, onCancelBooking }: ExperienceBookingModalProps) => {
  if (!booking) return null;
  const { status } = booking;
  const isOpen = status === "requested" || status === "review" || status === "declined";

  return (
    <ReusableModal
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={booking.name}
      description={`${packageLabel[booking.pkg]} booking ${booking.reference}`}
      maxWidth="sm:max-w-2xl"
      footer={
        <>
          <Button variant="outline" asChild>
            <a href={`mailto:${booking.email}?subject=${encodeURIComponent(`Your booking ${booking.reference}`)}`}>
              <Mail /> Email guest
            </a>
          </Button>
          {isOpen && (
            <Button variant="outline" className="text-destructive" onClick={() => onCancelBooking(booking)}>
              Cancel booking
            </Button>
          )}
          {status === "review" && (
            <Button variant="outline" onClick={() => onStatusChange(booking, "declined")}>
              Not charged
            </Button>
          )}
          {isOpen && (
            <Button variant="secondary" onClick={() => onStatusChange(booking, "paid")}>
              Mark as paid
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-5">
        {status === "review" && (
          <Notice tone="warning" title="The payment gateway gave no clear answer">
            Search for {booking.reference} in the Sola portal. If the card was charged, mark it as paid. If not, choose Not charged so the
            guest can pay again.
          </Notice>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <DetailField label="Status" value={<Tag theme={bookingStatus[status].theme}>{bookingStatus[status].label}</Tag>} />
          <DetailField label={booking.pkg === "gkde" ? "First dining day" : "Friday"} value={niceDate(booking.start)} />
          <DetailField label={booking.pkg === "gkde" ? "Ends (not included)" : "Ends"} value={niceDate(booking.end)} />
          <DetailField label="Email" value={booking.email} />
          <DetailField label="Phone" value={booking.phone || "Not provided"} />
          <DetailField label="Hotel confirmation number" value={booking.hotelConfirmation || "Not provided"} />
          <DetailField label="Booked on" value={niceDate(booking.bookedOn)} />
          {booking.cardLast4 && <DetailField label="Card" value={`Ending ${booking.cardLast4}`} />}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg bg-background-color p-4">
          <DetailField label="Adults (13+)" value={booking.adults} />
          <DetailField label="Children (4 to 12)" value={booking.kids} />
          <DetailField label="Young children (1 to 3)" value={booking.babies} />
          <DetailField label="Infants (under 1)" value={booking.infants} />
        </div>

        <QuoteLines pkg={booking.pkg} quote={booking} />
      </div>
    </ReusableModal>
  );
};

export default ExperienceBookingModal;
