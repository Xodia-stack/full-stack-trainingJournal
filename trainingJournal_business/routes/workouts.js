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

export default router;
