export const exportCsv = (fileName: string, header: string[], rows: (string | number)[][]) => {
  const csv = [header, ...rows]
    // A leading = + - @ would be run as a formula by Excel, and these values come from public forms.
    .map((row) => row.map((cell) => `"${String(cell).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};
