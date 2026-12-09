# Editing and rebuilding

The parent folder contains the ready-to-host site. To rebuild from this source with Node.js and npm:

1. Create a `public` folder in this `source` directory and copy the following from the parent folder into it: `art/`, `audio/`, `fonts/`, and `countries.geojson`.
2. Run `npm install`, then `npm run build` from this `source` directory.
3. The rebuilt static website will be in `dist/`. Upload its contents to your Pages branch.

The `--base=./` build and relative media paths are intentional so GitHub Pages can serve the site from a repository subpath. The `source` folder is optional for hosting.
