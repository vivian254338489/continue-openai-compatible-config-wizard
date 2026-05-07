#!/usr/bin/env sh
set -eu

curl -sS "$OPENAI_COMPAT_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $OPENAI_COMPAT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"replace-with-chat-model","messages":[{"role":"user","content":"Reply with only: ok"}],"max_tokens":8}'

curl -sS "$OPENAI_COMPAT_BASE_URL/embeddings" \
  -H "Authorization: Bearer $OPENAI_COMPAT_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"replace-with-embedding-model","input":"small code retrieval probe"}'
