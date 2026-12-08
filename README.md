# Abhinav Yadav: portfolio site

A static, frontend-only portfolio: plain HTML, CSS and a few lines of JavaScript. No build step.

## Files

- `index.html`: the page
- `styles.css`: styles, with light and dark themes
- `script.js`: theme toggle and footer year

Positioning: the copy leads with general backend and distributed-systems engineering; finance-domain detail stays in the work bullets, diagram caption and one skills row. No client names, internal system names or client data appear anywhere.
- `assets/Abhinav_Yadav_Resume.pdf`: the résumé linked from the page
- `assets/favicon.svg`: tab icon
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Publish on GitHub Pages

1. Create a repository named `thekhurapaatimind.github.io` (your GitHub username plus `.github.io`). The site will then live at `https://thekhurapaatimind.github.io`. Any other repository name works too; the site then lives at `https://thekhurapaatimind.github.io/<repo-name>/`.
2. Upload every file in this folder to the repository's root, keeping the `assets` folder.
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then **Save**.
4. Wait a minute or two, then open the address shown on that page.

## Update

- Replace `assets/Abhinav_Yadav_Resume.pdf` with a newer résumé (same file name) and push.
- Edit text directly in `index.html`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.
