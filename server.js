const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.static("public"));

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error(err);
    process.exit(1); // container restarts and retries
  });

const Note = mongoose.model(
  "Note",
  new mongoose.Schema({ text: { type: String, required: true } }, { timestamps: true })
);

app.get("/health", (req, res) => res.send("ok"));

app.get("/api/notes", async (req, res) => {
  res.json(await Note.find().sort({ createdAt: -1 }));
});

app.post("/api/notes", async (req, res) => {
  const note = await Note.create({ text: req.body.text });
  res.status(201).json(note);
});

app.delete("/api/notes/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

app.listen(process.env.PORT || 3000, () => console.log("Server running"));