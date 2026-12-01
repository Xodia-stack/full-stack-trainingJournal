import { Router } from "express";
import pool from "../db.js";

const router = Router();

// GET /api/exercises → tous les exercices
router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM exercises ORDER BY name");
  res.json(rows);
});

// GET /api/exercises/:id → un seul exercice
router.get("/:id", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM exercises WHERE id = $1", [
    req.params.id,
  ]);

  if (rows.length === 0) {
    return res.status(404).json({ error: "Exercice introuvable" });
  }
  res.json(rows[0]);
});

// POST /api/exercises → créer un exercice
router.post("/", async (req, res) => {
  const { name, muscle_group } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Le nom est obligatoire" });
  }

  try {
    const { rows } = await pool.query(
      "INSERT INTO exercises (name, muscle_group) VALUES ($1, $2) RETURNING *",
      [name, muscle_group],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "Un exercice porte déjà ce nom" });
    }
    throw err;
  }

  // PUT /api/exercises/:id → modifier un exercice
  router.put("/:id", async (req, res) => {
    const { name, muscle_group } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Le nom est obligatoire" });
    }

    try {
      const { rows } = await pool.query(
        "UPDATE exercises SET name = $1, muscle_group = $2 WHERE id = $3 RETURNING *",
        [name, muscle_group, req.params.id],
      );

      if (rows.length === 0) {
        return res.status(404).json({ error: "Exercice introuvable" });
      }
      res.json(rows[0]);
    } catch (err) {
      if (err.code === "23505") {
        return res.status(409).json({ error: "Un exercice porte déjà ce nom" });
      }
      throw err;
    }
  });

  // DELETE /api/exercises/:id → supprimer un exercice
  router.delete("/:id", async (req, res) => {
    const { rowCount } = await pool.query(
      "DELETE FROM exercises WHERE id = $1",
      [req.params.id],
    );

    if (rowCount === 0) {
      return res.status(404).json({ error: "Exercice introuvable" });
    }
    res.sendStatus(204);
  });
});

export default router;
