# Linux Guru · Jitendra Choudhary

A React portfolio built with Vite. Use Node.js 24 and npm. From the folder containing package.json, run

    npm ci
    npm run dev

Open the local address printed by Vite. Saving changes refreshes the development preview. The root index.html is Vite’s entry shell. Page content and interactions live in src.

## Production preview

    npm run build
    npm run preview

Vite creates dist/ with the compiled JavaScript, CSS, font and public résumé. Use the preview server to check the build.

## Editing guide

- src/App.jsx contains the navigation, hero, About text, theme and section layout.
- src/components/ contains the globe, technology strip, tabs, skills, projects, experience timeline, education and contact components.
- src/data/experience.js holds the timeline and detailed responsibilities. Keep company names consistent between the two.
- src/styles.css defines the palette, responsive layout and animation settings.
- src/assets/Jitendra-Choudhary.pdf is the public résumé. Replace it with a sanitized PDF of the same name.
- src/assets/dots.json is precomputed globe geometry from Natural Earth via world-atlas. Routes are decorative. Icons use Lucide and Simple Icons. Manrope is bundled through Fontsource.

## Deploy on GitHub Pages

1. Create a GitHub repository and use main as the default branch.
2. Put the contents of the linux-guru folder at the root of the repository, including .github/workflows/pages.yml, .gitignore and package-lock.json. Keep node_modules and dist out of Git.
3. In Settings → Pages, choose GitHub Actions as the deployment source.
4. Push to main or run Deploy portfolio from the Actions tab.
5. Open the deployment URL and verify the résumé link, navigation and theme switch. Future pushes to main rebuild the site.

For other static hosts, use npm run build as the build command and dist as the publish directory.
