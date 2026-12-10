import { NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/auth/rate-limit';
import { voicePresetSchema } from '@/lib/validation/schemas';
import type { VoicePreset } from '@/types';

const ttsRequestSchema = z.object({
  text: z.string().trim().min(1).max(240),
  voicePreset: voicePresetSchema.default('warm-storyteller'),
});

type ExternalTtsProvider = 'elevenlabs' | 'openai' | null;

function detectProvider(): ExternalTtsProvider {
  const elevenKey = process.env.ELEVENLABS_API_KEY?.trim() ?? '';
  if (elevenKey && !elevenKey.includes('replace-with')) {
    return 'elevenlabs';
  }
  const openaiKey = process.env.OPENAI_API_KEY?.trim() ?? '';
  if (openaiKey && !openaiKey.includes('replace-with')) {
    return 'openai';
  }
  return null;
}

function getElevenLabsVoiceId(preset: VoicePreset): string {
  const map: Record<VoicePreset, string | undefined> = {
    'warm-storyteller': process.env.ELEVENLABS_VOICE_ID_WARM,
    'bright-friend': process.env.ELEVENLABS_VOICE_ID_BRIGHT,
    'calm-gentle': process.env.ELEVENLABS_VOICE_ID_CALM,
    'deep-steady': process.env.ELEVENLABS_VOICE_ID_STEADY,
  };
  return (
    map[preset]?.trim() ||
    process.env.ELEVENLABS_VOICE_ID?.trim() ||
    'EXAVITQu4vr4xnSDxMaL' // Default ElevenLabs warm voice ("Sarah")
  );
}

function getOpenAIVoice(preset: VoicePreset): string {
  const map: Record<VoicePreset, string> = {
    'warm-storyteller': 'nova',
    'bright-friend': 'shimmer',
    'calm-gentle': 'sage',
    'deep-steady': 'echo',
  };
  return process.env.OPENAI_TTS_VOICE?.trim() || map[preset];
}

export async function GET() {
  const provider = detectProvider();
  return NextResponse.json({ enabled: provider !== null, provider });
}

export async function POST(request: Request) {
  const provider = detectProvider();
  if (!provider) {
    return NextResponse.json(
      { error: 'No external AI voice provider is configured.' },
      { status: 503 },
    );
  }

  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const rate = checkRateLimit(`tts:${ip}`, 90, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many voice requests. Please try again in a moment.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = ttsRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid speech text.' }, { status: 400 });
  }

  const { text, voicePreset } = parsed.data;

  try {
    if (provider === 'elevenlabs') {
      const apiKey = process.env.ELEVENLABS_API_KEY!.trim();
      const voiceId = getElevenLabsVoiceId(voicePreset);
      const modelId = process.env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_turbo_v2_5';

      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text,
          model_id: modelId,
          voice_settings: {
            stability: voicePreset === 'calm-gentle' ? 0.72 : 0.55,
            similarity_boost: 0.78,
          },
        }),
      });

      if (!res.ok) {
        return NextResponse.json({ error: 'Voice provider request failed.' }, { status: 502 });
      }

      const audioBuffer = await res.arrayBuffer();
      return new NextResponse(audioBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    // OpenAI TTS
    const apiKey = process.env.OPENAI_API_KEY!.trim();
    const model = process.env.OPENAI_TTS_MODEL?.trim() || 'gpt-4o-mini-tts';
    const voice = getOpenAIVoice(voicePreset);

    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        voice,
        input: text,
        response_format: 'mp3',
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Voice provider request failed.' }, { status: 502 });
    }

    const audioBuffer = await res.arrayBuffer();
    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Could not reach voice provider.' }, { status: 502 });
  }
}
