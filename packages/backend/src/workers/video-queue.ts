import Queue from 'bull';
import { getRedisClient } from '../config/redis.js';
import { scriptService } from '../services/script-service.js';
import { voiceService } from '../services/voice-service.js';
import { clipsService } from '../services/clips-service.js';
import { compositionService } from '../services/composition-service.js';
import { getPool } from '../config/database.js';

export interface VideoGenerationJob {
  scriptPrompt: string;
  videoType: 'explainer' | 'promotional' | 'tutorial';
  userId: string;
  videoId: string;
}

const redisClient = getRedisClient();

export const videoQueue = new Queue('video-generation', {
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
  },
});

// Process video generation jobs
videoQueue.process('generate', async (job) => {
  const { scriptPrompt, videoType, userId, videoId } = job.data as VideoGenerationJob;
  const pool = getPool();

  try {
    job.progress(5);
    console.log(`🎬 Starting video generation job for user: ${userId}`);

    // Step 1: Generate Script
    console.log('📝 Step 1/4: Generating script...');
    job.progress(10);

    const script = await scriptService.generateScript(scriptPrompt, videoType);
    await scriptService.validateScript(script);
    job.progress(25);

    // Store script in database
    const scriptResult = await pool.query(
      'INSERT INTO scripts (user_id, prompt, type, content, status) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [userId, scriptPrompt, videoType, JSON.stringify(script), 'generated']
    );
    const scriptId = scriptResult.rows[0].id;
    console.log(`✅ Script generated (ID: ${scriptId})`);

    // Step 2: Generate Voice
    console.log('🎙️ Step 2/4: Generating voice...');
    job.progress(40);

    const scriptText = script.scenes.map((s) => s.text).join(' ');
    const voiceAsset = await voiceService.generateVoice(scriptText, {
      language: script.language,
      speed: 1.0,
    });
    job.progress(50);
    console.log(`✅ Voice generated (${voiceAsset.duration.toFixed(1)}s)`);

    // Step 3: Fetch Video Clips
    console.log('🎬 Step 3/4: Fetching video clips...');
    job.progress(60);

    const clipPromises = script.scenes.map((scene) =>
      clipsService.searchClips(scene.visualPrompt, { count: 1 })
    );
    const clipResults = await Promise.all(clipPromises);
    const videoClips = clipResults.flat().map((clip) => clip.url);
    job.progress(75);
    console.log(`✅ Fetched ${videoClips.length} video clips`);

    // Step 4: Compose Video
    console.log('🎥 Step 4/4: Composing video...');
    job.progress(80);

    const compositionResult = await compositionService.composeVideo(script, {
      audioPath: voiceAsset.localPath,
      videoPaths: videoClips,
    });
    job.progress(90);
    console.log(`✅ Video composed`);

    // Update video record in database
    await pool.query(
      'UPDATE videos SET script_id = $1, url = $2, duration = $3, status = $4, updated_at = NOW() WHERE id = $5',
      [scriptId, compositionResult.videoUrl, compositionResult.duration, 'complete', videoId]
    );

    job.progress(100);
    console.log(`✅ Video generation complete (ID: ${videoId})`);

    return {
      videoId,
      videoUrl: compositionResult.videoUrl,
      duration: compositionResult.duration,
      scriptId,
      status: 'complete',
    };
  } catch (error) {
    console.error(`❌ Video generation failed for ${videoId}:`, error);

    // Update video status to failed
    try {
      const pool = getPool();
      const errorMessage = error instanceof Error ? error.message : String(error);
      await pool.query('UPDATE videos SET status = $1, updated_at = NOW() WHERE id = $2', [
        'failed',
        videoId,
      ]);
    } catch (dbError) {
      console.error('Failed to update video status:', dbError);
    }

    throw error;
  }
});

// Job event handlers
videoQueue.on('progress', (job, progress) => {
  console.log(`Job ${job.id} progress: ${progress}%`);
});

videoQueue.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

videoQueue.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});

// Submit a new video generation job
export async function submitVideoGenerationJob(data: VideoGenerationJob): Promise<string> {
  const job = await videoQueue.add('generate', data, {
    attempts: 2,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  });

  console.log(`📋 Job submitted: ${job.id}`);
  return job.id;
}

// Get job status
export async function getJobStatus(jobId: string) {
  const job = await videoQueue.getJob(jobId);
  if (!job) {
    return null;
  }

  const state = await job.getState();
  const progress = job.progress();

  return {
    jobId: job.id,
    state,
    progress,
    data: job.data,
    result: job.returnvalue,
    error: job.failedReason,
  };
}
