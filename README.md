<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1o63_BZIt534wfyZ7HpvYcRG5Nm4iScWz

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Dental landing pages

Edit the Spanish and Catalan copy together in `src/dental/content.mjs`; both
pages use the template in `src/dental/page.mjs`. The npm development and build
scripts generate static HTML and a scoped-by-entry-point Tailwind stylesheet
before Angular starts. The generated inputs are ignored by Git and copied to
the output root by Angular, so direct loads on GitHub Pages need no rewrites.

- ES: `/clinicas-dentales.html` (also the `x-default` alternate)
- CA: `/cliniques-dentals.html`

Run `npm run build -- --configuration=production` and serve `dist/` locally
to review both direct URLs and the existing Angular app.
