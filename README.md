# rvskishore28.github.io

[![CI](https://github.com/rvskishore28/rvskishore28.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/rvskishore28/rvskishore28.github.io/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

My personal portfolio, live at **https://rvskishore28.github.io**.

A small static site (HTML, CSS, vanilla JS) hosted on GitHub Pages. The project list is pulled live from my public GitHub repositories, so new projects appear automatically.

## Structure

| File | Purpose |
|---|---|
| `index.html` | Page markup |
| `styles.css` | Styling, with automatic light/dark mode |
| `app.js` | Fetches and renders public repositories |

## Quality checks

Every push and pull request runs [CI](.github/workflows/ci.yml): HTML validation with `html-validate` and a link check with `lychee`. Dependabot keeps the workflow actions up to date.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## License

[MIT](LICENSE)
