# syntax=docker/dockerfile:1

# ---------- Estágio base: instala as dependências ----------
FROM node:20-bookworm-slim AS base

WORKDIR /app
RUN chown node:node /app
USER node

ENV EXPO_NO_TELEMETRY=1

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .

# ---------- Estágio dev: servidor Metro para o Expo Go ----------
FROM base AS dev
EXPOSE 8081
CMD ["npx", "expo", "start", "--host", "lan"]

# ---------- Estágio test: roda os testes do Jest ----------
FROM base AS test
ENV CI=true
CMD ["npm", "test", "--", "--ci"]