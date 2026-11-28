/* LocalFood · servidor del prototipo
   - Sirve la app (carpeta /public)
   - API mínima para guardar restaurantes y solicitudes en MongoDB Atlas */
require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const seed = require("./seed.json");

const app = express();
app.use(express.json({ limit: "1mb" }));

// Esquema flexible: guardamos los documentos tal cual los maneja la app
const flexible = () => new mongoose.Schema({}, { strict: false, versionKey: false });
const Restaurant = mongoose.model("Restaurant", flexible(), "restaurants");
const Application = mongoose.model("Application", flexible(), "applications");
const MODELS = { restaurants: Restaurant, applications: Application };
const HIDE_ID = { _id: 0 };

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((err) => { console.error(err.message); res.status(500).json({ error: err.message }); });

app.get("/api/health", (_req, res) =>
  res.json({ ok: true, db: mongoose.connection.readyState === 1 }));

app.get("/api/data", wrap(async (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({
    restaurants: await Restaurant.find({}, HIDE_ID).lean(),
    applications: await Application.find({}, HIDE_ID).lean()
  });
}));

app.put("/api/:col/:id", wrap(async (req, res) => {
  const Model = MODELS[req.params.col];
  if (!Model) return res.sendStatus(404);
  const doc = { ...req.body, id: req.params.id };
  delete doc._id;
  await Model.replaceOne({ id: req.params.id }, doc, { upsert: true });
  res.sendStatus(204);
}));

async function loadSeed() {
  await Restaurant.insertMany(structuredClone(seed.restaurants));
  await Application.insertMany(structuredClone(seed.applications));
}

app.post("/api/reset", wrap(async (_req, res) => {
  await Restaurant.deleteMany({});
  await Application.deleteMany({});
  await loadSeed();
  res.sendStatus(204);
}));

app.use(express.static(path.join(__dirname, "public")));

// Primero escucha (Render necesita ver el puerto abierto) y conecta a Mongo en segundo plano
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("LocalFood en puerto " + PORT));

if (!process.env.MONGODB_URI) {
  console.error("Falta la variable MONGODB_URI");
} else {
  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 })
    .then(async () => {
      console.log("Conectado a MongoDB Atlas");
      // Primera vez: carga los datos de ejemplo
      if (!(await Restaurant.countDocuments())) await Restaurant.insertMany(structuredClone(seed.restaurants));
      if (!(await Application.countDocuments())) await Application.insertMany(structuredClone(seed.applications));
    })
    .catch((err) => console.error("Error conectando a MongoDB:", err.message));
}
