# 🚀 Despliegue INMEDIATO - Video AI

**Tiempo total: 5-10 minutos**

---

## Opción A: Despliegue Automático (RECOMENDADO - 5 min)

### 1. Clonar Repositorio
```bash
git clone https://github.com/yourusername/video-ai.git
cd video-ai
```

### 2. Desplegar Frontend en Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
cd packages/frontend
vercel
# Sigue las instrucciones, acepta todos los defaults
```

**Tu web estará en:** https://video-ai-frontend.vercel.app (URL que Vercel te da)

### 3. Desplegar Backend en Railway
```bash
# Instalar Railway CLI
npm i -g @railway/cli

# Desplegar
cd ../../packages/backend
railway login
railway init
railway up
```

**Tu API estará en:** https://video-ai-backend-production.up.railway.app (URL que Railway te da)

### 4. Conectar Frontend con Backend
En Vercel, añade variable de entorno:
```
NEXT_PUBLIC_API_URL=https://video-ai-backend-production.up.railway.app
```

---

## Opción B: Local Rápido (3 min - para probar)

### 1. Requisitos
```bash
# Verificar que tienes instalado
node --version    # Debe ser 18+
docker --version
docker-compose --version
ffmpeg --version
```

### 2. Setup
```bash
cd video-ai

# Copiar y editar variables
cp .env.example .env.local

# Editar .env.local - SOLO NECESITAS ESTAS 3:
# CLAUDE_API_KEY=sk-ant-...
# UNSPLASH_API_KEY=...
# PEXELS_API_KEY=...
```

### 3. Levantar y Usar
```bash
# Iniciar servicios (PostgreSQL + Redis)
docker-compose up -d

# Instalar dependencias
pnpm install

# Iniciar app
pnpm dev
```

**Frontend:** http://localhost:3000
**Backend:** http://localhost:3001

---

## ⚙️ Obtener API Keys (2 min)

### Claude API Key
1. Ve a https://console.anthropic.com
2. Crea cuenta / Inicia sesión
3. "API Keys" → "Create Key"
4. Copia y guarda (empieza con `sk-ant-`)

### Unsplash API Key
1. Ve a https://unsplash.com/developers
2. "Register as Developer"
3. Crea una app
4. Copia "Access Key"

### Pexels API Key
1. Ve a https://www.pexels.com/api
2. Inicia sesión / Crea cuenta
3. "Request API Key"
4. Copia tu API key

---

## ✅ Verificar que Funciona

### Opción A (Vercel + Railway)
1. Ve a tu URL de Vercel
2. Ingresa un prompt: "Create a 30 second explainer video about AI"
3. Haz click "Generate Video"
4. Espera 2-3 minutos
5. **¡Tu primer video estará listo!**

### Opción B (Local)
```bash
# Terminal 1
pnpm dev

# Terminal 2 - ver logs
docker-compose logs -f postgres
docker-compose logs -f redis

# Browser: http://localhost:3000
# Ingresa prompt y genera video
```

---

## 🆘 Si Algo Falla

### "Cannot find FFmpeg"
```bash
# macOS
brew install ffmpeg

# Ubuntu
sudo apt-get install ffmpeg

# Windows
# Descargar desde https://ffmpeg.org/download.html
```

### "Database connection failed"
```bash
# Verificar Docker
docker-compose ps

# Si no corre, iniciar
docker-compose up -d

# Esperar 10 segundos y reintentar
```

### "API Key invalid"
- Verifica que el key comience con `sk-ant-` (Claude)
- Verifica que no haya espacios al copiar
- Si aún falla, genera un nuevo key

### "Video no genera después de 5 min"
```bash
# Verificar logs del backend
docker-compose logs backend

# O si estás en local:
# Mira la terminal donde corriste pnpm dev
```

---

## 📊 Costos Mensuales

| Servicio | Costo |
|----------|-------|
| Vercel (Frontend) | $0 |
| Railway (Backend) | $5 |
| PostgreSQL | $0 (free tier Railway) |
| Claude API | $2-3 |
| Unsplash/Pexels | $0 |
| **TOTAL** | **$7-8/mes** |

---

## 🎬 Próximos Videos

Una vez esté funcionando, puedes:

1. **Generar videos de tu negocio**
   - "Create a promotional video about my consulting services"
   - "Make an explainer video for my SaaS product"

2. **Generar contenido social**
   - "Create a 15-second Instagram Reel about productivity"
   - "Make a TikTok about machine learning"

3. **Generar tutoriales**
   - "Create a 2-minute tutorial on how to use Excel"
   - "Make a guide for setting up a home server"

---

## 📞 Soporte Rápido

**Si la app está en:** 
- ✅ Local → Mira `docker-compose logs -f`
- ✅ Vercel → Ve a "Deployments" → "Logs"
- ✅ Railway → Panel de Railway → "Logs"

**Variables a verificar:**
```bash
# En Railway o Vercel, añade:
CLAUDE_API_KEY=sk-ant-...
UNSPLASH_API_KEY=...
PEXELS_API_KEY=...
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
NEXT_PUBLIC_API_URL=https://tu-backend.railway.app
```

---

## 🎯 Checklist Rápido

- [ ] Clone el repo
- [ ] Obtuve 3 API keys
- [ ] Deployé en Vercel (o local)
- [ ] Deployé en Railway (o local)
- [ ] Conecté variables de entorno
- [ ] Ingresé un prompt de video
- [ ] Generé mi primer video ✅

**¡Listo! Tu web está viva.**

---

**Tiempo real:** ~10 minutos
**Costo mensual:** ~$7
**Videos generados:** ILIMITADOS (con free tier APIs)

🎬 ¡A generar videos!
