# Venezuela Central Asia Dashboard

Interactive static dashboard on the export potential of fish products, seafood, seaweed and agar agar from Venezuela to Kazakhstan, Kyrgyzstan and Uzbekistan.

Интерактивный статический сайт-презентация о потенциале экспорта рыбной продукции, морепродуктов, водорослей и агар-агара из Венесуэлы в Казахстан, Кыргызстан и Узбекистан.

The project is fully static: no backend, no database, no API keys, no Google Maps, no paid services. All data is stored locally in `src/data`.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

Vite will print a local URL, usually:

```bash
http://localhost:5173
```

If Windows PowerShell blocks `npm` because of execution policy, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Production Build

```bash
npm run build
```

The static production files will be generated in:

```bash
dist
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
  components/   reusable dashboard components
  data/         local TypeScript data arrays
  sections/     page sections
  App.tsx       application composition
  main.tsx      React entry point
```

## GitHub Repository Setup

Create a new empty repository on GitHub, then run:

```bash
git init
git add .
git commit -m "Initial interactive trade dashboard"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY_NAME.git
git push -u origin main
```

If GitHub CLI is installed and authenticated, the prepared command is:

```bash
gh repo create venezuela-central-asia-dashboard --public --source=. --remote=origin --push
```

Do not run this command until you are ready to create and push the public repository.

## Deploy to Vercel

Vercel settings:

- Framework Preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

Steps:

1. Push the project to GitHub.
2. Open Vercel and select **New Project**.
3. Import the GitHub repository.
4. Confirm the settings above.
5. Deploy.

CLI option:

```bash
npm install -g vercel
vercel
vercel --prod
```

## Deploy to Netlify

Netlify settings:

- Build command: `npm run build`
- Publish directory: `dist`

Steps:

1. Push the project to GitHub.
2. Open Netlify and select **Add new site**.
3. Import the repository.
4. Confirm the settings above.
5. Deploy.

CLI option:

```bash
npm install -g netlify-cli
netlify deploy
netlify deploy --prod
```

When Netlify asks for the publish directory, use:

```bash
dist
```

## Deploy to GitHub Pages

### Option 1: gh-pages package

The project includes:

```bash
npm run deploy:gh-pages
```

For a GitHub Pages project site at:

```text
https://USERNAME.github.io/REPOSITORY_NAME/
```

set the Vite base path in `vite.config.ts` before deploying:

```ts
export default defineConfig({
  plugins: [react()],
  base: '/REPOSITORY_NAME/',
});
```

For Vercel and Netlify, keep:

```ts
base: '/',
```

### Option 2: GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

In GitHub, open **Settings -> Pages** and select **GitHub Actions** as the source.

## Data Note

This is a preliminary analytical dashboard. Demonstration indicators in `src/data` are intended for presentation and strategic analysis. Official tariff rates, customs requirements and trade values must be verified against official sources before legal, customs or commercial use.
