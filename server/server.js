const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const photos = [
  {
    id: 1,
    image: "/images/mom1.jpeg",
    title: "Best Moms ❤️",
  },

  {
    id: 2,
    image: "/images/mom2.jpeg",
    title: "Queens 🌸",
  },

  {
    id: 3,
    image: "/images/fam.jpeg",
    title: "Family Memories 💕",
  },
];

app.get("/photos", (req, res) => {
  res.json(photos);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});