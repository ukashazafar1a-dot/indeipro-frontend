"use client";

import { useState } from "react";
import { IntakeField } from "./IntakeField";
import { GearSection } from "./GearSection";
import { GEAR_SECTIONS } from "@/lib/portal";
import { getApiUrl } from "@/lib/api";

type GearData = Record<string, Record<string, unknown>>;

function emptyGear(): GearData {
  const g: GearData = {};
  for (const s of GEAR_SECTIONS) g[s.key] = { brands: [] };
  return g;
}

type Fields = {
  fullName: string;
  dateOfBirth: string;
  homeAddress: string;
  mailingAddress: string;
  email: string;
  homePhone: string;
  cellPhone: string;
  socialHandles: string;
  accountantName: string;
  accountantPhoneEmail: string;
  financialAdvisorName: string;
  financialAdvisorPhoneEmail: string;
  pantSize: string;
  shirtSize: string;
  hatSize: string;
  shoeSize: string;
  dressSize: string;
  spouseName: string;
  spouseDob: string;
  spouseHomeAddress: string;
  spouseMailingAddress: string;
  spouseEmail: string;
  spouseHomePhone: string;
  spouseCellPhone: string;
  spouseSocialHandles: string;
  spousePantSize: string;
  spouseShirtSize: string;
  spouseHatSize: string;
  spouseShoeSize: string;
  spouseDressSize: string;
  childrenNames: string;
  childrenDob: string;
  childrenSocialHandles: string;
  childrenPantSize: string;
  childrenShirtSize: string;
  childrenHatSize: string;
  childrenShoeSize: string;
  childrenDressSize: string;
  petNames: string;
  petSocialHandles: string;
};

function emptyFields(): Fields {
  return {
    fullName: "",
    dateOfBirth: "",
    homeAddress: "",
    mailingAddress: "",
    email: "",
    homePhone: "",
    cellPhone: "",
    socialHandles: "",
    accountantName: "",
    accountantPhoneEmail: "",
    financialAdvisorName: "",
    financialAdvisorPhoneEmail: "",
    pantSize: "",
    shirtSize: "",
    hatSize: "",
    shoeSize: "",
    dressSize: "",
    spouseName: "",
    spouseDob: "",
    spouseHomeAddress: "",
    spouseMailingAddress: "",
    spouseEmail: "",
    spouseHomePhone: "",
    spouseCellPhone: "",
    spouseSocialHandles: "",
    spousePantSize: "",
    spouseShirtSize: "",
    spouseHatSize: "",
    spouseShoeSize: "",
    spouseDressSize: "",
    childrenNames: "",
    childrenDob: "",
    childrenSocialHandles: "",
    childrenPantSize: "",
    childrenShirtSize: "",
    childrenHatSize: "",
    childrenShoeSize: "",
    childrenDressSize: "",
    petNames: "",
    petSocialHandles: "",
  };
}

function f(label: string, key: keyof Fields, opts?: { type?: string; required?: boolean; placeholder?: string }) {
  return { label, key, ...opts };
}

const PLAYER_FIELDS = [
  f("Full Name", "fullName", { required: true }),
  f("Date of Birth", "dateOfBirth", { type: "date", required: true }),
  f("Home Address(es)", "homeAddress", { required: true, placeholder: "E.g. 42 Wallaby Way" }),
  f("Mailing Address", "mailingAddress"),
  f("Email Address", "email", { type: "email", required: true }),
  f("Home Phone", "homePhone"),
  f("Cell Phone", "cellPhone", { required: true, placeholder: "E.g. +1 300 400 5000" }),
  f("Social Media Handles (IG, FB, TT, YT, X)", "socialHandles"),
  f("Accountant Name", "accountantName"),
  f("Accountant Phone/Email", "accountantPhoneEmail"),
  f("Financial Advisor Name", "financialAdvisorName"),
  f("Financial Advisor Phone/Email", "financialAdvisorPhoneEmail"),
];

const SIZE_FIELDS: Array<{ label: string; key: keyof Fields }> = [
  { label: "Pant Size", key: "pantSize" },
  { label: "Shirt Size", key: "shirtSize" },
  { label: "Hat Size", key: "hatSize" },
  { label: "Shoe Size", key: "shoeSize" },
  { label: "Dress Size", key: "dressSize" },
];

const SPOUSE_FIELDS: Array<{ label: string; key: keyof Fields }> = [
  { label: "Spouse/Partner Name", key: "spouseName" },
  { label: "Date of Birth", key: "spouseDob" },
  { label: "Home Address(es)", key: "spouseHomeAddress" },
  { label: "Mailing Address", key: "spouseMailingAddress" },
  { label: "Email Address", key: "spouseEmail" },
  { label: "Home Phone", key: "spouseHomePhone" },
  { label: "Cell Phone", key: "spouseCellPhone" },
  { label: "Social Media Handles (IG, FB, TT, YT, X)", key: "spouseSocialHandles" },
  { label: "Pant Size", key: "spousePantSize" },
  { label: "Shirt Size", key: "spouseShirtSize" },
  { label: "Hat Size", key: "spouseHatSize" },
  { label: "Shoe Size", key: "spouseShoeSize" },
  { label: "Dress Size", key: "spouseDressSize" },
];

const CHILDREN_FIELDS: Array<{ label: string; key: keyof Fields }> = [
  { label: "Children Names", key: "childrenNames" },
  { label: "Date of Birth", key: "childrenDob" },
  { label: "Social Media Handles (IG, FB, TT, YT, X)", key: "childrenSocialHandles" },
  { label: "Pant Size", key: "childrenPantSize" },
  { label: "Shirt Size", key: "childrenShirtSize" },
  { label: "Hat Size", key: "childrenHatSize" },
  { label: "Shoe Size", key: "childrenShoeSize" },
  { label: "Dress Size", key: "childrenDressSize" },
];

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="mb-6 font-display text-xl font-semibold italic text-white/90">
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export function IntakeForm({ onLogout }: { onLogout: () => void }) {
  const [fields, setFields] = useState<Fields>(emptyFields());
  const [gear, setGear] = useState<GearData>(emptyGear());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function set(key: keyof Fields) {
    return (val: string) => setFields((f) => ({ ...f, [key]: val }));
  }

  function setGearSection(key: string, val: Record<string, unknown>) {
    setGear((g) => ({ ...g, [key]: val }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const payload = { ...fields, ...gear };
      const res = await fetch(`${getApiUrl()}/api/intake`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Submission failed");
      }
      setStatus("sent");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg bg-[#0d1b2a] p-10 text-center">
        <p className="font-display text-2xl font-bold text-gold">
          Form submitted!
        </p>
        <p className="mt-3 text-sm text-white/80">
          The IndiePro team will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-lg bg-[#0d1b2a] p-6 md:p-10"
    >
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold text-white md:text-4xl">
          Indie Pro Player Intake Form
        </h1>
        <button
          type="button"
          onClick={onLogout}
          className="text-xs font-semibold tracking-wide text-white/60 uppercase hover:text-white"
        >
          Log out
        </button>
      </div>

      <FormSection title="Player / Client">
        {PLAYER_FIELDS.map((fd) => (
          <IntakeField
            key={fd.key}
            label={fd.label}
            name={fd.key}
            type={fd.type}
            required={fd.required}
            placeholder={fd.placeholder}
            value={fields[fd.key]}
            onChange={set(fd.key)}
          />
        ))}
      </FormSection>

      <FormSection title="Sizing">
        {SIZE_FIELDS.map((fd) => (
          <IntakeField
            key={fd.key}
            label={fd.label}
            name={fd.key}
            value={fields[fd.key]}
            onChange={set(fd.key)}
          />
        ))}
      </FormSection>

      <FormSection title="Spouse / Partner">
        {SPOUSE_FIELDS.map((fd) => (
          <IntakeField
            key={fd.key}
            label={fd.label}
            name={fd.key}
            value={fields[fd.key]}
            onChange={set(fd.key)}
          />
        ))}
      </FormSection>

      <FormSection title="Children">
        {CHILDREN_FIELDS.map((fd) => (
          <IntakeField
            key={fd.key}
            label={fd.label}
            name={fd.key}
            value={fields[fd.key]}
            onChange={set(fd.key)}
          />
        ))}
      </FormSection>

      <div className="mb-10">
        <h2 className="mb-2 font-display text-xl font-semibold italic text-white/90">Pets</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <IntakeField label="Pet Names" name="petNames" value={fields.petNames} onChange={set("petNames")} />
          <IntakeField label="Social Media Handles (IG, FB, TT, YT, X)" name="petSocialHandles" value={fields.petSocialHandles} onChange={set("petSocialHandles")} />
        </div>
      </div>

      <div className="mb-10">
        <h2 className="mb-6 font-display text-xl font-semibold italic text-white/90">Gear</h2>
        {GEAR_SECTIONS.map((section) => (
          <GearSection
            key={section.key}
            label={section.label}
            gearKey={section.key}
            brands={section.brands}
            extra={section.extra}
            value={gear[section.key] ?? { brands: [] }}
            onChange={setGearSection}
          />
        ))}
      </div>

      {errorMsg ? (
        <p className="mb-4 text-sm text-red-400">{errorMsg}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-sm bg-red-600 py-4 font-display text-sm font-bold tracking-[0.2em] text-white uppercase transition hover:bg-red-700 disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
