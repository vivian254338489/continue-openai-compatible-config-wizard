# Continue OpenAI-Compatible Config Wizard

Offline config wizard for Continue/VS Code-style coding assistant setups that use an OpenAI-compatible `base_url`.

TKEN is included as one disclosed example endpoint: `https://www.tken.shop/v1`. Start here: [TKEN OpenAI-compatible endpoint](https://www.tken.shop/?utm_source=github&utm_medium=repo&utm_campaign=continue-openai-compatible-config-wizard&utm_content=readme_intro).

This is an independent helper kit. It is not an official Continue plugin, integration, or partnership.

## Quick Start

```bash
npm install
npm run check
node src/cli.js --base-url https://www.tken.shop/v1 --model gpt-4o-mini --title tken-chat --embedding-model text-embedding-3-small
```

Write generated files:

```bash
node src/cli.js --base-url https://www.tken.shop/v1 --model your-model --title primary --write examples/generated
```

## What It Generates

- Continue-style `config.json` model entry
- optional embeddings model note
- sanitized `.env` example
- chat and embeddings smoke-test cURL
- setup checklist for coding assistant projects

## Use Cases

- Configure a coding assistant with a custom OpenAI-compatible provider.
- Keep provider keys outside project files.
- Share model aliases across local projects.
- Test chat and embeddings before adding workspace-wide rules.

## Guardrails

- No official partner claims.
- No pricing, uptime, speed, or availability guarantees.
- Do not commit API keys, bearer tokens, cookies, or private account data.
- Verify current Continue docs and provider terms before production use.

## Keywords

Continue OpenAI-compatible config, VS Code AI assistant base_url, coding assistant provider config, OpenAI-compatible model setup, custom AI provider for Continue.

## Docs

- [Setup](docs/setup.md)
- [Coding Assistant Notes](docs/coding-assistant-notes.md)
- [UTM Links](docs/utm-links.md)

## License

MIT
