import type { Card } from "../types";

export function CardItem({ card }: { card: Card }) {
  return (
    <li className="rounded-xl bg-white p-4 shadow-sm">
      {card.topic && (
        <span className="mb-2 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
          {card.topic}
        </span>
      )}
      {/* Front of the card */}
      <p className="font-semibold text-slate-900">{card.question}</p>
      {/* Back of the card */}
      <p className="mt-1 text-slate-600">{card.answer}</p>
    </li>
  );
}
