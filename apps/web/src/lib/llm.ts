// GAFFER Multi-Provider AI Router with Automatic Failover + Multimodal Vision + ElevenLabs Voice

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content:
    | string
    | Array<
        | { type: "text"; text: string }
        | { type: "image_url"; image_url: { url: string } }
      >;
}

interface ProviderAttempt {
  name: string;
  url: string;
  apiKey: string;
  model: string;
  supportsVision: boolean;
}

function buildChain(needsVision: boolean): ProviderAttempt[] {
  const attempts: ProviderAttempt[] = [];
  const push = (name: string, url: string, key: string | undefined, model: string, supportsVision: boolean) => {
    const clean = (key || "").trim();
    if (!clean) return;
    if (needsVision && !supportsVision) return;
    attempts.push({ name, url, apiKey: clean, model, supportsVision });
  };

  if (needsVision) {
    push("openai-primary", "https://api.openai.com/v1/chat/completions", process.env.OPENAI_API_KEY, "gpt-4o-mini", true);
    push("openai-fallback", "https://api.openai.com/v1/chat/completions", process.env.OPENAI_API_KEY_FALLBACK, "gpt-4o-mini", true);
    push("openrouter", "https://openrouter.ai/api/v1/chat/completions", process.env.OPENROUTER_API_KEY, "openai/gpt-4o-mini", true);
    return attempts;
  }

  push("groq-primary", "https://api.groq.com/openai/v1/chat/completions", process.env.GROQ_API_KEY, "openai/gpt-oss-120b", false);
  push("groq-fallback", "https://api.groq.com/openai/v1/chat/completions", process.env.GROQ_API_KEY_FALLBACK, "openai/gpt-oss-20b", false);
  push("openai-primary", "https://api.openai.com/v1/chat/completions", process.env.OPENAI_API_KEY, "gpt-4o-mini", true);
  push("openai-fallback", "https://api.openai.com/v1/chat/completions", process.env.OPENAI_API_KEY_FALLBACK, "gpt-4o-mini", true);
  push("openrouter", "https://openrouter.ai/api/v1/chat/completions", process.env.OPENROUTER_API_KEY, "openai/gpt-4o-mini", true);
  push("nvidia-nim", "https://integrate.api.nvidia.com/v1/chat/completions", process.env.NVIDIA_API_KEY, "meta/llama-3.3-70b-instruct", false);
  return attempts;
}

export async function runGafferLLM(opts: {
  messages: ChatMessage[];
  needsVision?: boolean;
  temperature?: number;
  maxTokens?: number;
}): Promise<{ ok: boolean; text: string; provider: string; model: string; error?: string }> {
  const chain = buildChain(Boolean(opts.needsVision));
  if (!chain.length) {
    return {
      ok: false,
      text: "",
      provider: "none",
      model: "none",
      error: "No live AI provider keys are configured on this server yet. Add GROQ_API_KEY, OPENAI_API_KEY, or OPENROUTER_API_KEY in Vercel env vars.",
    };
  }

  let lastErr = "All configured providers failed";
  for (const p of chain) {
    try {
      const res = await fetch(p.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${p.apiKey}`,
        },
        body: JSON.stringify({
          model: p.model,
          messages: opts.messages,
          temperature: opts.temperature ?? 0.35,
          max_tokens: opts.maxTokens ?? 1100,
        }),
        signal: AbortSignal.timeout(28000),
      });
      const data = (await res.json().catch(() => ({}))) as {
        choices?: Array<{ message?: { content?: string } }>;
        error?: { message?: string };
      };
      if (res.ok && data.choices?.[0]?.message?.content) {
        return {
          ok: true,
          text: data.choices[0].message.content,
          provider: p.name,
          model: p.model,
        };
      }
      lastErr = `${p.name} HTTP ${res.status}: ${data.error?.message || "request failed"}`;
    } catch (err) {
      lastErr = `${p.name}: ${err instanceof Error ? err.message : String(err)}`;
    }
  }
  return { ok: false, text: "", provider: "failover-exhausted", model: "none", error: lastErr };
}

export async function synthesizeVoiceBrief(text: string): Promise<{ ok: boolean; audioUrl?: string; error?: string }> {
  const key = (process.env.ELEVENLABS_API_KEY || "").trim();
  if (!key) return { ok: false, error: "ELEVENLABS_API_KEY not configured." };
  try {
    const clean = text.replace(/\[[^\]]+\]/g, "").slice(0, 950);
    const res = await fetch("https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM", {
      method: "POST",
      headers: {
        "xi-api-key": key,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: clean,
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) return { ok: false, error: `ElevenLabs HTTP ${res.status}` };
    const buf = Buffer.from(await res.arrayBuffer());
    return { ok: true, audioUrl: `data:audio/mpeg;base64,${buf.toString("base64")}` };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
