"use client";

import Link from "next/link";
import { useState } from "react";

// Forms post to /api/enquiry on www.alfemaatlas.com, which saves them to the Smart TMS Enquiries page and emails an alert.
export const PREVIEW_FORMS = false;

export function Field({ id, label, optional, type = "text", required, placeholder, autoComplete }: { id: string; label: string; optional?: boolean; type?: string; required?: boolean; placeholder?: string; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <input id={id} name={id} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete} className="field" />
    </div>
  );
}

export function Area({ id, label, optional, required, placeholder }: { id: string; label: string; optional?: boolean; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <textarea id={id} name={id} required={required} placeholder={placeholder} className="field" />
    </div>
  );
}

export function Consent({ id }: { id: string }) {
  return (
    <>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-muted">
        <input id={id} name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-[#102040]" />
        <span>I agree to Alfema Atlas Ltd using these details to reply to me, as set out in the <Link href="/privacy" className="link !font-medium">privacy notice</Link>.</span>
      </label>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}

type Status = { kind: "idle" | "sending" | "ok" | "err"; text: string };

export function useEnquiry(kind: "contact" | "driver" | "quote", extraCheck?: () => string | null, onSuccess?: () => void) {
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const bad = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")).find((el) =>
      el instanceof HTMLInputElement && el.type === "checkbox" ? !el.checked : !el.value.trim() || (el.type === "email" && !el.checkValidity()),
    );
    if (bad) {
      const label = form.querySelector(`label[for="${bad.id}"]`)?.textContent?.replace(" (optional)", "");
      setStatus({ kind: "err", text: bad.type === "checkbox" ? "Please tick the box to agree to the privacy notice." : `Please fill in: ${label ?? "the required fields"}.` });
      bad.focus();
      return;
    }
    const extra = extraCheck?.();
    if (extra) { setStatus({ kind: "err", text: extra }); return; }
    const data: Record<string, string | boolean> = { kind, page: window.location.pathname };
    new FormData(form).forEach((v, k) => { data[k] = typeof v === "string" ? v : ""; });
    data.consent = true;
    setStatus({ kind: "sending", text: "Sending" });
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Sorry, that did not send. Please email support@alfemaatlas.com.");
      form.reset();
      onSuccess?.();
      setStatus({
        kind: "ok",
        text: kind === "driver" ? "Thank you. We have your details and will be in touch when a suitable role comes up." : `Thank you. Your message has been sent and we will reply by email${kind === "quote" ? " with a confirmed price." : "."}`,
      });
    } catch (err) {
      setStatus({ kind: "err", text: (err as Error).message });
    }
  };
  return { status, onSubmit, reset: () => setStatus({ kind: "idle", text: "" }) };
}

export function SubmitRow({ label, status }: { label: string; status: Status }) {
  return (
    <div className="grid gap-4">
      <div><button type="submit" disabled={status.kind === "sending"} className="btn btn-navy disabled:opacity-60">{status.kind === "sending" ? "Sending" : label}</button></div>
      <p role="status" aria-live="polite" className={`min-h-6 text-[15px] ${status.kind === "err" ? "text-[#b42318]" : status.kind === "ok" ? "text-[#17803d]" : "text-muted"}`}>
        {status.text}
        {status.kind === "ok" && PREVIEW_FORMS ? " (Preview build: the form works, but it is not connected to the Smart TMS yet.)" : ""}
      </p>
    </div>
  );
}
