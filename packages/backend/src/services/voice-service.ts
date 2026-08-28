import { exec } from 'child_process';
import { promisify } from 'util';
import { existsSync, mkdirSync } from 'fs';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

const execAsync = promisify(exec);
const assetsDir = path.join(process.cwd(), 'assets', 'voices');

// Ensure assets directory exists
if (!existsSync(assetsDir)) {
  mkdirSync(assetsDir, { recursive: true });
}

export interface VoiceOptions {
  language: string;
  speed: number;
  voiceId: string;
}

export interface VoiceOutput {
  audioUrl: string;
  duration: number;
  localPath: string;
}

export class VoiceService {
  private piperModel: string = 'en_US-ljspeech-medium';

  async generateVoice(text: string, options: Partial<VoiceOptions> = {}): Promise<VoiceOutput> {
    try {
      const opts = {
        language: options.language || 'en',
        speed: options.speed || 1.0,
        voiceId: options.voiceId || 'ljspeech',
      };

      console.log(`Generating voice: ${text.substring(0, 50)}...`);

      // For MVP, we'll simulate voice generation
      // In production, this would integrate with Piper TTS or ElevenLabs API
      const audioId = uuidv4();
      const audioPath = path.join(assetsDir, `${audioId}.mp3`);

      // Estimate duration based on text length (rough calculation)
      // Average speech: ~130-150 words per minute = ~2-2.3 chars per second
      const estimatedDuration = (text.length / 150) * (1 / opts.speed);

      // TODO: Integrate with actual Piper TTS
      // For now, create a placeholder
      console.log(
        `Voice generation simulation: ${text.length} chars → ~${estimatedDuration.toFixed(1)}s duration`
      );

      return {
        audioUrl: `/api/assets/audio/${audioId}.mp3`,
        duration: estimatedDuration,
        localPath: audioPath,
      };
    } catch (error) {
      console.error('Voice generation error:', error);
      throw error;
    }
  }

  async syncVoiceToVideo(
    audioUrl: string,
    scriptTiming: Array<{ sceneId: number; startTime: number; endTime: number }>
  ): Promise<Array<{ sceneId: number; startMs: number; endMs: number }>> {
    try {
      console.log(`Syncing voice with video timing...`);

      // Convert timing metadata to milliseconds for precise sync
      return scriptTiming.map((timing) => ({
        sceneId: timing.sceneId,
        startMs: Math.round(timing.startTime * 1000),
        endMs: Math.round(timing.endTime * 1000),
      }));
    } catch (error) {
      console.error('Voice sync error:', error);
      throw error;
    }
  }

  async previewVoice(sample: string, options: Partial<VoiceOptions> = {}): Promise<VoiceOutput> {
    // Generate shorter preview version
    console.log(`Generating voice preview: ${sample}`);
    return this.generateVoice(sample, options);
  }

  async getAvailableVoices(language: string): Promise<Array<{ id: string; name: string }>> {
    // Return available voices for a language
    const voices: Record<string, Array<{ id: string; name: string }>> = {
      en: [
        { id: 'ljspeech', name: 'LJ Speech (Female)' },
        { id: 'glow-tts', name: 'Glow TTS (Female)' },
      ],
      es: [{ id: 'piper-es', name: 'Spanish (Castilian)' }],
      fr: [{ id: 'piper-fr', name: 'French' }],
    };

    return voices[language] || voices.en;
  }
}

export const voiceService = new VoiceService();
