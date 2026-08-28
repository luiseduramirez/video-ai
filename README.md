# Video AI - Automated Video Generation System

An AI-powered platform that automatically generates professional videos from text prompts. Transform ideas into complete videos in minutes with AI-generated scripts, voice-overs, stock footage, and automatic editing.

## 🚀 Features (MVP)

- **AI Script Generation**: Claude API generates structured scripts tailored to video type
- **Voice Synthesis**: Piper TTS for natural-sounding narration (multi-language support)
- **Auto Video Composition**: Combines voice, video clips, and effects using FFmpeg
- **Three Video Types**: Explainer, Promotional, Tutorial
- **Real-time Progress Tracking**: WebSocket updates during generation
- **Web-based Interface**: Modern UI built with Next.js and React

## 📋 Architecture

### Tech Stack
- **Backend**: Node.js + Express + TypeScript
- **Frontend**: Next.js + React + Tailwind CSS
- **Processing**: FFmpeg (video), Piper TTS (voice)
- **Database**: PostgreSQL
- **Queue**: Bull + Redis (async job processing)
- **APIs**: Claude (scripts), Unsplash/Pexels (video clips)

### Cost
- **MVP Budget**: $5-8/month
- **All required services have free tiers**
- Easily scalable to production without major cost increases

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ (with pnpm)
- Docker & Docker Compose
- Claude API Key (from Anthropic)
- Unsplash/Pexels API Keys (free)

### 1. Clone & Setup

```bash
cd video-ai
pnpm install
cp .env.example .env.local
```

### 2. Configure Environment

Edit `.env.local` with your API keys:
```bash
CLAUDE_API_KEY=sk-ant-...
UNSPLASH_API_KEY=...
PEXELS_API_KEY=...
```

### 3. Start Services

```bash
# Start PostgreSQL + Redis
docker-compose up -d

# Install dependencies
pnpm install

# Start backend + frontend
pnpm dev
```

Backend runs on: http://localhost:3001
Frontend runs on: http://localhost:3000

## 📝 Usage

1. Go to http://localhost:3000
2. Enter a video prompt (e.g., "Create a 60-second explainer video about React hooks")
3. Select video type (Explainer, Promotional, Tutorial)
4. Click "Generate Video"
5. Wait 2-3 minutes for completion
6. Download your video!

## 📁 Project Structure

```
video-ai/
├── packages/
│   ├── backend/              # Express API server
│   │   ├── src/
│   │   │   ├── api/routes/   # REST endpoints
│   │   │   ├── services/     # Business logic
│   │   │   ├── workers/      # Job queue
│   │   │   ├── config/       # DB, Redis setup
│   │   │   └── index.ts      # Entry point
│   │   └── package.json
│   ├── frontend/             # Next.js web app
│   │   ├── src/
│   │   │   ├── app/          # Pages & layout
│   │   │   ├── components/   # React components
│   │   │   └── hooks/        # Custom hooks
│   │   └── package.json
│   ├── shared/               # Shared types (future)
│   └── workers/              # Worker processes (future)
├── docker-compose.yml        # Local dev services
├── .env.example              # Environment template
└── README.md                 # This file
```

## 🎯 Roadmap

### Phase 1: MVP (Weeks 1-4) ✅
- [x] Project setup
- [x] Backend architecture
- [x] Frontend UI
- [x] Script generation
- [x] Voice synthesis
- [x] Video composition
- [ ] Testing & deployment

### Phase 2: Personalización (Weeks 5-8)
- [ ] Script editor UI
- [ ] Multi-language voice support
- [ ] AI-generated visuals
- [ ] Text overlay customization
- [ ] Video library management

### Phase 3: Production (Weeks 9-12)
- [ ] Performance optimization
- [ ] Error handling & fallbacks
- [ ] Monitoring & alerting
- [ ] Rate limiting
- [ ] Documentation

## 🔌 API Endpoints

```
POST   /api/videos/generate      Create video generation job
GET    /api/videos/:id           Get video status/details
GET    /api/videos               Get user's video library
POST   /api/videos/:id/regenerate Regenerate specific scene
DELETE /api/videos/:id           Delete video
GET    /api/videos/:id/job       Get job status
```

## 🚨 Troubleshooting

### Backend won't start
```bash
# Check if services are running
docker-compose ps

# Restart services
docker-compose restart

# Check logs
docker-compose logs -f postgres
docker-compose logs -f redis
```

### Videos not generating
1. Verify Claude API key is valid
2. Check Redis is running: `redis-cli ping`
3. Check PostgreSQL: `psql $DATABASE_URL`
4. Check job logs in database: `SELECT * FROM job_logs`

### Port conflicts
Change ports in `.env.local`:
```
PORT=3002
FRONTEND_PORT=3001
```

## 📊 Monitoring

### Check Database
```bash
psql $DATABASE_URL
SELECT * FROM videos;
SELECT * FROM job_logs;
```

### Check Redis Queue
```bash
redis-cli
KEYS *
```

### Check Logs
```bash
# Backend
docker-compose logs -f backend

# Frontend (during dev)
pnpm dev (shows logs in terminal)
```

## 🤝 Contributing

Contributions welcome! Please follow the architecture patterns and add tests for new features.

## 📄 License

MIT

## 🙋 Support

Questions? Check the docs or open an issue on GitHub.

---

**Status**: MVP Release (Phase 1) - Ready for testing and feedback
