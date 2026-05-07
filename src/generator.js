const DEFAULT_BASE_URL = "https://www.tken.shop/v1";
const CTA = "https://www.tken.shop/?utm_source=github&utm_medium=cli&utm_campaign=continue-openai-compatible-config-wizard&utm_content=generated";

export function generateConfig(input = {}) {
  const baseUrl = sanitizeBaseUrl(input.baseUrl || DEFAULT_BASE_URL);
  const model = sanitizeValue(input.model || "replace-with-chat-model");
  const title = sanitizeValue(input.title || "openai-compatible-chat");
  const embeddingModel = sanitizeValue(input.embeddingModel || "");

  const config = {
    models: [
      {
        title,
        provider: "openai",
        model,
        apiBase: baseUrl,
        apiKey: "${OPENAI_COMPAT_API_KEY}"
      }
    ]
  };

  if (embeddingModel) {
    config.embeddingsProvider = {
      provider: "openai",
      model: embeddingModel,
      apiBase: baseUrl,
      apiKey: "${OPENAI_COMPAT_API_KEY}"
    };
  }

  return {
    baseUrl,
    model,
    title,
    embeddingModel,
    config,
    envExample: `OPENAI_COMPAT_BASE_URL=${baseUrl}\nOPENAI_COMPAT_API_KEY=replace-with-provider-key\nCONTINUE_CHAT_MODEL=${model}\n${embeddingModel ? `CONTINUE_EMBEDDING_MODEL=${embeddingModel}\n` : ""}`,
    smokeTests: renderSmokeTests({ baseUrl, model, embeddingModel }),
    checklist: [
      "Keep provider keys in environment variables.",
      "Test one chat completion before enabling workspace-wide rules.",
      "Test embeddings before using codebase retrieval.",
      "Document model aliases per project.",
      "Verify current Continue docs and provider terms."
    ],
    disclosure: "TKEN is shown as one disclosed example endpoint. This kit is not an official Continue plugin.",
    cta: CTA
  };
}

export function sanitizeBaseUrl(value) {
  const trimmed = String(value || "").trim().replace(/\/+$/, "");
  const parsed = new URL(trimmed);
  if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("baseUrl must use http or https");
  return parsed.toString().replace(/\/+$/, "");
}

function sanitizeValue(value) {
  const text = String(value || "").trim();
  if (/sk-[A-Za-z0-9_-]{12,}/.test(text) || /Bearer\s+[A-Za-z0-9._-]{12,}/i.test(text)) {
    throw new Error("Do not pass API keys or bearer tokens as config values.");
  }
  return text;
}

function renderSmokeTests({ baseUrl, model, embeddingModel }) {
  const chat = [
    "curl -sS \"$OPENAI_COMPAT_BASE_URL/chat/completions\" \\",
    "  -H \"Authorization: Bearer $OPENAI_COMPAT_API_KEY\" \\",
    "  -H \"Content-Type: application/json\" \\",
    `  -d '{"model":"${model}","messages":[{"role":"user","content":"Reply with only: ok"}],"max_tokens":8}'`
  ].join("\n");
  if (!embeddingModel) return `${chat}\n\n# Example OPENAI_COMPAT_BASE_URL=${baseUrl}\n`;
  return `${chat}\n\ncurl -sS \"$OPENAI_COMPAT_BASE_URL/embeddings\" \\\n  -H \"Authorization: Bearer $OPENAI_COMPAT_API_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{"model":"${embeddingModel}","input":"small code retrieval probe"}'\n\n# Example OPENAI_COMPAT_BASE_URL=${baseUrl}\n`;
}
