import { Schema, model } from "mongoose";

const cardSchema = new Schema(
  {
    question: { type: String, required: true, maxlength: 200 },
    answer: { type: String, required: true, maxlength: 500 },
    topic: { type: String, default: "", maxlength: 40 },
    known: { type: Boolean, default: false },
    owner: { type: String, required: true },
  },
  { timestamps: true },
);

export const Card = model("Card", cardSchema);
