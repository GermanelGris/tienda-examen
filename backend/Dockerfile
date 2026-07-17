# ---- Etapa 1: build / instalación de dependencias ----
FROM node:20-alpine AS build

WORKDIR /app

# Copiamos solo los manifiestos primero para aprovechar la caché de capas
COPY package*.json ./
RUN npm install --omit=dev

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

CMD ["node", "src/index.js"]
