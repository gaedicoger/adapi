import express from "express";
import pool from "./db.js";

const app = express();

app.get("/", function (req, res) {
  res.send("Hello Ada!\n");
});

app.listen(3000, () => {
  console.log("🚀 Serveur lancé : http://localhost:3000");
});

app.get("/resources", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM resources");
  res.json(rows);
});

app.get("/resources/:id", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM resources WHERE id = $1", [
    req.params.id,
  ]);
  res.json(rows);
});

app.get("/skills", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM skills");
  res.json(rows);
});

app.get("/skills/:id", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM skills WHERE id = $1", [
    req.params.id,
  ]);
  res.json(rows);
});

app.get("/themes", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM themes");
  res.json(rows);
});

app.get("/themes/:id", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM themes WHERE id = $1", [
    req.params.id,
  ]);
  res.json(rows);
});

app.get("/resources_skills", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM resources_skills");
  res.json(rows);
});

app.get("/resources_skills/:skill_id", async function (req, res) {
  const { rows } = await pool.query(
    "SELECT * FROM resources_skills WHERE skill_id = $1",
    [req.params.skill_id],
  );
  res.json(rows);
});
