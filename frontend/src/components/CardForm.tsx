import { useState } from "react";
import type { CardInput } from "../types";

type CardFormProps = {
  onSubmit: (input: CardInput) => Promise<void>;
};

export function CardForm({ onSubmit }: CardFormProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [topic, setTopic] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    try {
      await onSubmit({ question, answer, topic });
      // Saved: empty the form for the next card
      setQuestion("");
      setAnswer("");
      setTopic("");
    } catch (err) {
      // Show the message from the API, e.g. "Question is required"
      setError((err as Error).message);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl bg-white p-5 shadow-sm"
    >
      <h2 className="font-semibold text-slate-900">Add a card</h2>

      <label className="block text-sm text-slate-700">
        Question
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className={inputClass}
        />
      </label>

      <label className="block text-sm text-slate-700">
        Answer
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={2}
          className={inputClass}
        />
      </label>

      <label className="block text-sm text-slate-700">
        Topic (optional)
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={inputClass}
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Add card
      </button>
    </form>
  );
}
