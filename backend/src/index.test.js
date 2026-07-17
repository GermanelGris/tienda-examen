const { test } = require("node:test");
const assert = require("node:assert");

// Test básico de lógica de validación (no requiere BD, corre en el pipeline)
function validarPerrito(perrito) {
  if (!perrito.nombre || !perrito.raza) return false;
  if (perrito.edad == null || perrito.edad < 0) return false;
  if (perrito.precio == null || perrito.precio < 0) return false;
  return true;
}

test("un perrito válido pasa la validación", () => {
  const perrito = { nombre: "Firulais", raza: "Labrador", edad: 2, precio: 150000 };
  assert.strictEqual(validarPerrito(perrito), true);
});

test("un perrito sin nombre falla la validación", () => {
  const perrito = { raza: "Labrador", edad: 2, precio: 150000 };
  assert.strictEqual(validarPerrito(perrito), false);
});

test("un perrito con edad negativa falla la validación", () => {
  const perrito = { nombre: "Toby", raza: "Beagle", edad: -1, precio: 100000 };
  assert.strictEqual(validarPerrito(perrito), false);
});

test("un perrito con precio negativo falla la validación", () => {
  const perrito = { nombre: "Luna", raza: "Golden", edad: 1, precio: -500 };
  assert.strictEqual(validarPerrito(perrito), false);
});
