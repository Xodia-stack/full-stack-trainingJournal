import { Router } from "express";
import pool from "../db.js";

const router = Router();

// GET /api/workouts → toutes les séances, avec leur nombre d'exercices
router.get("/", async (req, res) => {
  const { rows } = await pool.query(`
    SELECT w.id,
           to_char(w.workout_date, 'YYYY-MM-DD') AS workout_date,
           w.notes,
           COUNT(we.exercise_id)::int AS exercise_count
    FROM workouts w
    LEFT JOIN workout_exercises we ON we.workout_id = w.id
    GROUP BY w.id
    ORDER BY w.workout_date DESC
  `);
  res.json(rows);
});

// GET /api/workouts/:id → une séance
router.get("/:id", async (req, res) => {
  const { rows } = await pool.query(
    `SELECT id, to_char(workout_date, 'YYYY-MM-DD') AS workout_date, notes
     FROM workouts
     WHERE id = $1`,
    [req.params.id],
  );

  if (rows.length === 0) {
    return res.status(404).json({ error: "Séance introuvable" });
  }
  res.json(rows[0]);
});

// POST /api/workouts → créer une séance
router.post("/", async (req, res) => {
  const { workout_date, notes } = req.body;

  try {
    const { rows } = await pool.query(
      `INSERT INTO workouts (workout_date, notes)
       VALUES (COALESCE($1::date, CURRENT_DATE), $2)
       RETURNING id, to_char(workout_date, 'YYYY-MM-DD') AS workout_date, notes`,
      [workout_date || null, notes || null],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === "22007" || err.code === "22008") {
      return res
        .status(400)
        .json({ error: "Date invalide (format attendu : AAAA-MM-JJ)" });
    }
    throw err;
  }
});

// PUT /api/workouts/:id → modifier une séance
router.put("/:id", async (req, res) => {
  const { workout_date, notes } = req.body;

  if (!workout_date) {
    return res.status(400).json({ error: "La date est obligatoire" });
  }

  try {
    const { rows } = await pool.query(
      `UPDATE workouts SET workout_date = $1, notes = $2
       WHERE id = $3
       RETURNING id, to_char(workout_date, 'YYYY-MM-DD') AS workout_date, notes`,
      [workout_date, notes || null, req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Séance introuvable" });
    }
    res.json(rows[0]);
  } catch (err) {
    if (err.code === "22007" || err.code === "22008") {
      return res
        .status(400)
        .json({ error: "Date invalide (format attendu : AAAA-MM-JJ)" });
    }
    throw err;
  }
});

// DELETE /api/workouts/:id → supprimer une séance
router.delete("/:id", async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM workouts WHERE id = $1", [
    req.params.id,
  ]);

  if (rowCount === 0) {
    return res.status(404).json({ error: "Séance introuvable" });
  }
  res.sendStatus(204);
});

export default router;
