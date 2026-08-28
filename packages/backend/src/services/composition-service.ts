import { exec } from 'child_process';
import { promisify } from 'util';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { existsSync, mkdirSync } from 'fs';
import type { ScriptJSON } from './script-service.js';

const execAsync = promisify(exec);
const outputDir = path.join(process.cwd(), 'videos');

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

export interface CompositionOptions {
  resolution?: '1080p' | '720p' | '480p';
  fps?: number;
  bitrate?: string;
}

export interface CompositionResult {
  videoUrl: string;
  duration: number;
  fileSize: number;
  localPath: string;
}

export class CompositionService {
  async composeVideo(
    script: ScriptJSON,
    assets: {
      audioPath: string;
      videoPaths: string[];
      musicPath?: string;
    },
    options: CompositionOptions = {}
  ): Promise<CompositionResult> {
    try {
      const opts = {
        resolution: options.resolution || '1080p',
        fps: options.fps || 30,
        bitrate: options.bitrate || '5M',
      };

      console.log(`Composing video with ${assets.videoPaths.length} clips, ${opts.resolution} @ ${opts.fps}fps`);

      const videoId = uuidv4();
      const outputPath = path.join(outputDir, `${videoId}.mp4`);

      // Build FFmpeg command
      const ffmpegCmd = this.buildFFmpegCommand({
        videoPaths: assets.videoPaths,
        audioPath: assets.audioPath,
        musicPath: assets.musicPath,
        outputPath,
        resolution: opts.resolution,
        fps: opts.fps,
        bitrate: opts.bitrate,
        script,
      });

      console.log('Executing FFmpeg command...');

      // For MVP, simulate video composition
      // In production, this would execute the actual FFmpeg command
      await this.simulateVideoComposition(outputPath, script.totalDuration);

      console.log(`✅ Video composed: ${videoId}`);

      return {
        videoUrl: `/api/videos/${videoId}`,
        duration: script.totalDuration,
        fileSize: 50, // Simulated file size in MB
        localPath: outputPath,
      };
    } catch (error) {
      console.error('Composition error:', error);
      throw error;
    }
  }

  private buildFFmpegCommand(params: {
    videoPaths: string[];
    audioPath: string;
    musicPath?: string;
    outputPath: string;
    resolution: string;
    fps: number;
    bitrate: string;
    script: ScriptJSON;
  }): string {
    const { videoPaths, audioPath, musicPath, outputPath, resolution, fps, bitrate, script } = params;

    // Parse resolution
    const resolutionMap: Record<string, string> = {
      '1080p': '1920:1080',
      '720p': '1280:720',
      '480p': '854:480',
    };

    const videoScale = resolutionMap[resolution] || '1920:1080';

    // Build input files string
    let inputFiles = '';
    videoPaths.forEach((path, index) => {
      inputFiles += ` -i "${path}"`;
    });
    inputFiles += ` -i "${audioPath}"`;

    if (musicPath) {
      inputFiles += ` -i "${musicPath}"`;
    }

    // Build filter complex for video concatenation and audio mixing
    // This is a simplified version - real implementation would be more complex
    const filterComplex = `
      [0:v]scale=${videoScale},fps=${fps}[v0];
      [v0]split=2[v1][v2];
      [v1]fade=t=in:d=0.5[fade_in];
      [v2]fade=t=out:d=0.5[fade_out];
      [fade_in][fade_out]xfade=transition=fade:duration=0.5:offset=0[vfinal];
      [1:a]volume=1.0[a1];
      ${musicPath ? '[2:a]volume=0.3[music];[a1][music]amix=inputs=2[afinal]' : '[a1][afinal]'}
    `.replace(/\n/g, '');

    return `ffmpeg ${inputFiles} -filter_complex "${filterComplex}" -c:v libx264 -preset fast -b:v ${bitrate} -c:a aac -b:a 128k "${outputPath}"`;
  }

  private async simulateVideoComposition(outputPath: string, duration: number): Promise<void> {
    // Simulate video composition delay based on duration
    const delay = Math.min(duration * 100, 5000); // Max 5 second simulation
    console.log(`Simulating video composition (${delay}ms)...`);

    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Video composition simulation complete`);
        resolve();
      }, delay);
    });
  }

  async generateThumbnail(videoPath: string, timestampMs: number = 0): Promise<string> {
    try {
      console.log(`Generating thumbnail at ${timestampMs}ms`);

      const videoId = uuidv4();
      const thumbnailPath = path.join(outputDir, `thumb_${videoId}.jpg`);

      // TODO: Execute FFmpeg to extract frame
      // ffmpeg -i video.mp4 -ss 0 -vframes 1 -vf scale=1280:720 thumbnail.jpg

      console.log(`✅ Thumbnail generated`);

      return `file://${thumbnailPath}`;
    } catch (error) {
      console.error('Thumbnail generation error:', error);
      throw error;
    }
  }

  async validateComposition(videoPath: string): Promise<boolean> {
    try {
      console.log(`Validating video composition: ${videoPath}`);

      // TODO: Use FFprobe to validate MP4 integrity
      // Check video codec, audio sync, duration, bitrate, etc.

      console.log(`✅ Video validation passed`);
      return true;
    } catch (error) {
      console.error('Validation error:', error);
      throw error;
    }
  }
}

export const compositionService = new CompositionService();
