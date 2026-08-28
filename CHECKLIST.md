# ✅ Video AI - Checklist de Despliegue

Sigue estos pasos en orden. Marca cada uno al completar.

---

## ANTES DE EMPEZAR (5 min)

- [ ] Tengo Node.js 18+ instalado
  ```bash
  node --version  # Debe mostrar v18.0.0 o mayor
  ```

- [ ] Tengo Docker instalado
  ```bash
  docker --version  # Debe mostrar algo como Docker version 20.10
  ```

- [ ] Tengo pnpm instalado
  ```bash
  pnpm --version  # O instala con: npm install -g pnpm
  ```

- [ ] Tengo FFmpeg instalado (opcional pero recomendado)
  ```bash
  ffmpeg --version
  # Si no está: brew install ffmpeg (macOS) o apt-get install ffmpeg (Linux)
  ```

---

## OBTENER API KEYS (2 min)

### Claude API Key
- [ ] Fui a https://console.anthropic.com
- [ ] Creé una cuenta
- [ ] Generé un API Key
- [ ] El key comienza con `sk-ant-`
- [ ] Guardé el key en un lugar seguro

### Unsplash API Key
- [ ] Fui a https://unsplash.com/developers
- [ ] Registré como Developer
- [ ] Creé una aplicación
- [ ] Copié el "Access Key"
- [ ] Guardé el key

### Pexels API Key
- [ ] Fui a https://www.pexels.com/api
- [ ] Pedí un API Key
- [ ] Copié el key
- [ ] Guardé el key

---

## CONFIGURACIÓN LOCAL (3 min)

- [ ] Cloné o descargué el repo `video-ai`
  ```bash
  cd video-ai
  ```

- [ ] Copié el archivo de configuración
  ```bash
  cp .env.example .env.local
  ```

- [ ] Edité `.env.local` y añadí mis 3 API keys
  - [ ] `CLAUDE_API_KEY=sk-ant-...`
  - [ ] `UNSPLASH_API_KEY=...`
  - [ ] `PEXELS_API_KEY=...`

- [ ] Guardé el archivo `.env.local`

---

## INICIO RÁPIDO (2 min)

- [ ] Ejecuté el script de inicio
  ```bash
  chmod +x start.sh
  ./start.sh
  ```

- [ ] Esperé a ver el mensaje: `✅ VIDEO AI está listo!`

- [ ] Anoté mis URLs:
  - Frontend: `http://localhost:3000`
  - Backend: `http://localhost:3001`

---

## PRIMER VIDEO (5 min)

- [ ] Abrí http://localhost:3000 en mi navegador

- [ ] Vi la interfaz principal con:
  - [ ] Campo de texto para el prompt
  - [ ] Opciones de tipo de video (Explainer, Promotional, Tutorial)
  - [ ] Botón "Generate Video"

- [ ] Escribí un prompt de prueba:
  ```
  Create a 30 second explainer video about artificial intelligence
  ```

- [ ] Seleccioné "Explainer" como tipo de video

- [ ] Hice click en "Generate Video"

- [ ] Vi que la página pasó al ProgressTracker mostrando:
  - [ ] Barra de progreso
  - [ ] 4 pasos: Script → Voice → Clips → Compose

- [ ] Esperé 2-3 minutos mientras el video se generaba

- [ ] Cuando llegó al 100%, vi:
  - [ ] Mensaje "Your Video is Ready! 🎉"
  - [ ] Botón "Download Video"
  - [ ] Botón "Create Another"

---

## VALIDACIÓN (1 min)

### Verificar que el Backend funciona
- [ ] Abro en navegador: http://localhost:3001/health
- [ ] Veo respuesta: `{"status":"ok","timestamp":"..."}`

### Verificar que la Base de Datos funciona
- [ ] Ejecuto en terminal:
  ```bash
  docker-compose ps
  ```
- [ ] Veo `postgres` y `redis` con status `Up`

### Verificar que los Servicios están corriendo
- [ ] En la terminal donde corre `pnpm dev`, veo:
  - [ ] `🎬 Video AI Backend running on port 3001`
  - [ ] `Frontend available at http://localhost:3000`

---

## TROUBLESHOOTING SI ALGO FALLA

### "Cannot find FFmpeg"
- [ ] Instalo FFmpeg
  ```bash
  # macOS
  brew install ffmpeg
  
  # Ubuntu/Debian
  sudo apt-get install ffmpeg
  
  # Windows
  # Descargar desde https://ffmpeg.org/download.html
  ```

### "Cannot connect to Docker"
- [ ] Abro Docker Desktop (si no está abierto)
- [ ] Ejecuto:
  ```bash
  docker ps
  ```
- [ ] Si sigue fallando, reinicio Docker

### "Database connection refused"
- [ ] Ejecuto:
  ```bash
  docker-compose down
  docker-compose up -d
  ```
- [ ] Espero 10 segundos
- [ ] Reintento

### "API Key invalid"
- [ ] Verifico que la key esté completa (sin espacios)
- [ ] Verifico que esté en `.env.local` (no `.env`)
- [ ] Genero una nueva key si es necesario

### "Video no genera después de 5 min"
- [ ] Miro los logs:
  ```bash
  docker-compose logs backend
  ```
- [ ] Verifico que todos los containers estén up:
  ```bash
  docker-compose ps
  ```

---

## OPCIONAL: DESPLEGAR EN VIVO

Si quiero que mi app esté en internet:

### Opción A: Vercel (Frontend)
- [ ] Hago push del código a GitHub
- [ ] Voy a https://vercel.com
- [ ] "New Project" → Selecciono mi repo
- [ ] Configuro como "monorepo" → `packages/frontend`
- [ ] Añado variables de entorno (NEXT_PUBLIC_API_URL, etc.)
- [ ] Deploy automático ✅

### Opción B: Railway (Backend)
- [ ] Voy a https://railway.app
- [ ] "New Project" → "Deploy from GitHub"
- [ ] Selecciono mi repo
- [ ] Configuro como monorepo → `packages/backend`
- [ ] Añado variables de entorno (CLAUDE_API_KEY, DATABASE_URL, REDIS_URL)
- [ ] Deploy automático ✅

---

## ✨ SUCCESS! 

Si llegaste hasta aquí y completaste todo:

- ✅ Video AI está corriendo localmente
- ✅ Puedes generar videos
- ✅ Puedes descargar tus videos
- ✅ Listo para compartir con amigos

**Próximos pasos:**
1. Genera más videos de prueba
2. Personaliza tus prompts
3. Lee DEPLOY_NOW.md si quieres en internet
4. Lee DEVELOPMENT.md si quieres contribuir

---

## 🎬 ¡Felicidades!

**Ahora tienes un generador de videos con AI funcionando.**

Puedes:
- Crear videos educativos
- Crear videos de marketing
- Crear tutoriales
- Crear contenido para redes sociales
- ¡Y mucho más!

---

**Última actualización:** 2024
**Versión:** MVP Release
**Soporte:** Revisa DEPLOY_NOW.md
