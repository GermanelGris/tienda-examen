const express = require("express");
const cors = require("cors");
const perritosRouter = require("./routes/perritos");
const initDb = require("./db/init");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Endpoint de salud (útil para health checks de ECS y para la demo)
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/perritos", perritosRouter);

// Arranca el servidor tras inicializar la BD.
// Reintenta si la BD todavía no está lista (útil con docker-compose).
async function start() {
  let intentos = 5;
  while (intentos > 0) {
    try {
      await initDb();
      break;
    } catch (err) {
      intentos--;
      console.log(`BD no disponible, reintentando... (${intentos} intentos restantes)`);
      if (intentos === 0) {
        console.error("No se pudo conectar a la BD:", err.message);
        process.exit(1);
      }
      await new Promise((r) => setTimeout(r, 3000));
    }
  }

  app.listen(PORT, () => {
    console.log(`Backend escuchando en el puerto ${PORT}`);
  });
}

start();
