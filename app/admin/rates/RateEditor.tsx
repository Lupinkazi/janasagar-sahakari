"use client";

import { useState } from "react";
import { displayRate, type PublishedRate } from "@/lib/content/rates";
import { saveRate } from "./actions";

function RateRow({ item }: { item: PublishedRate }) {
  const [published, setPublished] = useState(item);
  const [draft, setDraft] = useState(item.rate);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const margin = item.id === "loans-deposit";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const result = await saveRate(item.id, published.revision, draft);
      if ("rate" in result && result.rate !== undefined) {
        setPublished({ ...item, rate: result.rate, revision: result.revision });
        setDraft(result.rate);
        setMessage("Saved");
      } else {
        setError(result.error ?? "Could not save.");
      }
    } catch {
      setError("Unable to confirm the update. Reload to check the published rate.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="rate-row" onSubmit={submit}>
      <label htmlFor={item.id}>
        <strong>{item.name}</strong>
        <span lang="ne">{item.label}</span>
        {margin && <span>Enter only the margin added to the savings rate.</span>}
      </label>
      <div className="rate-controls">
        <div>
          <small>Published: <span lang="ne">{displayRate(item.id, published.rate)}</span></small>
          <input
            id={item.id}
            aria-label={item.name + (margin ? " margin (%)" : " (%)")}
            disabled={pending}
            inputMode={item.kind === "loans" ? "decimal" : "text"}
            maxLength={24}
            required
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setMessage("");
              setError("");
            }}
          />
        </div>
        <button type="submit" className="btn btn--primary" disabled={pending || draft === published.rate}>
          {pending ? "Saving…" : message || "Save"}
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export function RateEditor({ rates }: { rates: PublishedRate[] }) {
  const [kind, setKind] = useState<PublishedRate["kind"]>("savings");
  return (
    <section className="admin-card rate-editor" aria-label="Edit rates">
      <div className="rate-switch">
        {(["savings", "loans"] as const).map((group) => (
          <button key={group} className="btn" aria-pressed={group === kind} onClick={() => setKind(group)}>
            {group === "savings" ? "Savings" : "Loans"}
          </button>
        ))}
      </div>
      <p>{kind === "savings" ? "Enter a percentage or a range, e.g. 5 or 4.50-6." : "Enter a percentage, e.g. 11.25."} No % sign needed.</p>
      {(["savings", "loans"] as const).map((group) => (
        <div key={group} hidden={group !== kind}>
          {rates.filter((item) => item.kind === group).map((item) => <RateRow key={item.id} item={item} />)}
        </div>
      ))}
    </section>
  );
}
