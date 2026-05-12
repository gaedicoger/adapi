import { Router } from "express";
import pool from "../db.js";

const router = Router();

//GET THEMES:
router.get("/", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM themes");
  res.json(rows);
});

router.get("/:id", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM themes WHERE id = $1", [
    req.params.id,
  ]);
  res.json(rows);
});

//POST THEMES:
router.post("/", async (req, res) => {
  const { name, description } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO themes (name, description) VALUES ($1, $2) RETURNING *",
    [name, description],
  );
  res.status(201).json(rows[0]);
});

//PUT THEMES:
router.put("/:id", async (req, res) => {
  const { name, description } = req.body;
  const { rows } = await pool.query(
    "UPDATE themes SET name= $1, description= $2 WHERE id= $3 RETURNING *",
    [name, description, req.params.id],
  );
  res.status(200).json(rows[0]); //attention au code
});

//DELETE THEMES:
router.delete("/:id", async (req, res) => {
  const { rows } = await pool.query(
    "DELETE FROM themes WHERE id= $1 RETURNING *",
    [req.params.id],
  );
  res.status(200).json(rows[0]); //attention au code
});

export default router;
