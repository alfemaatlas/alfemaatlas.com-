"use client";

import { useState } from "react";
import Select from "./Select";
import { Area, Consent, Field, SubmitRow, useEnquiry } from "./forms";

export default function DriverForm() {
  const [licence, setLicence] = useState("");
  const [exp, setExp] = useState("");
  const [rtw, setRtw] = useState("");
  const [tried, setTried] = useState(false);
  const { status, onSubmit } = useEnquiry("driver", () => (!licence || !exp || !rtw ? "Please answer the licence, experience and right to work questions." : null), () => { setLicence(""); setExp(""); setRtw(""); setTried(false); });
  return (
    <form
      noValidate
      onSubmit={(e) => { setTried(true); onSubmit(e); }}
      className="relative grid gap-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" required autoComplete="name" />
        <Field id="email" label="Email" type="email" required autoComplete="email" />
        <Field id="phone" label="Phone" type="tel" required autoComplete="tel" />
        <Field id="area" label="Where are you based?" required placeholder="Town or postcode area" />
        <Select id="licence" name="licence" label="Driving licence" value={licence} onChange={setLicence} required invalid={tried && !licence}
          options={[{ value: "full-uk", label: "Full UK" }, { value: "full-uk-c1", label: "Full UK + C1" }, { value: "other", label: "Other" }]} />
        <Select id="experience" name="experience" label="Van driving experience" value={exp} onChange={setExp} required invalid={tried && !exp}
          options={[{ value: "none", label: "None yet" }, { value: "under-1", label: "Under 1 year" }, { value: "1-3", label: "1 to 3 years" }, { value: "over-3", label: "Over 3 years" }]} />
      </div>
      <Select id="rtw" name="rightToWork" label="Do you have the right to work in the UK?" value={rtw} onChange={setRtw} required invalid={tried && !rtw}
        options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
      <Area id="notes" label="Anything else?" optional />
      <Consent id="d-consent" />
      <SubmitRow label="Register interest" status={status} />
    </form>
  );
}
