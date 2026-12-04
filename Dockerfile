# ============================================================================
# CARTA ABERTA — MULTI-STAGE DOCKERFILE (App Web/PWA + Painel Admin + Brandbook)
# Pronto para VPS com Docker, Coolify, EasyPanel ou Portainer
# ============================================================================

# Stage 1: Build estático de produção do App Carta Aberta (Expo Web)
FROM node:20-alpine AS builder
WORKDIR /app/mobile

COPY mobile/package*.json ./
RUN npm ci || npm install

COPY mobile/ ./
ENV EXPO_NO_TELEMETRY=1
RUN npx expo export --platform web

# Stage 2: Servidor Nginx leve servindo App (/), Admin (/admin) e Protótipo (/prototype)
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf

# App principal na raiz (/)
COPY --from=builder /app/mobile/dist/ /usr/share/nginx/html/

# Painel Administrativo do Rai & Lu (/admin)
COPY admin/ /usr/share/nginx/html/admin/

# Protótipo & Brandbook Visual (/prototype)
COPY prototype/ /usr/share/nginx/html/prototype/

# Páginas legais (Política de Privacidade e Termos de Uso)
COPY legal/ /usr/share/nginx/html/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
