const DetailField = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="min-w-0">
    <p className="text-xs text-secondbase-color">{label}</p>
    <div className="text-sm font-medium text-base-color mt-0.5 wrap-break-word">{value}</div>
  </div>
);

export default DetailField;
