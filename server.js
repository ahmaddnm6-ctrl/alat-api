const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const alatBerat = [
  {
    id: 1,
    nama: "Excavator",
    status: "Kondisi Baik 💪",
    gambar: "https://example.com/excavator.jpg",
  },
  {
    id: 2,
    nama: "Bulldozer",
    status: "Dalam Perawatan 🔧",
    gambar: "https://example.com/bulldozer.jpg",
  },
  {
    id: 3,
    nama: "Crane",
    status: "Siap Digunakan 🏗️",
    gambar: "https://example.com/crane.jpg",
  },
];

app.get("/alat", (req, res) => {
  res.json(alatBerat);
});

app.listen(3000, () => console.log("API berjalan di http://localhost:3000"));
