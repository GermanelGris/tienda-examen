import { useState, useEffect } from "react";

// La URL del backend viene de una variable de entorno inyectada en build.
// En desarrollo local por docker-compose apunta al backend expuesto.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const perritoVacio = { nombre: "", raza: "", edad: "", precio: "", adoptado: false };

export default function App() {
  const [perritos, setPerritos] = useState([]);
  const [form, setForm] = useState(perritoVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState(null);

  async function cargarPerritos() {
    try {
      const res = await fetch(`${API_URL}/api/perritos`);
      if (!res.ok) throw new Error("Error al cargar");
      setPerritos(await res.json());
      setError(null);
    } catch {
      setError("No se pudo conectar con el backend");
    }
  }

  useEffect(() => {
    cargarPerritos();
  }, []);

  async function guardar() {
    const payload = {
      nombre: form.nombre,
      raza: form.raza,
      edad: Number(form.edad),
      precio: Number(form.precio),
      adoptado: form.adoptado,
    };
    const url = editandoId
      ? `${API_URL}/api/perritos/${editandoId}`
      : `${API_URL}/api/perritos`;
    const method = editandoId ? "PUT" : "POST";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setForm(perritoVacio);
    setEditandoId(null);
    cargarPerritos();
  }

  async function eliminar(id) {
    await fetch(`${API_URL}/api/perritos/${id}`, { method: "DELETE" });
    cargarPerritos();
  }

  function editar(p) {
    setForm({ nombre: p.nombre, raza: p.raza, edad: p.edad, precio: p.precio, adoptado: p.adoptado });
    setEditandoId(p.id);
  }

  return (
    <div className="container">
      <h1>🐶 Tienda de Perritos</h1>
      {error && <p className="error">{error}</p>}

      <div className="form">
        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
        />
        <input
          placeholder="Raza"
          value={form.raza}
          onChange={(e) => setForm({ ...form, raza: e.target.value })}
        />
        <input
          type="number"
          placeholder="Edad"
          value={form.edad}
          onChange={(e) => setForm({ ...form, edad: e.target.value })}
        />
        <input
          type="number"
          placeholder="Precio"
          value={form.precio}
          onChange={(e) => setForm({ ...form, precio: e.target.value })}
        />
        <label>
          <input
            type="checkbox"
            checked={form.adoptado}
            onChange={(e) => setForm({ ...form, adoptado: e.target.checked })}
          />
          Adoptado
        </label>
        <button onClick={guardar}>
          {editandoId ? "Actualizar" : "Agregar"}
        </button>
        {editandoId && (
          <button className="cancelar" onClick={() => { setForm(perritoVacio); setEditandoId(null); }}>
            Cancelar
          </button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>Nombre</th><th>Raza</th><th>Edad</th><th>Precio</th><th>Estado</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {perritos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.raza}</td>
              <td>{p.edad} años</td>
              <td>${p.precio.toLocaleString("es-CL")}</td>
              <td>{p.adoptado ? "✅ Adoptado" : "🏠 Disponible"}</td>
              <td>
                <button onClick={() => editar(p)}>✏️</button>
                <button onClick={() => eliminar(p.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
