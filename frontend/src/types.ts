// A card as the API sends it
export type Card = {
  id: string;
  question: string;
  answer: string;
  topic: string;
  known: boolean;
};

// What the form sends when adding or editing a card
export type CardInput = {
  question: string;
  answer: string;
  topic: string;
};
