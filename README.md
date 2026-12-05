# tackcompute.org

The front page for [Tack](https://github.com/Kitware/tack): what Tack is,
what it is for, how fast it is, and how to install it. Everything practical
lives in the [documentation](https://kitware.github.io/tack/); this page
links there rather than repeating it.

## Layout

| Path | What it is |
|---|---|
| `site/` | The page, served as it is: `index.html`, `style.css`, `site.js`, `assets/`. No build step. |
| `site/CNAME` | The custom domain for GitHub Pages. |
| `site/assets/gyroid.py` | The higher-order example the page offers for download; it made the gyroid pictures. |
| `logo/` | The logo studies: three marks, each as symbol, wordmarks and favicons; `logo/README.md` says which file is for what. Close-hauled is the one in use. |
| `tools/knot.py` | The kernel that placed the trefoil's points. |
| `.github/workflows/pages.yml` | Publishes `site/` to GitHub Pages on every push to `main`. |

## Preview

```bash
python -m http.server -d site 8000
```

and open <http://localhost:8000>.

## The numbers

Every figure on the page comes from the documentation's
[performance page](https://kitware.github.io/tack/latest/performance/)
(`docs/performance.md` in the Tack repository), which says how each one was
measured. Update them from there, never anew here, and keep the page's rules:

- like for like only: Tack's CPU against VTK on the same threads, Tack's GPU
  against Viskores on the same GPU; never a GPU against a CPU;
- no comparison with a VTK filter that runs on one thread (`vtkCellSizeFilter`
  is left out for that reason);
- losses stay in.

## Pictures

`pieces.jpg` is the Tack documentation's gallery picture of a mixed mesh in
pieces. The others were rendered for this page from Tack's output.

## Logo

The page uses the Close-hauled mark from `logo/close-hauled/`: the wordmark
for a dark background in the header and footer, the symbol as the favicon
(SVG, with the 32-pixel PNG and the 512-pixel symbol as fallbacks). Copy a
changed file from `logo/` into `site/assets/` under the same name.
