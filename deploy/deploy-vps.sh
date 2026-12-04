#!/usr/bin/env bash
set -euo pipefail

# ============================================================================
# SCRIPT DE ATUALIZAÇÃO RÁPIDA NA VPS (SEM DOCKER — NGINX NATIVO)
# Uso na VPS: bash deploy/deploy-vps.sh
# ============================================================================

REPO_DIR="${REPO_DIR:-/opt/carta-aberta}"
WEB_ROOT="${WEB_ROOT:-/var/www/carta-aberta}"

echo "==> 1. Atualizando código do GitHub..."
cd "$REPO_DIR"
git pull origin main

echo "==> 1.5. Atualizando API de Autenticação (backend)..."
cd "$REPO_DIR/backend"
npm ci || npm install
if systemctl list-unit-files | grep -q carta-aberta-api.service; then
  sudo systemctl restart carta-aberta-api
fi

echo "==> 2. Instalando dependências e gerando build de produção do App..."
cd "$REPO_DIR/mobile"
npm ci || npm install
EXPO_NO_TELEMETRY=1 npx expo export --platform web

echo "==> 3. Publicando App (/), Painel Admin (/admin) e Brandbook (/prototype)..."
sudo mkdir -p "$WEB_ROOT/admin" "$WEB_ROOT/prototype"
sudo rm -rf "$WEB_ROOT"/*
sudo cp -r "$REPO_DIR/mobile/dist/"* "$WEB_ROOT/"
sudo cp -r "$REPO_DIR/admin" "$WEB_ROOT/admin"
sudo cp -r "$REPO_DIR/prototype" "$WEB_ROOT/prototype"
sudo cp -r "$REPO_DIR/legal/"* "$WEB_ROOT/"

echo "==> 4. Recarregando Nginx..."
sudo nginx -t && sudo systemctl reload nginx

echo "✓ Deploy concluído com sucesso!"
