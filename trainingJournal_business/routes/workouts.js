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

// GET /api/workouts/:id → une séance, avec la liste de ses exercices
router.get("/:id", async (req, res) => {
  const workoutResult = await pool.query(
    `SELECT id, to_char(workout_date, 'YYYY-MM-DD') AS workout_date, notes
     FROM workouts
     WHERE id = $1`,
    [req.params.id],
  );

  if (workoutResult.rows.length === 0) {
    return res.status(404).json({ error: "Séance introuvable" });
  }

  const exercisesResult = await pool.query(
    `SELECT e.id AS exercise_id, e.name, e.muscle_group,
            we.sets, we.reps, we.weight::float AS weight
     FROM workout_exercises we
     JOIN exercises e ON e.id = we.exercise_id
     WHERE we.workout_id = $1
     ORDER BY e.name`,
    [req.params.id],
  );

  res.json({ ...workoutResult.rows[0], exercises: exercisesResult.rows });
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

// POST /api/workouts/:id/exercises → ajouter un exercice à la séance
router.post("/:id/exercises", async (req, res) => {
  const { exercise_id, sets, reps, weight } = req.body;

  if (!exercise_id || !sets || !reps) {
    return res
      .status(400)
      .json({ error: "Exercice, séries et répétitions sont obligatoires" });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO workout_exercises (workout_id, exercise_id, sets, reps, weight)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING workout_id, exercise_id, sets, reps, weight::float AS weight`,
      [req.params.id, exercise_id, sets, reps, weight ?? null],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res
        .status(409)
        .json({ error: "Cet exercice est déjà dans la séance" });
    }
    if (err.code === "23503") {
      return res.status(404).json({ error: "Séance ou exercice introuvable" });
    }
    if (err.code === "23514") {
      return res.status(400).json({
        error: "Séries, répétitions et charge doivent être positives",
      });
    }
    throw err;
  }
});

// PUT /api/workouts/:id/exercises/:exerciseId → modifier séries / répétitions / charge
router.put("/:id/exercises/:exerciseId", async (req, res) => {
  const { sets, reps, weight } = req.body;

  if (!sets || !reps) {
    return res
      .status(400)
      .json({ error: "Séries et répétitions sont obligatoires" });
  }

  try {
    const { rows } = await pool.query(
      `UPDATE workout_exercises
       SET sets = $1, reps = $2, weight = $3
       WHERE workout_id = $4 AND exercise_id = $5
       RETURNING workout_id, exercise_id, sets, reps, weight::float AS weight`,
      [sets, reps, weight ?? null, req.params.id, req.params.exerciseId],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Exercice absent de cette séance" });
    }
    res.json(rows[0]);
  } catch (err) {
    if (err.code === "23514") {
      return res.status(400).json({
        error: "Séries, répétitions et charge doivent être positives",
      });
    }
    throw err;
  }
});

// DELETE /api/workouts/:id/exercises/:exerciseId → retirer un exercice de la séance
router.delete("/:id/exercises/:exerciseId", async (req, res) => {
  const { rowCount } = await pool.query(
    "DELETE FROM workout_exercises WHERE workout_id = $1 AND exercise_id = $2",
    [req.params.id, req.params.exerciseId],
  );

  if (rowCount === 0) {
    return res.status(404).json({ error: "Exercice absent de cette séance" });
  }
  res.sendStatus(204);
});

export default router;
