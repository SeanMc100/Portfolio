# Portfolio

Plain HTML, CSS and JS. There's no build step, so you can open `index.html` directly in a browser.

## Where things live

| To change…                              | Edit                        |
| --------------------------------------- | --------------------------- |
| Any text, stat, project, link or image  | `assets/js/content.js`      |
| Colors, fonts, spacing, radii, shadows  | `assets/css/tokens.css`     |
| Layout and component styling            | `assets/css/styles.css`     |
| Markup of a card, device frame, section | `assets/js/components.js`   |
| Page assembly and interactions          | `assets/js/app.js`          |

Lines marked `// PLACEHOLDER` in `content.js` contain invented copy. Replace them.

## Adding a project

Copy one of the objects in `projects` within `content.js` and give it a unique `id`. Its case-study page is generated automatically at `project.html?id=<id>`.

- `platform`: e.g. `["iOS", "watchOS"]`. The filter tabs on the home page are built from these values.
- `devices`: which frames to show (`phone`, `watch`, `tablet`, `desktop`). Each one has a `screens` array.
- `screens`: image paths such as `"assets/img/tempo/home.png"`. Use `null` to show a generated placeholder.
  - iPhone screenshots: 9 : 19.5 (e.g. 1179 × 2556)
  - Desktop: 16 : 10 (e.g. 1920 × 1200)
  - Watch: 41 : 50 (e.g. 410 × 502)
  - iPad (landscape): 4 : 3
- `accent`: tints the card, the placeholder UI and the project page.
- `featured: true`: makes the card span the full width on the home page.
- `icon`: optional path to the real app icon. Without one, the site shows a monogram.

## Theme

Light is the default. The moon/sun button toggles dark mode and remembers the choice. Every color has a dark override in `tokens.css`.
