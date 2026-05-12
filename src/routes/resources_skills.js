import { Router } from "express";
import pool from "../db.js";

const router = Router();

//GET RESOURCES_SKILLS:
router.get("/", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM resources_skills");
  res.json(rows);
});

router.get("/:skill_id", async function (req, res) {
  const { rows } = await pool.query(
    "SELECT * FROM resources_skills WHERE skill_id = $1",
    [req.params.skill_id],
  );
  res.json(rows);
});

//POST RESOURCES_SKILLS:
router.post("/", async (req, res) => {
  const { resource_id, skill_id } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO resources_skills (resource_id, skill_id) VALUES ($1, $2) RETURNING *",
    [resource_id, skill_id],
  );
  res.status(201).json(rows[0]);
});

//PUT RESOURCES_SKILLS:
router.put("/:resource_id/:skill_id", async (req, res) => {
  const { resource_id, skill_id } = req.body;
  const { rows } = await pool.query(
    "UPDATE resources_skills SET resource_id= $1, skill_id= $2 WHERE resource_id= $3 AND skill_id= $4 RETURNING *",
    [resource_id, skill_id, req.params.resource_id, req.params.skill_id],
  );
  res.status(200).json(rows[0]); //attention au code
});

//DELETE RESOURCES_SKILLS
router.delete("/:resource_id/:skill_id", async (req, res) => {
  const { rows } = await pool.query(
    "DELETE FROM resources_skills WHERE resource_id=$1 AND skill_id= $2 RETURNING*",
    [req.params.resource_id, req.params.skill_id],
  );
  res.status(200).json(rows[0]); //attention au code
});

export default router;
