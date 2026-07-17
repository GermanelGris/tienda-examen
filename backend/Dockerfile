# ---- Etapa 1: build / instalación de dependencias ----
FROM node:20-alpine AS build

WORKDIR /app

# Copiamos solo los manifiestos primero para aprovechar la caché de capas
COPY package*.json ./
# npm ci = instalación limpia y reproducible a partir del package-lock
RUN npm ci --omit=dev

# ---- Etapa 2: imagen final (minimalista) ----
FROM node:20-alpine

# Usuario sin privilegios (buenas prácticas de seguridad)
RUN addgroup -S app && adduser -S app -G app

WORKDIR /app

# Copiamos dependencias ya instaladas desde la etapa de build
COPY --from=build /app/node_modules ./node_modules
COPY src ./src
COPY package*.json ./

ENV NODE_ENV=production
ENV PORT=3000

USER app
EXPOSE 3000

# Healthcheck: ECS y Docker pueden verificar que el contenedor está sano
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["node", "src/index.js"]
