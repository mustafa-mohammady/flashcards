import { useState } from "react";
import type { CardInput } from "../types";

type CardFormProps = {
  title: string;
  submitLabel: string;
  initialValues?: CardInput; // filled in when editing a card
  onSubmit: (input: CardInput) => Promise<void>;
  onCancel?: () => void;
};

export function CardForm({
  title,
  submitLabel,
  initialValues,
  onSubmit,
  onCancel,
}: CardFormProps) {
  const [question, setQuestion] = useState(initialValues?.question ?? "");
  const [answer, setAnswer] = useState(initialValues?.answer ?? "");
  const [topic, setTopic] = useState(initialValues?.topic ?? "");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    try {
      await onSubmit({ question, answer, topic });
      // A new card was added: empty the form for the next one
      if (!initialValues) {
        setQuestion("");
        setAnswer("");
        setTopic("");
      }
    } catch (err) {
      // Show the message from the API, e.g. "Question is required"
      setError((err as Error).message);
    }
  }

  // fieldset + legend: the label sits on the border of the box
  const fieldsetClass =
    "rounded-lg border border-slate-300 px-3 pb-2 focus-within:border-indigo-500";
  const legendClass = "px-1 text-xs font-medium text-slate-600";
  const inputClass =
    "w-full bg-transparent text-sm text-slate-900 outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl bg-white p-5 shadow-sm"
    >
      <h2 className="font-semibold text-slate-900">{title}</h2>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>Question</legend>
        <input
          aria-label="Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className={inputClass}
        />
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>Answer</legend>
        <textarea
          aria-label="Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={2}
          className={`${inputClass} resize-none`}
        />
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>Topic (optional)</legend>
        <input
          aria-label="Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={inputClass}
        />
      </fieldset>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
