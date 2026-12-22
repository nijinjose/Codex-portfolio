# Codex Portfolio

[![Deploy](https://github.com/nijinjose/Codex-portfolio/actions/workflows/jekyll.yml/badge.svg)](https://github.com/nijinjose/Codex-portfolio/actions/workflows/jekyll.yml)

Portfolio of Nijin Jose, ML systems engineer. Built with Jekyll and hosted on GitHub Pages.

**Live:** https://nijinjose.github.io/Codex-portfolio/

## Development

Requires Ruby 3.2+. The checks also need Node 22+ and Chrome.

```sh
bundle install
bundle exec jekyll serve        # http://localhost:4000/Codex-portfolio/

bundle exec jekyll build
node tests/check-site.mjs       # links, scripts, layout and contrast
```

## Structure

| Path | Contents |
|---|---|
| `_data/` | Experience, tools and research |
| `_includes/home/` | Homepage sections |
| `_projects/`, `_posts/` | Case studies and articles |
| `_layouts/`, `_sass/`, `assets/` | Templates, styles and static files |
| `tests/` | Site checks |

## Deployment

Every branch is built and checked. Merging to `main` publishes the site if the checks pass.
