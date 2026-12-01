import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { createCard, listCards } from "../controller/cards.js";

export const cardsRouter = Router();

// Every card route needs a logged-in user
cardsRouter.get("/", requireAuth, listCards);
cardsRouter.post("/", requireAuth, createCard);
