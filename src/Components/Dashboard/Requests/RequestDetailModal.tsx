import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
import { Button } from "@/Components/ui/button";
import { Label } from "@/Components/ui/label";
import { Textarea } from "@/Components/ui/textarea";
import DetailField from "@/Components/Dashboard/Shared/DetailField";
import { requestKindLabel, requestStatus } from "@/Components/Dashboard/Shared/labels";
import { IGuestRequest, RequestStatus } from "@/types";
import { formetDateAndTime } from "@/utils/dateFormet";

interface RequestDetailModalProps {
  open: boolean;
  onClose: () => void;
  request: IGuestRequest | null;
  onSave: (request: IGuestRequest, changes: { status: RequestStatus; notes: string }) => void;
}

const statusOptions = Object.entries(requestStatus).map(([value, { label }]) => ({ value, label }));

const RequestDetailModal = ({ open, onClose, request, onSave }: RequestDetailModalProps) => {
  const [status, setStatus] = useState<RequestStatus>("new");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!request) return;
    setStatus(request.status);
    setNotes(request.notes);
  }, [request]);

  if (!request) return null;

  return (
    <ReusableModal
      open={open}
      onOpenChange={(v) => !v && onClose()}
      title={request.fullName}
      description={`${requestKindLabel[request.kind]} ${request.requestCode}, received ${formetDateAndTime(request.createdAt)}`}
      maxWidth="sm:max-w-2xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="secondary" onClick={() => onSave(request, { status, notes })}>
            Save changes
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <a href={`mailto:${request.email}`}>
              <Mail /> {request.email}
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={`tel:${request.phone.replace(/[^+\d]/g, "")}`}>
              <Phone /> {request.phone}
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-lg bg-background-color p-4">
          <DetailField label="Experience" value={request.experience} />
          {request.hotel && <DetailField label="Hotel" value={request.hotel} />}
          <DetailField label="Emailed to" value={request.inbox} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-base-color mb-3">What the guest sent</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {request.fields.map((field) => (
              <div key={field.label} className={field.value.length > 40 ? "col-span-full" : undefined}>
                <DetailField label={field.label} value={field.value} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-4 border-t border-border pt-5">
          <div className="space-y-2">
            <Label>Status</Label>
            <ReuseFilterSelect options={statusOptions} value={status} onChange={(v) => setStatus(v as RequestStatus)} triggerClassName="w-full" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="request-notes">Team notes</Label>
            <Textarea
              id="request-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Only your team sees this"
              className="min-h-20"
            />
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default RequestDetailModal;
