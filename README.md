# Dhaval Zala — Developer Portfolio

[Live portfolio](https://dhavalll18.github.io/portfolio.dev/)

Responsive, static developer portfolio with a liquid-glass dark/light interface, AI-assisted studio portrait based on Dhaval’s own photo, interactive project case studies, real screenshots, architecture flows, technical toolkit, experience, education and printable résumé.

## Run locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. No build step or API key is needed.

## Interaction

- Optical glass surfaces, pill navigation, responsive studio-portrait hero and lightweight WebP image.
- Keyboard-accessible project tabs, including arrow-key navigation.
- Quick navigation via Ctrl/Cmd + K; searchable list of sections and links.
- Persisted theme preference, responsive navigation, visible focus states, reduced-motion handling.
- Real project screens and public demo links. The support public demo uses fictional data and keyword retrieval; authenticated workspace has Gemini RAG functionality.

## Tests

GitHub Actions executes browser checks at 360, 390, 768 and 1366 pixels for theme persistence, navigation, project tabs, detail expansion, keyboard actions, image loading, horizontal overflow and the résumé link.

Public profile deliberately omits the phone and street address; professional email is included.

## Projects

- [NexGenSupport AI](https://github.com/Dhavalll18/NexGenSupport-AI)
- [NexGenCV AI](https://github.com/Dhavalll18/NexGenCV-AI)

