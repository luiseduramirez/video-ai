import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/video_ai',
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

export async function initializeDatabase() {
  try {
    const client = await pool.connect();
    console.log('Connected to PostgreSQL');

    // Create tables
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS scripts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        prompt TEXT NOT NULL,
        type VARCHAR(50) NOT NULL,
        content JSONB,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS videos (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        script_id UUID REFERENCES scripts(id),
        title VARCHAR(255),
        url VARCHAR(500),
        thumbnail_url VARCHAR(500),
        duration FLOAT,
        file_size_mb FLOAT,
        status VARCHAR(20) DEFAULT 'processing',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS job_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        job_id VARCHAR(100) UNIQUE NOT NULL,
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(50),
        status VARCHAR(20) DEFAULT 'pending',
        progress_percent INT DEFAULT 0,
        error_message TEXT,
        started_at TIMESTAMP,
        completed_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS assets_cache (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        type VARCHAR(20),
        source VARCHAR(50),
        source_id VARCHAR(200),
        url VARCHAR(500),
        local_path VARCHAR(500),
        content_hash VARCHAR(64),
        cached_at TIMESTAMP DEFAULT NOW(),
        expires_at TIMESTAMP,
        UNIQUE(content_hash, type)
      );

      CREATE INDEX IF NOT EXISTS idx_videos_user_id ON videos(user_id);
      CREATE INDEX IF NOT EXISTS idx_scripts_user_id ON scripts(user_id);
      CREATE INDEX IF NOT EXISTS idx_job_logs_user_id ON job_logs(user_id);
      CREATE INDEX IF NOT EXISTS idx_assets_cache_hash ON assets_cache(content_hash);
    `);

    console.log('Database tables created/verified');
    client.release();
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

export function getPool() {
  return pool;
}
