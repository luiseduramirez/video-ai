import fetch from 'node-fetch';

export interface SceneMetadata {
  id: number;
  text: string;
  voiceDuration: number;
  visualPrompt: string;
  bgmMood?: string;
}

export interface ScriptJSON {
  scenes: SceneMetadata[];
  totalDuration: number;
  language: string;
  voiceStyle: string;
  videoType: 'explainer' | 'promotional' | 'tutorial';
}

const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;
const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

const systemPrompts = {
  explainer: `You are an expert at writing clear, engaging explainer video scripts.
Generate a structured JSON script for a video that explains the given topic.
Output ONLY valid JSON (no markdown, no code blocks) with this structure:
{
  "scenes": [{"id": number, "text": string, "voiceDuration": number (in seconds), "visualPrompt": string}],
  "totalDuration": number,
  "language": "en",
  "voiceStyle": "professional"
}
Each scene should be 15-30 seconds of voiceover. Keep visual descriptions concrete and searchable.`,

  promotional: `You are an expert at writing compelling promotional video scripts.
Generate a structured JSON script for a promotional video about the given topic.
Output ONLY valid JSON (no markdown, no code blocks) with this structure:
{
  "scenes": [{"id": number, "text": string, "voiceDuration": number (in seconds), "visualPrompt": string}],
  "totalDuration": number,
  "language": "en",
  "voiceStyle": "energetic"
}
Each scene should be 10-20 seconds. Make visual descriptions engaging and dynamic.`,

  tutorial: `You are an expert at writing tutorial video scripts.
Generate a structured JSON script for a tutorial video about the given topic.
Output ONLY valid JSON (no markdown, no code blocks) with this structure:
{
  "scenes": [{"id": number, "text": string, "voiceDuration": number (in seconds), "visualPrompt": string}],
  "totalDuration": number,
  "language": "en",
  "voiceStyle": "instructional"
}
Each scene should be 20-40 seconds. Include step-by-step visual descriptions.`,
};

export class ScriptService {
  async generateScript(
    prompt: string,
    videoType: 'explainer' | 'promotional' | 'tutorial' = 'explainer'
  ): Promise<ScriptJSON> {
    try {
      console.log(`Generating ${videoType} script for prompt: ${prompt}`);

      const systemPrompt = systemPrompts[videoType] || systemPrompts.explainer;

      const response = await fetch(CLAUDE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': CLAUDE_API_KEY || '',
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-3-5-haiku-20241022',
          max_tokens: 1024,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`Claude API error: ${response.statusText} - ${error}`);
      }

      const data = (await response.json()) as {
        content: Array<{ type: string; text: string }>;
      };
      const content = data.content[0];

      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude API');
      }

      // Parse the JSON response
      let scriptJson: ScriptJSON;
      try {
        scriptJson = JSON.parse(content.text);
      } catch {
        console.error('Failed to parse script JSON:', content.text);
        throw new Error('Invalid JSON response from Claude API');
      }

      // Validate and normalize
      scriptJson.videoType = videoType;
      scriptJson.totalDuration = scriptJson.scenes.reduce((sum, scene) => sum + scene.voiceDuration, 0);

      console.log(`✅ Script generated: ${scriptJson.scenes.length} scenes, ${scriptJson.totalDuration}s total`);
      return scriptJson;
    } catch (error) {
      console.error('Script generation error:', error);
      throw error;
    }
  }

  async validateScript(script: ScriptJSON): Promise<boolean> {
    if (!script.scenes || script.scenes.length === 0) {
      throw new Error('Script must have at least one scene');
    }

    if (script.totalDuration > 600) {
      throw new Error('Video duration cannot exceed 10 minutes');
    }

    for (const scene of script.scenes) {
      if (!scene.text || !scene.visualPrompt || scene.voiceDuration <= 0) {
        throw new Error('Each scene must have text, visualPrompt, and positive voiceDuration');
      }
    }

    return true;
  }

  async refineScript(script: ScriptJSON, feedback: string): Promise<ScriptJSON> {
    // Implementation for refinement based on user feedback
    console.log(`Refining script based on feedback: ${feedback}`);
    // This would call Claude API again with the existing script + feedback
    return script;
  }
}

export const scriptService = new ScriptService();
