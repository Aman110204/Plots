import { enquiryStatusColor } from "@/lib/utils";
import type { EnquiryStatus } from "@/types";

export function EnquiryStatusBadge({ status }: { status: EnquiryStatus }) {
  const { bg, text } = enquiryStatusColor(status);

  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ background: bg, color: text, border: `1px solid ${text}22` }}
    >
      {status.replace("_", " ")}
    </span>
  );
}
