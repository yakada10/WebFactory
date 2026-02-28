import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Contact
        </h1>
        <p className="mt-3 text-slate-600">
          Placeholder contact page. Next we’ll wire this to a form handler + email.
        </p>

        <div className="mt-8 rounded-xl border bg-white p-6">
          <form className="space-y-4">
            <Field label="Name" name="name" />
            <Field label="Email" name="email" type="email" />
            <Field label="Message" name="message" textarea />

            <button
              type="button"
              className="inline-flex rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              Send (coming next)
            </button>
          </form>

          <div className="mt-6 text-xs text-slate-500">
            Or go back to{" "}
            <Link href="/" className="underline">
              Home
            </Link>
            .
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/20"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/20"
        />
      )}
    </div>
  );
}