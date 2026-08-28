#!/bin/bash

# 🎬 Video AI - Inicio Rápido

set -e

echo "🚀 Video AI - Iniciando..."

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${BLUE}📋 Verificando requisitos...${NC}"

if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Instala Node.js 18+"
    exit 1
fi

if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado. Instala Docker Desktop"
    exit 1
fi

if ! command -v ffmpeg &> /dev/null; then
    echo "⚠️  FFmpeg no está instalado. Algunos videos pueden fallar."
    echo "   Instala con: brew install ffmpeg (macOS) o apt-get install ffmpeg (Linux)"
fi

echo -e "${GREEN}✅ Requisitos OK${NC}"

# Setup environment
echo -e "${BLUE}⚙️  Configurando ambiente...${NC}"

if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo -e "${YELLOW}📝 Archivo .env.local creado. Edítalo con tus API keys antes de continuar.${NC}"
    echo -e "${YELLOW}   Necesitas: CLAUDE_API_KEY, UNSPLASH_API_KEY, PEXELS_API_KEY${NC}"
    echo ""
    echo "   Abre .env.local y agrega tus keys, luego corre este script nuevamente"
    exit 0
fi

# Start Docker services
echo -e "${BLUE}🐳 Iniciando servicios Docker...${NC}"
docker-compose up -d

# Wait for services
echo -e "${BLUE}⏳ Esperando a que PostgreSQL y Redis estén listos...${NC}"
sleep 5

# Install dependencies
echo -e "${BLUE}📦 Instalando dependencias...${NC}"
pnpm install

# Start development servers
echo -e "${BLUE}🚀 Iniciando servidores...${NC}"
echo ""
echo -e "${GREEN}✅ VIDEO AI está listo!${NC}"
echo ""
echo -e "${BLUE}📍 Acceso:${NC}"
echo "   Frontend:  http://localhost:3000"
echo "   Backend:   http://localhost:3001"
echo "   API Health: http://localhost:3001/health"
echo ""
echo -e "${YELLOW}⏳ Iniciando en 3 segundos...${NC}"
sleep 3

# Start dev servers
pnpm dev
