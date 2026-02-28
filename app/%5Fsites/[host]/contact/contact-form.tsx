"use client";

import * as React from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitTenantLead, type ContactActionState } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-[hsl(var(--primary))] px-5 py-3 font-medium text-[hsl(var(--primary-foreground))] hover:opacity-95 disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send message"}
    </button>
  );
}

const initialState: ContactActionState = { status: "idle" };

export default function TenantContactForm() {
  const [state, formAction] = useActionState(submitTenantLead, initialState);
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-2 opacity-80">Send a message and we’ll get back to you.</p>

      {state.status === "success" ? (
        <div className="mt-6 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-4 text-sm">
          {state.message}
        </div>
      ) : null}

      {state.status === "error" ? (
        <div className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          {state.message ?? "Something went wrong."}
        </div>
      ) : null}

      <form ref={formRef} action={formAction} className="mt-8 space-y-4">
        {/* Honeypot (hidden) */}
        <div className="hidden">
          <label>Company</label>
          <input name="company" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            name="name"
            className={[
              "mt-1 w-full rounded-xl border bg-transparent px-4 py-3",
              state.fieldErrors?.name ? "border-red-400" : "border-[hsl(var(--border))]",
            ].join(" ")}
            placeholder="Your name"
          />
          {state.fieldErrors?.name ? (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.name}</p>
          ) : null}
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            name="email"
            type="email"
            className={[
              "mt-1 w-full rounded-xl border bg-transparent px-4 py-3",
              state.fieldErrors?.email ? "border-red-400" : "border-[hsl(var(--border))]",
            ].join(" ")}
            placeholder="you@email.com"
          />
          {state.fieldErrors?.email ? (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.email}</p>
          ) : null}
        </div>

        <div>
          <label className="text-sm font-medium">Phone (optional)</label>
          <input
            name="phone"
            className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-4 py-3"
            placeholder="(555) 555-5555"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Message (optional)</label>
          <textarea
            name="message"
            rows={5}
            className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-4 py-3"
            placeholder="How can we help?"
          />
        </div>

        <SubmitButton />

        <p className="text-xs opacity-60">
          This demo stores your message in the database.
        </p>
      </form>
    </div>
  );
}