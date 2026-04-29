require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

// 👇 IMPORTANTE
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

console.log("Rutas cargadas");

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});