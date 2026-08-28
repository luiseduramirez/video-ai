# Development Guide - Video AI

This document outlines the development progress and next steps for the Video AI system.

## Current Status: Phase 1 MVP - Structure Complete

### ✅ Completed
- [x] Project monorepo structure (pnpm workspaces)
- [x] Backend foundation (Express + TypeScript)
- [x] Database schema (PostgreSQL)
- [x] Redis + Bull job queue setup
- [x] All service layers (Script, Voice, Clips, Composition)
- [x] REST API endpoints
- [x] Frontend foundation (Next.js + React)
- [x] UI components (VideoGenerator, ProgressTracker, VideoLibrary)
- [x] Custom hooks (useVideoGeneration, useSocket, useVideoLibrary)
- [x] Docker Compose configuration
- [x] Documentation (README, this file)

### ⏳ In Progress / TODO

#### Backend Integration & Testing
1. **Test Claude API Integration**
   - [ ] Verify API connection
   - [ ] Test script generation with real prompts
   - [ ] Validate JSON response parsing
   - [ ] Test fallback to Llama if needed

2. **Voice Service Enhancement**
   - [ ] Integrate Piper TTS locally or via API
   - [ ] Implement audio file generation
   - [ ] Add voice timing synchronization
   - [ ] Test multi-language support

3. **Clips Service Enhancement**
   - [ ] Setup Unsplash API credentials
   - [ ] Setup Pexels API credentials
   - [ ] Test video search functionality
   - [ ] Implement local caching
   - [ ] Add fallback search strategies

4. **Composition Service**
   - [ ] Install FFmpeg locally
   - [ ] Implement actual FFmpeg command builder
   - [ ] Test video composition
   - [ ] Add quality/bitrate options
   - [ ] Thumbnail generation

5. **Job Queue & Processing**
   - [ ] Test Bull queue with Redis
   - [ ] Implement job progress callbacks
   - [ ] Add retry logic
   - [ ] Error handling & recovery

#### Frontend Integration & UX
1. **Socket.io Integration**
   - [ ] Test WebSocket connections
   - [ ] Implement real-time progress updates
   - [ ] Handle reconnection scenarios

2. **API Integration**
   - [ ] Connect form submission to backend
   - [ ] Implement polling fallback
   - [ ] Handle error states
   - [ ] Add loading states

3. **Video Preview**
   - [ ] Implement video player
   - [ ] Add download functionality
   - [ ] Implement share functionality

4. **Library & Management**
   - [ ] Fetch user videos
   - [ ] Implement delete functionality
   - [ ] Add pagination
   - [ ] Search/filter videos

#### Deployment & DevOps
1. **Docker Setup**
   - [ ] Create backend Dockerfile
   - [ ] Create frontend Dockerfile
   - [ ] Setup docker-compose for production
   - [ ] Test container builds

2. **CI/CD Pipeline**
   - [ ] GitHub Actions workflow
   - [ ] Automated testing
   - [ ] Automated deployment

3. **Cloud Deployment**
   - [ ] Setup Railway.app for backend
   - [ ] Setup Vercel for frontend
   - [ ] Configure PostgreSQL (Railway/Vercel Postgres)
   - [ ] Configure Redis Cloud

#### Testing & QA
1. **Unit Tests**
   - [ ] Service layer tests
   - [ ] API endpoint tests
   - [ ] Component tests

2. **Integration Tests**
   - [ ] Full video generation flow
   - [ ] Job queue processing
   - [ ] Database operations

3. **End-to-End Tests**
   - [ ] User signup/login (future phase)
   - [ ] Video generation workflow
   - [ ] Video download
   - [ ] Library management

## Next Immediate Steps (Day 1-3)

### Prerequisites Setup
```bash
# 1. Install FFmpeg
# macOS: brew install ffmpeg
# Ubuntu: sudo apt-get install ffmpeg
# Windows: Download from ffmpeg.org

# 2. Setup local PostgreSQL & Redis
docker-compose up -d

# 3. Get API keys
# - Create Anthropic account, get CLAUDE_API_KEY
# - Create Unsplash developer app, get API key
# - Create Pexels account, get API key

# 4. Configure environment
cp .env.example .env.local
# Edit .env.local with your API keys
```

### Installation & First Run
```bash
# Install dependencies
pnpm install

# Start development servers
pnpm dev

# Frontend: http://localhost:3000
# Backend: http://localhost:3001
```

### Testing the Flow
1. Open http://localhost:3000 in browser
2. Enter a video prompt: "Explain machine learning in 30 seconds"
3. Select "Explainer Video"
4. Click "Generate Video"
5. Monitor progress in console and browser
6. Check database for records: `psql $DATABASE_URL`
7. Verify Redis jobs: `redis-cli`

## Common Issues & Fixes

### FFmpeg not installed
```bash
# Install FFmpeg
brew install ffmpeg  # macOS
sudo apt-get install ffmpeg  # Ubuntu
choco install ffmpeg  # Windows
```

### PostgreSQL connection failed
```bash
# Verify container is running
docker-compose ps

# Check logs
docker-compose logs postgres

# Restart
docker-compose restart postgres
```

### Redis connection failed
```bash
# Verify container is running
docker-compose ps

# Test connection
redis-cli ping
# Should return: PONG

# Restart if needed
docker-compose restart redis
```

### Claude API key invalid
```bash
# Verify key format
echo $CLAUDE_API_KEY
# Should start with: sk-ant-

# Test API connection manually
curl -X POST https://api.anthropic.com/v1/messages \
  -H "x-api-key: $CLAUDE_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{"model":"claude-3-5-haiku-20241022","max_tokens":100,"messages":[{"role":"user","content":"Hello"}]}'
```

## File Structure for Reference

```
packages/backend/src/
├── index.ts                 # Entry point
├── api/
│   └── routes/
│       └── videos.ts        # Video endpoints
├── config/
│   ├── database.ts          # PostgreSQL
│   └── redis.ts             # Redis client
├── services/
│   ├── script-service.ts    # Claude integration
│   ├── voice-service.ts     # TTS
│   ├── clips-service.ts     # Video search
│   └── composition-service.ts # FFmpeg
└── workers/
    └── video-queue.ts       # Job queue

packages/frontend/src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── VideoGenerator.tsx   # Main generator
│   ├── VideoGenerator/      # Sub-components
│   └── VideoLibrary.tsx     # Video list
└── hooks/
    ├── useVideoGeneration.ts
    ├── useSocket.ts
    └── useVideoLibrary.ts
```

## Key Technologies & Versions

- Node.js 18+ (LTS)
- Express 4.18+
- React 18+
- Next.js 14+
- TypeScript 5.3+
- PostgreSQL 16
- Redis 7
- FFmpeg 6+

## Performance Targets (MVP)

- Video generation time: 2-3 minutes
- API response time: <1 second
- Database queries: <100ms
- Memory usage: <500MB per service
- FFmpeg CPU usage: <80%

## Security Considerations

1. **API Keys**: Never commit .env files
2. **Database**: Prepared statements prevent SQL injection
3. **File Uploads**: Validate file types and sizes
4. **Rate Limiting**: Implement per-user limits (Phase 3)
5. **Authentication**: Basic for MVP, OAuth for production

## Monitoring & Debugging

### View Logs
```bash
# Backend logs
docker-compose logs -f backend

# Frontend dev logs (in terminal where pnpm dev runs)

# Database logs
docker-compose logs -f postgres
```

### Database Queries
```bash
psql $DATABASE_URL

-- Check videos
SELECT * FROM videos ORDER BY created_at DESC;

-- Check job logs
SELECT * FROM job_logs ORDER BY created_at DESC;

-- Check script cache
SELECT * FROM scripts ORDER BY created_at DESC;
```

### Redis Monitoring
```bash
redis-cli

-- Check queue jobs
KEYS bull:video-generation:*

-- Get job details
HGETALL bull:video-generation:<jobid>

-- Clear queue (development only)
FLUSHDB
```

## Phase 2 Preview (Weeks 5-8)

Coming features:
- Script editor UI for users
- Multiple voice selections
- AI-generated visuals
- Text overlay customization
- Video library with search
- User authentication

## Phase 3 Preview (Weeks 9-12)

Production readiness:
- Performance optimization
- Advanced error handling
- Monitoring & alerting
- Rate limiting
- Cost optimization
- Full documentation

## Contact & Support

For issues or questions:
1. Check the troubleshooting section above
2. Review backend/frontend logs
3. Check database state
4. Verify API keys and services are running

---

Last Updated: 2024
Status: MVP - Ready for development & testing
