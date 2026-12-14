# Phan Khac Bao Nghia — Portfolio

A responsive portfolio site for **Phan Khac Bao Nghia**, built with HTML, CSS, and JavaScript and deployed to GitHub Pages.

## Live projects

The **Workbench** section reads public repositories from the GitHub REST API each time a visitor opens the site. It shows the six most recently pushed, non-fork, non-archived repositories, along with language, stars, and latest push date. The profile stats are generated from the same response, so new public work appears without editing the page.

The project list needs no token. If GitHub's public API is unavailable or rate-limited, the page displays a link to the profile's repository list instead.

## Local preview

Open `index.html` in a browser, or start a local server from the repository root:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize the site

- Edit the introduction and contact links in `index.html`.
- Update the expertise cards with your preferred technologies in `index.html`.
- Adjust colors, typography, and responsive styles in `styles.css`.
- The account used for the live project list is configured in `script.js`.

## GitHub Pages deployment

The workflow at `.github/workflows/pages.yml` deploys the site when changes are pushed to `main`. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source if it is not already selected.
