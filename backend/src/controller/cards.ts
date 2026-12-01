import type { Request, Response } from "express";
import { Card } from "../models/Card.js";

// ---------- Helpers ----------

// Checks the card in the request body.
// Returns an error message, or null when everything is fine.
function validateCard(body: any): string | null {
  const { question, answer, topic } = body;

  if (typeof question !== "string" || question.trim() === "") return "Question is required";
  if (typeof answer !== "string" || answer.trim() === "") return "Answer is required";
  if (topic !== undefined && typeof topic !== "string") return "Topic must be text";

  if (question.trim().length > 200) return "Question can have at most 200 characters";
  if (answer.trim().length > 500) return "Answer can have at most 500 characters";
  if (topic && topic.trim().length > 40) return "Topic can have at most 40 characters";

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
export async function listCards(req: Request, res: Response) {
  const cards = await Card.find({ owner: res.locals.user.id }).sort({ createdAt: -1 });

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
    owner: res.locals.user.id, // the owner always comes from the session
  });

  res.status(201).json(toCardResponse(card));
}
