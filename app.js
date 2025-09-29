const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json()); // Parse JSON request bodies

// In-memory array to store cards
let cards = [
  { id: 1, suit: "Hearts", value: "A" },
  { id: 2, suit: "Spades", value: "K" },
];

// Get all cards
app.get("/cards", (req, res) => {
  res.json(cards);
});

// Get a single card by id
app.get("/cards/:id", (req, res) => {
  const card = cards.find((c) => c.id == req.params.id);
  if (!card) return res.status(404).json({ message: "Card not found" });
  res.json(card);
});

// Add a new card
app.post("/cards", (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ message: "Suit and value are required" });
  }
  const id = cards.length ? cards[cards.length - 1].id + 1 : 1;
  const newCard = { id, suit, value };
  cards.push(newCard);
  res.status(201).json(newCard);
});

// Update a card
app.put("/cards/:id", (req, res) => {
  const card = cards.find((c) => c.id == req.params.id);
  if (!card) return res.status(404).json({ message: "Card not found" });

  const { suit, value } = req.body;
  if (suit) card.suit = suit;
  if (value) card.value = value;

  res.json(card);
});

// Delete a card
app.delete("/cards/:id", (req, res) => {
  const index = cards.findIndex((c) => c.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Card not found" });

  const deletedCard = cards.splice(index, 1);
  res.json(deletedCard[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
