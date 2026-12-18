"use client";

import { useEffect, useState } from "react";
import Select from "./Select";
import { Area, Consent, Field, SubmitRow, useEnquiry } from "./forms";

const topics = [
  { value: "quote", label: "A delivery quote" },
  { value: "regular", label: "Regular or contract work" },
  { value: "driver", label: "Driver jobs" },
  { value: "other", label: "Something else" },
];

export default function ContactForm({ initialTopic }: { initialTopic?: string }) {
  const [topic, setTopic] = useState(topics.some((t) => t.value === initialTopic) ? initialTopic! : "quote");
  // Links such as /contact?topic=regular preselect the topic (read in the browser, as pages are static).
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && topics.some((x) => x.value === t)) setTopic(t);
  }, []);
  const { status, onSubmit } = useEnquiry("contact");
  return (
    <form noValidate onSubmit={(e) => { onSubmit(e); }} className="relative grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" required autoComplete="name" />
        <Field id="company" label="Company" optional autoComplete="organization" />
        <Field id="email" label="Email" type="email" required autoComplete="email" />
        <Field id="phone" label="Phone" type="tel" optional autoComplete="tel" />
      </div>
      <Select id="topic" name="topic" label="What is it about?" value={topic} onChange={setTopic} options={topics} />
      <Area id="message" label="Message" required />
      <Consent id="c-consent" />
      <SubmitRow label="Send message" status={status} />
    </form>
  );
}
