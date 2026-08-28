import express, { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getPool } from '../../config/database.js';
import { submitVideoGenerationJob, getJobStatus } from '../../workers/video-queue.js';
import type { Express } from 'express';

const router = express.Router();

// POST /api/videos/generate - Create new video generation job
router.post('/generate', async (req: Request, res: Response) => {
  try {
    const { prompt, videoType = 'explainer', userId = 'guest' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const pool = getPool();
    const videoId = uuidv4();

    // Create video record in database
    const result = await pool.query(
      'INSERT INTO videos (id, user_id, title, status) VALUES ($1, $2, $3, $4) RETURNING id',
      [videoId, userId, `Video from: ${prompt.substring(0, 50)}...`, 'processing']
    );

    // Submit job to queue
    const jobId = await submitVideoGenerationJob({
      scriptPrompt: prompt,
      videoType,
      userId,
      videoId,
    });

    // Subscribe to job updates via Socket.io
    const io = (req.app as Express).get('io');
    if (io) {
      io.emit(`video:${videoId}:start`, { videoId, jobId });
    }

    res.json({
      videoId,
      jobId,
      status: 'processing',
      estimatedTime: 120, // 2 minutes
    });
  } catch (error) {
    console.error('Video generation error:', error);
    res.status(500).json({ error: 'Failed to start video generation' });
  }
});

// GET /api/videos/:id - Get video details
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const pool = getPool();

    const result = await pool.query('SELECT * FROM videos WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Video not found' });
    }

    const video = result.rows[0];

    // Try to get job status if still processing
    if (video.status === 'processing') {
      // Find associated job from database
      const jobResult = await pool.query('SELECT job_id FROM job_logs WHERE video_id = $1 ORDER BY created_at DESC LIMIT 1', [
        id,
      ]);

      if (jobResult.rows.length > 0) {
        const jobStatus = await getJobStatus(jobResult.rows[0].job_id);
        video.jobStatus = jobStatus;
      }
    }

    res.json(video);
  } catch (error) {
    console.error('Get video error:', error);
    res.status(500).json({ error: 'Failed to retrieve video' });
  }
});

// GET /api/videos - Get user's video library
router.get('/', async (req: Request, res: Response) => {
  try {
    const { userId = 'guest', limit = 20, offset = 0 } = req.query;
    const pool = getPool();

    const result = await pool.query(
      'SELECT * FROM videos WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [userId, limit, offset]
    );

    const countResult = await pool.query('SELECT COUNT(*) FROM videos WHERE user_id = $1', [userId]);

    res.json({
      videos: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit: parseInt(String(limit)),
      offset: parseInt(String(offset)),
    });
  } catch (error) {
    console.error('Get videos error:', error);
    res.status(500).json({ error: 'Failed to retrieve videos' });
  }
});

// POST /api/videos/:id/regenerate - Regenerate a specific scene
router.post('/:id/regenerate', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { sceneId, feedback } = req.body;

    console.log(`Regenerating scene ${sceneId} for video ${id} with feedback: ${feedback}`);

    res.json({
      videoId: id,
      status: 'regenerating',
      message: 'Scene regeneration started',
    });
  } catch (error) {
    console.error('Regenerate error:', error);
    res.status(500).json({ error: 'Failed to regenerate scene' });
  }
});

// DELETE /api/videos/:id - Delete video
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const pool = getPool();

    // Soft delete
    await pool.query('UPDATE videos SET status = $1, updated_at = NOW() WHERE id = $2', ['deleted', id]);

    res.json({ message: 'Video deleted' });
  } catch (error) {
    console.error('Delete video error:', error);
    res.status(500).json({ error: 'Failed to delete video' });
  }
});

// GET /api/videos/:id/job - Get job status
router.get('/:id/job', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const pool = getPool();

    // Get job ID from database
    const result = await pool.query('SELECT job_id FROM job_logs WHERE video_id = $1 ORDER BY created_at DESC LIMIT 1', [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const jobStatus = await getJobStatus(result.rows[0].job_id);
    res.json(jobStatus);
  } catch (error) {
    console.error('Get job status error:', error);
    res.status(500).json({ error: 'Failed to retrieve job status' });
  }
});

export default router;
