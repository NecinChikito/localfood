/* LocalFood · servidor del prototipo (v2)
   - Sirve la app (carpeta /public)
   - API mínima sobre MongoDB Atlas usando el driver nativo (sin modelos de Mongoose),
     con índice único por "id" para que NUNCA se dupliquen documentos. */
require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const seed = require("./seed.json");

const app = express();
app.use(express.json({ limit: "1mb" }));

const COLLECTIONS = ["restaurants", "applications"];
const col = (name) => mongoose.connection.db.collection(name);
const ready = () => mongoose.connection.readyState === 1;
let seeded = false;

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((err) => { console.error(err.message); res.status(500).json({ error: err.message }); });

// Red de seguridad: una sola copia por id (la más reciente gana)
const uniqueById = (docs) => {
  const m = new Map();
  docs.forEach((d) => { if (d && d.id) m.set(d.id, d); });
  return [...m.values()];
};

// Inserta solo los datos de ejemplo que falten (no pisa lo que ya existe)
async function seedMissing(name) {
  const ops = seed[name].map(({ id, ...rest }) => ({
    updateOne: { filter: { id }, update: { $setOnInsert: rest }, upsert: true }
  }));
  if (ops.length) await col(name).bulkWrite(ops, { ordered: true });
}

// Limpia datos dañados o repetidos y crea el índice único
async function heal(name) {
  const c = col(name);
  await c.deleteMany({ $or: [{ id: { $exists: false } }, { id: null }, { id: "undefined" }] });
  const dups = await c.aggregate([
    { $sort: { _id: 1 } },
    { $group: { _id: "$id", ids: { $push: "$_id" }, n: { $sum: 1 } } },
    { $match: { n: { $gt: 1 } } }
  ]).toArray();
  for (const d of dups) await c.deleteMany({ _id: { $in: d.ids.slice(0, -1) } });
  await c.createIndex({ id: 1 }, { unique: true });
  if (dups.length) console.log(`[${name}] duplicados eliminados: ${dups.length} ids`);
}

app.get("/api/health", (_req, res) => res.json({ ok: true, db: ready(), seeded }));

app.get("/api/data", wrap(async (_req, res) => {
  if (!ready() || !seeded) return res.status(503).json({ error: "Base de datos iniciando" });
  res.set("Cache-Control", "no-store");
  const [restaurants, applications] = await Promise.all(
    COLLECTIONS.map((n) => col(n).find({}, { projection: { _id: 0 } }).sort({ _id: 1 }).toArray())
  );
  res.json({ restaurants: uniqueById(restaurants), applications: uniqueById(applications) });
}));

app.put("/api/:col/:id", wrap(async (req, res) => {
  const name = req.params.col;
  if (!COLLECTIONS.includes(name)) return res.sendStatus(404);
  if (!ready() || !seeded) return res.sendStatus(503);
  const doc = { ...req.body, id: req.params.id };
  delete doc._id;
  try {
    await col(name).replaceOne({ id: req.params.id }, doc, { upsert: true });
  } catch (e) {
    if (e.code !== 11000) throw e;                       // dos peticiones a la vez: ya existe
    await col(name).replaceOne({ id: req.params.id }, doc);
  }
  res.sendStatus(204);
}));

app.post("/api/reset", wrap(async (_req, res) => {
  if (!ready() || !seeded) return res.sendStatus(503);
  for (const n of COLLECTIONS) { await col(n).deleteMany({}); await seedMissing(n); }
  res.sendStatus(204);
}));

app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("LocalFood en puerto " + PORT));

if (!process.env.MONGODB_URI) {
  console.error("Falta la variable MONGODB_URI");
} else {
  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 })
    .then(async () => {
      console.log("Conectado a MongoDB Atlas");
      for (const n of COLLECTIONS) { await heal(n); await seedMissing(n); }
      seeded = true;
      console.log("Datos listos");
    })
    .catch((err) => console.error("Error iniciando la base:", err.message));
}
