const pool = require("./pool");

// Crea la tabla si no existe e inserta datos de ejemplo.
// Se ejecuta al arrancar el backend para que la demo tenga datos siempre.
async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS perritos (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(100) NOT NULL,
      raza VARCHAR(100) NOT NULL,
      edad INTEGER NOT NULL CHECK (edad >= 0),
      precio INTEGER NOT NULL CHECK (precio >= 0),
      adoptado BOOLEAN NOT NULL DEFAULT FALSE
    );
  `);

  const { rows } = await pool.query("SELECT COUNT(*) AS total FROM perritos");
  if (parseInt(rows[0].total, 10) === 0) {
    await pool.query(`
      INSERT INTO perritos (nombre, raza, edad, precio, adoptado) VALUES
      ('Firulais', 'Labrador', 2, 150000, false),
      ('Rocky', 'Bulldog', 3, 250000, false),
      ('Luna', 'Golden Retriever', 1, 300000, false),
      ('Toby', 'Beagle', 4, 120000, true),
      ('Kira', 'Pastor Alemán', 2, 280000, false);
    `);
    console.log("Datos semilla insertados.");
  }
  console.log("Base de datos inicializada.");
}

module.exports = initDb;
