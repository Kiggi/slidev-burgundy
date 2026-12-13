# slidev-theme-burgundy

A [Slidev](https://sli.dev) theme in night bordeaux, dusty taupe and white smoke, with Fraunces headings, Manrope text and JetBrains Mono code. It has every built-in Slidev layout, under the same names and slots, so an existing deck switches over without edits, plus ten extra layouts.

## Use it

The theme is published to GitHub Packages as `@kiggi/slidev-theme-burgundy`. GitHub Packages needs a sign-in even for public packages, so add an `.npmrc` next to your deck:

```ini
@kiggi:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

`GITHUB_TOKEN` must be a GitHub token with the `read:packages` scope. Then install the theme:

```bash
npm i -D @kiggi/slidev-theme-burgundy
```

```yaml
---
theme: '@kiggi/slidev-theme-burgundy'
themeConfig:
  footer: "Your company"   # left side of the footer on every slide
---
```

To see every layout, run `npm install` then `npm run dev` in this repository. That opens `example.md`, which shows all 30 slides.

## Release a new version

Push a tag such as `v0.2.0`. The Package workflow builds the example deck, sets the package version from the tag and publishes it to GitHub Packages. Every push and pull request also runs the build, without publishing. You can also start a publish by hand from the Actions tab, which uses the version in `package.json`.

## Layouts

Every layout takes `tone: light | dark | wine` to change its background. Each has a default, listed below.

### Slidev built-ins

| Layout | Tone | Notes |
| --- | --- | --- |
| `cover` | dark | Bordeaux band on the right; `image:` fills the band. |
| `intro` | light | `meta:` list of `{ label, value }` for presenter, role, contact. |
| `section` | wine | `number:` shows a big section number. |
| `default` | light | Title and any content. |
| `center` | dark | Content centred. |
| `statement` | light | One bold idea; `*italic*` words turn bordeaux. |
| `fact` | wine | The h1 is shown as a big number. |
| `quote` | wine | h1 or blockquote is the quote; next paragraph is the attribution. |
| `two-cols` | light | Default slot left, `::right::`. |
| `two-cols-header` | dark | Default slot header, `::left::`, `::right::`, `::bottom::`. |
| `image` | dark | `image:`, `backgroundSize:`; full-bleed picture. |
| `image-left` / `image-right` | light / dark | `image:`, `backgroundSize:`. |
| `iframe` | light | `url:`, `scale:`; page in a browser frame. |
| `iframe-left` / `iframe-right` | dark / light | `url:`, `scale:`. |
| `full` | dark | No padding, no footer. |
| `none` | | No styling at all. |
| `end` | wine | Says "Thank you" if left empty. |

### Extras

| Layout | Tone | Notes |
| --- | --- | --- |
| `agenda` | light | `items:` list of `{ title, text }`, numbered for you. |
| `stats` | dark | `stats:` list of `{ value, label }`. |
| `three-cols` | light | Default slot title, `::left::`, `::center::`, `::right::` as cards. |
| `comparison` | dark | `::left::` / `::right::`; labels from `leftLabel` / `rightLabel` (Before / After). |
| `timeline` | dark | `steps:` list of `{ when, title, text }`. |
| `chart` | light | `data:` list of `{ label, value, display? }`, `highlight:`, `big:`; or your own chart in `::chart::`. |
| `code` | dark | Text in the default slot, code block in `::right::`. |
| `team` | light | `people:` list of `{ name, role, image?, initials? }`. |
| `image-caption` | dark | Full-bleed `image:` with a shaded headline over it. |
| `qna` | dark | Cover-style close; `contact:` list of lines. |

Tables in any layout get the theme's table style.

## Writing slides

- `###### Label` (h6) is the small uppercase label above a title.
- The footer shows `themeConfig.footer` on the left and the page number on the right. On any slide, `footer:` and `footerRight:` replace them, and `footer: false` hides the footer.
- `<BarChart :data="[...]" />` can be used on any slide.
- Colours are CSS variables: `--b-black`, `--b-wine`, `--b-smoke`, `--b-taupe`, `--b-stone`. Inside a layout, `--b-fg`, `--b-soft` and `--b-accent` follow its tone.

## License

MIT
