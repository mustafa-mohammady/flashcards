import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { createCard, deleteCard, listCards, updateCard } from "../controller/cards.js";

export const cardsRouter = Router();

// Every card route needs a logged-in user
cardsRouter.get("/", requireAuth, listCards);
cardsRouter.post("/", requireAuth, createCard);
cardsRouter.put("/:id", requireAuth, updateCard);
cardsRouter.delete("/:id", requireAuth, deleteCard);
