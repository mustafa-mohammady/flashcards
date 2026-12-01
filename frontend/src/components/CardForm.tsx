import { useState, type ReactNode } from "react";
import type { CardInput } from "../types";

type CardFormProps = {
  title: string;
  submitLabel: string;
  initialValues?: CardInput; // filled in when editing a card
  onSubmit: (input: CardInput) => Promise<void>;
  onCancel?: () => void;
};

type Field = "question" | "answer" | "topic";

// The same rules as the API. true = this field has a problem.
function findProblems({
  question,
  answer,
  topic,
}: CardInput): Record<Field, boolean> {
  return {
    question: question.trim() === "" || question.trim().length > 200,
    answer: answer.trim() === "" || answer.trim().length > 500,
    topic: topic.trim().length > 40,
  };
}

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
  // Which fields the user has typed in (only those get a red or green border)
  const [touched, setTouched] = useState({
    question: false,
    answer: false,
    topic: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState("");

  // Checked again on every render, so while you type
  const problems = findProblems({ question, answer, topic });
  const hasProblems = problems.question || problems.answer || problems.topic;

  // "error" (red), "success" (green) or "neutral" (not typed in yet)
  function statusOf(field: Field, value: string) {
    if (!touched[field] && !submitted) return "neutral";
    if (problems[field]) return "error";
    if (field === "topic" && value.trim() === "") return "neutral"; // empty topic is fine
    return "success";
  }

  function touch(field: Field) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setApiError("");
    if (hasProblems) return; // the red fields show what is wrong

    try {
      await onSubmit({ question, answer, topic });
    } catch (err) {
      // Show the message from the API, e.g. "Question is required"
      setApiError((err as Error).message);
    }
  }

  const inputClass =
    "w-full bg-transparent text-sm text-slate-900 outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl bg-white p-5 shadow-sm"
    >
      <h2 className="font-semibold text-slate-900">{title}</h2>

      <FormField label="Question" status={statusOf("question", question)}>
        <input
          aria-label="Question"
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            touch("question");
          }}
          className={inputClass}
        />
      </FormField>

      <FormField label="Answer" status={statusOf("answer", answer)}>
        <textarea
          aria-label="Answer"
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
            touch("answer");
          }}
          rows={2}
          className={`${inputClass} resize-none`}
        />
      </FormField>

      <FormField label="Topic (optional)" status={statusOf("topic", topic)}>
        <input
          aria-label="Topic"
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            touch("topic");
          }}
          className={inputClass}
        />
      </FormField>

      {apiError && (
        <p role="alert" className="text-sm text-red-600">
          {apiError}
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

// fieldset + legend: the label sits on the border of the box.
// The border is red for an error and green when the field is fine.
const statusClasses = {
  neutral: {
    box: "border-slate-300 focus-within:border-indigo-500",
    label: "text-slate-600",
  },
  error: { box: "border-red-500", label: "text-red-600" },
  success: { box: "border-emerald-500", label: "text-emerald-700" },
};

type FormFieldProps = {
  label: string;
  status: "neutral" | "error" | "success";
  children: ReactNode;
};

function FormField({ label, status, children }: FormFieldProps) {
  return (
    <fieldset
      className={`rounded-lg border px-3 pb-2 ${statusClasses[status].box}`}
    >
      <legend
        className={`px-1 text-xs font-medium ${statusClasses[status].label}`}
      >
        {label}
      </legend>
      {children}
    </fieldset>
  );
}
