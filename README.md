# The Birth of the Shakti Peethas

This folder is a complete static website. The browser runs the bundled HTML, CSS and JavaScript; all images, audio, fonts and geographical data are included. It does not require a ChatGPT account or backend.

## Publish with GitHub Pages

1. Extract the ZIP. Upload **the contents of this folder** to the root of a GitHub repository, including `index.html`, `assets`, `art`, `audio`, `fonts`, `countries.geojson` and `.nojekyll`. Keep the folder structure intact.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
3. Open the Pages URL GitHub displays after deployment. This build works both at a domain root and in a repository subpath.

To test locally, serve the folder over HTTP, for example `python3 -m http.server 8000`, and visit `http://localhost:8000/`. Browsers restrict scripts and map-data loading when opening `index.html` directly as a local file.

## Sound and references

Most browsers block autoplay until a visitor clicks or taps the page. Sound is enabled by default and begins after that interaction when required. Source and media credits are available in the site’s References section and below photographs. Font licenses are in `fonts/`. Links to external references require an internet connection; the website itself is static.

## Editable source

The `source/` folder contains the React and TypeScript source and package manifest for people who want to make code changes. The website is already built; no Node.js installation is needed to host the files. See `source/README.md` for rebuilding.
