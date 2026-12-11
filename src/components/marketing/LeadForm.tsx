"use client";

import { useState, type FormEvent } from "react";
import { contactEmail, emailLink } from "./links";

type Field = {
  name: string;
  label: string;
  type: "text" | "tel" | "email" | "radio" | "checkbox" | "textarea";
  required?: boolean;
  full?: boolean;
  choices?: string[];
  autoComplete?: string;
  placeholder?: string;
};

const nameField: Field = { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name" };
const forms = {
  agent: {
    title: "Apply to become a field agent",
    subject: "Agrify field agent application",
    button: "Email application",
    fields: [
      nameField,
      { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", placeholder: "+234 …" },
      { name: "area", label: "Areas you can cover", type: "text", required: true, full: true, placeholder: "State and LGA" },
      { name: "background", label: "Your background", type: "radio", required: true, full: true, choices: ["Extension officer", "Agronomist", "Cooperative leader", "Community member", "Other"] },
      { name: "languages", label: "Languages you speak", type: "text", placeholder: "e.g. Yoruba, English" },
      { name: "smartphone", label: "Do you have a smartphone?", type: "radio", required: true, choices: ["Yes", "No"] },
    ],
  },
  financier: {
    title: "Explore a financing partnership",
    subject: "Agrify financing partnership enquiry",
    button: "Email enquiry",
    fields: [
      { name: "institution_type", label: "Type of institution", type: "radio", required: true, full: true, choices: ["Bank", "Microfinance", "Trade finance", "Impact investor", "Other"] },
      { name: "institution", label: "Institution name", type: "text", required: true, autoComplete: "organization" },
      nameField,
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", placeholder: "name@institution.com" },
      { name: "countries", label: "Countries you finance in", type: "text", required: true, placeholder: "e.g. Nigeria, Ghana" },
      { name: "farm_types", label: "Farming types you finance", type: "checkbox", full: true, choices: ["Crops", "Livestock", "Poultry", "Fish"] },
      { name: "products", label: "Interested in", type: "checkbox", full: true, choices: ["Input finance", "Pre-harvest finance", "Warehouse receipt finance", "Trade finance"] },
      { name: "notes", label: "Anything else we should know", type: "textarea", full: true, placeholder: "Ticket sizes, crops, timelines…" },
    ],
  },
} satisfies Record<string, { title: string; subject: string; button: string; fields: Field[] }>;

export function LeadForm({ kind }: { kind: keyof typeof forms }) {
  const { title, subject, button, fields } = forms[kind];
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateError(input: HTMLInputElement | HTMLTextAreaElement) {
    const { name, validationMessage } = input;
    setErrors((previous) => ({
      ...previous,
      [name]: validationMessage,
    }));
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = fields.flatMap(({ name, label }) => {
      const value = data.getAll(name).map((part) => String(part).trim()).filter(Boolean).join(", ");
      return value ? [`${label}: ${value}`] : [];
    });
    window.location.href = emailLink(subject, lines.join("\r\n"));
  }

  return (
    <form
      className="f-form"
      action={emailLink(subject)}
      method="post"
      encType="text/plain"
      aria-labelledby={`${kind}-title`}
      onSubmit={openDraft}
      onInvalid={(event) => {
        setSubmitted(true);
        const input = event.target;
        if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) updateError(input);
      }}
      onChange={(event) => {
        const input = event.target;
        if (submitted && (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) updateError(input);
      }}
    >
      <div className="f-head">
        <h3 id={`${kind}-title`}>{title}</h3>
        <span className="f-reqnote"><span className="f-star" aria-hidden="true">*</span> Required</span>
      </div>
      <div className="f-grid">
        {fields.map((field: Field) => {
          const { name, label, type, choices, required, full, autoComplete, placeholder } = field;
          const id = `${kind}-${name}`;
          const error = errors[name];
          const fieldLabel = <>{label}{required && <> <span className="f-star" aria-hidden="true">*</span></>}</>;
          const className = `f-field${full ? " f-field--full" : ""}${error ? " f-invalid" : ""}`;
          const control = {
            name,
            required,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-error` : undefined,
          };
          const errorText = error && <span className="f-err" id={`${id}-error`}>{error}</span>;

          if (choices) {
            return (
              <fieldset key={name} className={`${className} f-chips`}>
                <legend>{fieldLabel}</legend>
                <div className="f-chip-row">
                  {choices.map((choice) => (
                    <label className="f-chip" key={choice}>
                      <input {...control} type={type} value={choice} />
                      <span>{choice}</span>
                    </label>
                  ))}
                </div>
                {errorText}
              </fieldset>
            );
          }

          return (
            <div className={className} key={name}>
              <label htmlFor={id}>{fieldLabel}</label>
              {type === "textarea" ? (
                <textarea {...control} id={id} rows={3} maxLength={1000} placeholder={placeholder} />
              ) : (
                <input
                  {...control}
                  id={id}
                  type={type}
                  autoComplete={autoComplete}
                  placeholder={placeholder}
                  pattern={type === "tel" ? String.raw`(?:\D*\d){7,}\D*` : required && type === "text" ? String.raw`.*\S.*` : undefined}
                />
              )}
              {errorText}
            </div>
          );
        })}
      </div>
      <button type="submit" className="f-submit">{button}</button>
      <p className="f-foot">
        Opens a draft in your email app so you can review and send it.
        You can also <a href={emailLink(subject)}>email {contactEmail}</a> directly.
      </p>
    </form>
  );
}
