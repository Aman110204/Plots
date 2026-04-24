"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import toast from "react-hot-toast";
import { sendEnquiry } from "@/lib/services/enquiry";

interface Props {
  plotId: string;
  onSuccess?: () => void;
}

export function EnquiryForm({ plotId, onSuccess }: Props) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!message.trim()) return;

    setLoading(true);
    const res = await sendEnquiry({ plotId, message: message.trim() });
    setLoading(false);

    if (res.success) {
      toast.success("Enquiry sent successfully.");
      setMessage("");
      onSuccess?.();
      return;
    }

    toast.error(res.error ?? "Failed to send enquiry");
  }

  return (
    <form onSubmit={handleSubmit} className="app-shell-card p-5 sm:p-6">
      <div className="mb-4">
        <p className="section-kicker mb-2">Contact Seller</p>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Send an enquiry</h3>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Ask for availability, pricing clarity, or a callback from the team.
        </p>
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        placeholder="Write your message about this plot..."
        className="input-base mb-4 resize-none"
        required
      />

      <button type="submit" disabled={loading || !message.trim()} className="btn-primary w-full">
        {loading ? "Sending..." : <><Send size={14} /> Send Enquiry</>}
      </button>
    </form>
  );
}
