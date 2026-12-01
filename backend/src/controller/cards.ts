import type { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import { Card } from "../models/Card.js";

// ---------- Helpers ----------

// Checks the card in the request body.
// For an update (PUT), "known" is required too.
// Returns an error message, or null when everything is fine.
function validateCard(body: any, isUpdate = false): string | null {
  const { question, answer, topic, known } = body;

  if (typeof question !== "string" || question.trim() === "")
    return "Question is required";
  if (typeof answer !== "string" || answer.trim() === "")
    return "Answer is required";
  if (topic !== undefined && typeof topic !== "string")
    return "Topic must be text";
  if (isUpdate && typeof known !== "boolean")
    return "Known must be true or false";

  if (question.trim().length > 200)
    return "Question can have at most 200 characters";
  if (answer.trim().length > 500)
    return "Answer can have at most 500 characters";
  if (topic && topic.trim().length > 40)
    return "Topic can have at most 40 characters";

  return null;
}

// The card as the API sends it: without _id, __v and owner
function toCardResponse(card: any) {
  return {
    id: card.id,
    question: card.question,
    answer: card.answer,
    topic: card.topic,
    known: card.known,
  };
}

// ---------- Route handlers ----------

// GET /api/cards: all cards of the logged-in user
// Optional filters: ?known=true|false and ?topic=web
export async function listCards(req: Request, res: Response) {
  const { known, topic } = req.query;

  // Always only the cards of the logged-in user
  const filter: Record<string, unknown> = { owner: res.locals.user.id };

  if (known !== undefined) {
    if (known !== "true" && known !== "false") {
      res.status(400).json({ error: "known must be true or false" });
      return;
    }
    filter.known = known === "true";
  }

  if (typeof topic === "string" && topic !== "") {
    filter.topic = topic;
  }

  const cards = await Card.find(filter).sort({ createdAt: -1 });
  res.json(cards.map(toCardResponse));
}

// POST /api/cards: create a new card for the logged-in user
export async function createCard(req: Request, res: Response) {
  const body = req.body ?? {};
  const error = validateCard(body);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  const card = await Card.create({
    question: body.question.trim(),
    answer: body.answer.trim(),
    topic: (body.topic ?? "").trim(),
    owner: res.locals.user.id,
  });

  res.status(201).json(toCardResponse(card));
}

// PUT /api/cards/:id: replace question, answer, topic and known of one card
export async function updateCard(req: Request, res: Response) {
  const body = req.body ?? {};

  const error = validateCard(body, true);
  if (error) {
    res.status(400).json({ error });
    return;
  }

  // Not a valid id: 404, like a card that does not exist
  if (!isValidObjectId(req.params.id)) {
    res.status(404).json({ error: "Card not found" });
    return;
  }

  // Only finds the card if it belongs to the logged-in user
  const card = await Card.findOneAndUpdate(
    { _id: req.params.id, owner: res.locals.user.id },
    {
      question: body.question.trim(),
      answer: body.answer.trim(),
      topic: (body.topic ?? "").trim(),
      known: body.known,
    },
    { returnDocument: "after" },
  );

  // Card does not exist, or belongs to another user: 404 (never 403)
  if (!card) {
    res.status(404).json({ error: "Card not found" });
    return;
  }

  res.json(toCardResponse(card));
}

// DELETE /api/cards/:id: delete one card of the logged-in user
export async function deleteCard(req: Request, res: Response) {
  if (!isValidObjectId(req.params.id)) {
    res.status(404).json({ error: "Card not found" });
    return;
  }

  // Only deletes the card if it belongs to the logged-in user
  const card = await Card.findOneAndDelete({
    _id: req.params.id,
    owner: res.locals.user.id,
  });

  // Card does not exist, or belongs to another user: 404 (never 403)
  if (!card) {
    res.status(404).json({ error: "Card not found" });
    return;
  }
  res.status(204).end();
}
