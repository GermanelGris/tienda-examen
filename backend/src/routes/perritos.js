const express = require("express");
const pool = require("../db/pool");

const router = express.Router();

// GET todos los perritos
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM perritos ORDER BY id");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener perritos" });
  }
});

// GET un perrito por id
router.get("/:id", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM perritos WHERE id = $1", [
      req.params.id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Perrito no encontrado" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener el perrito" });
  }
});

// POST crear perrito
router.post("/", async (req, res) => {
  const { nombre, raza, edad, precio, adoptado } = req.body;
  if (!nombre || !raza || edad == null || precio == null) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO perritos (nombre, raza, edad, precio, adoptado)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [nombre, raza, edad, precio, adoptado ?? false]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear el perrito" });
  }
});

// PUT actualizar perrito
router.put("/:id", async (req, res) => {
  const { nombre, raza, edad, precio, adoptado } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE perritos
       SET nombre = $1, raza = $2, edad = $3, precio = $4, adoptado = $5
       WHERE id = $6 RETURNING *`,
      [nombre, raza, edad, precio, adoptado, req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Perrito no encontrado" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar el perrito" });
  }
});

// DELETE eliminar perrito
router.delete("/:id", async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      "DELETE FROM perritos WHERE id = $1",
      [req.params.id]
    );
    if (rowCount === 0) {
      return res.status(404).json({ error: "Perrito no encontrado" });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar el perrito" });
  }
});

module.exports = router;
