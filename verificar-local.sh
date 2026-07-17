#!/usr/bin/env bash
# ============================================================
# Script de verificación del entorno local — Tienda Perritos
# Corre esto en tu WSL2/Linux con Docker para validar el Día 2.
# ============================================================
set -e

echo "🐶 Verificación del entorno local de la Tienda de Perritos"
echo "=========================================================="

# 0) Chequear que Docker esté disponible
echo ""
echo "▶ [0/6] Verificando Docker..."
docker --version
docker compose version

# 1) Preparar .env
echo ""
echo "▶ [1/6] Preparando archivo .env..."
if [ ! -f .env ]; then
  cp .env.example .env
  echo "  .env creado desde .env.example"
else
  echo "  .env ya existe, se mantiene"
fi

# 2) Construir imágenes
echo ""
echo "▶ [2/6] Construyendo imágenes (docker compose build)..."
docker compose build

# 3) Levantar servicios
echo ""
echo "▶ [3/6] Levantando servicios (docker compose up -d)..."
docker compose up -d

# 4) Esperar a que el backend responda
echo ""
echo "▶ [4/6] Esperando a que el backend esté sano..."
for i in $(seq 1 20); do
  if curl -sf http://localhost:3000/health > /dev/null 2>&1; then
    echo "  ✓ Backend responde en /health"
    break
  fi
  echo "  ... intento $i, esperando 3s"
  sleep 3
done

# 5) Probar los endpoints del CRUD
echo ""
echo "▶ [5/6] Probando la API..."
echo "  GET /api/perritos:"
curl -s http://localhost:3000/api/perritos | head -c 400
echo ""
echo ""
echo "  POST /api/perritos (creando un perrito de prueba):"
curl -s -X POST http://localhost:3000/api/perritos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test","raza":"Quiltro","edad":1,"precio":50000}' | head -c 300
echo ""

# 6) Verificar frontend
echo ""
echo "▶ [6/6] Verificando el frontend..."
if curl -sf http://localhost:8080 > /dev/null 2>&1; then
  echo "  ✓ Frontend responde en http://localhost:8080"
else
  echo "  ✗ Frontend no responde (revisa 'docker compose logs frontend')"
fi

echo ""
echo "=========================================================="
echo "✅ Verificación completa."
echo ""
echo "Abre en tu navegador:"
echo "  Frontend: http://localhost:8080"
echo "  API:      http://localhost:3000/api/perritos"
echo ""
echo "Comandos útiles:"
echo "  docker compose ps       → ver estado de los contenedores"
echo "  docker compose logs -f  → ver logs en vivo"
echo "  docker compose down     → apagar todo"
echo "  docker compose down -v  → apagar y borrar el volumen de la BD"
