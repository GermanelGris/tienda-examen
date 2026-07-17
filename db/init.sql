-- Esquema de la base de datos de la tienda de perritos.
-- El backend crea esta tabla automáticamente al arrancar (src/db/init.js),
-- este archivo queda como documentación del modelo de datos.

CREATE TABLE IF NOT EXISTS perritos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    raza VARCHAR(100) NOT NULL,
    edad INTEGER NOT NULL CHECK (edad >= 0),
    precio INTEGER NOT NULL CHECK (precio >= 0),
    adoptado BOOLEAN NOT NULL DEFAULT FALSE
);

INSERT INTO perritos (nombre, raza, edad, precio, adoptado) VALUES
    ('Firulais', 'Labrador', 2, 150000, false),
    ('Rocky', 'Bulldog', 3, 250000, false),
    ('Luna', 'Golden Retriever', 1, 300000, false),
    ('Toby', 'Beagle', 4, 120000, true),
    ('Kira', 'Pastor Alemán', 2, 280000, false);
