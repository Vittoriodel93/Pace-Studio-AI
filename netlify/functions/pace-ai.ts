import type { Handler } from "@netlify/functions";

type RequestBody = {
  task?: "improve-prompt" | "assistant";
  prompt?: string;
  mode?: "image" | "video" | "audio";
};

const json = (statusCode: number, payload: Record<string, unknown>) => ({
  statusCode,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  },
  body: JSON.stringify(payload)
});

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { ...json(405, { error: "METHOD_NOT_ALLOWED", message: "Usa POST." }), headers: { ...json(405, {}).headers, Allow: "POST" } };
  }

  let body: RequestBody;
  try {
    body = JSON.parse(event.body || "{}") as RequestBody;
  } catch {
    return json(400, { error: "INVALID_JSON", message: "Richiesta non valida." });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const task = body.task || "assistant";
  const mode = body.mode || "image";
  if (!prompt || prompt.length > 5000) {
    return json(400, { error: "INVALID_PROMPT", message: "Inserisci un testo da 1 a 5.000 caratteri." });
  }
  if (!["improve-prompt", "assistant"].includes(task) || !["image", "video", "audio"].includes(mode)) {
    return json(400, { error: "INVALID_REQUEST", message: "Tipo di richiesta non supportato." });
  }

  // OpenAI and compatible providers are selected server-side. No API key reaches the browser.
  const apiKey = process.env.PACE_AI_API_KEY || process.env.OPENAI_API_KEY;
  const baseUrl = (process.env.PACE_AI_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
  const model = process.env.PACE_AI_MODEL || "gpt-4o-mini";
  const providerName = process.env.PACE_AI_PROVIDER || (baseUrl.includes("api.openai.com") ? "OpenAI" : "Provider compatibile OpenAI");

  if (!apiKey) {
    return json(503, {
      error: "PACE_AI_NOT_CONFIGURED",
      message: "Pace AI Engine non è ancora collegato. Configura PACE_AI_API_KEY nelle variabili ambiente di Netlify."
    });
  }

  const systemPrompt = task === "improve-prompt"
    ? `Sei Pace AI Engine, assistente creativo. Migliora il prompt per generare contenuti ${mode}. Mantieni l'intento originale, rendilo preciso, visivo e utilizzabile da un modello generativo. Rispondi solo con il prompt migliorato, nella stessa lingua dell'utente. Non aggiungere spiegazioni o virgolette.`
    : "Sei Pace AI Engine, l'assistente creativo di Pace Studio. Aiuta l'utente a ideare e preparare contenuti creativi in modo chiaro e concreto.";

  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: systemPrompt }, { role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1200
      }),
      signal: AbortSignal.timeout(45000)
    });

    const result = await upstream.json().catch(() => ({})) as {
      choices?: { message?: { content?: string } }[];
      error?: { message?: string };
    };
    if (!upstream.ok) {
      return json(upstream.status === 429 ? 429 : 502, {
        error: "PROVIDER_REQUEST_FAILED",
        message: result.error?.message || "Il provider AI non ha accettato la richiesta."
      });
    }

    const text = result.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) {
      return json(502, { error: "EMPTY_PROVIDER_RESPONSE", message: "Il provider non ha restituito una risposta utilizzabile." });
    }

    return json(200, { text: text.trim(), provider: providerName, model });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "Il provider AI ha impiegato troppo tempo. Riprova."
      : "Impossibile raggiungere il provider AI. Verifica la configurazione.";
    return json(502, { error: "PROVIDER_UNREACHABLE", message });
  }
};
