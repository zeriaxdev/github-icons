# GitHub Icons

A browser extension that replaces GitHub's generic file and folder icons with distinct, colorful glyphs — so your repo tree is readable at a glance.

Learn more at [githubicons.com](https://githubicons.com/).

## Icon Themes

Choose from eleven icon themes in the extension popup:

| Theme | Icons | Source |
|-------|-------|--------|
| **Material Icon Theme** | 1,200+ | [material-icon-theme](https://github.com/PKief/vscode-material-icon-theme) |
| **VSCode Icons** | 930+ | [vscode-icons](https://github.com/vscode-icons/vscode-icons) |
| **Seti UI** | 150+ | [seti-ui](https://github.com/jesseweed/seti-ui) |
| **Symbols** | 240+ | [vscode-symbols](https://github.com/misolori/vscode-symbols) |
| **Catppuccin** | 650+ | [catppuccin/vscode-icons](https://github.com/catppuccin/vscode-icons) |
| **Great Icons** | 290+ | [vscode-great-icons](https://github.com/EmmanuelBeziat/vscode-great-icons) |
| **Mizu Icons** | 700+ | [cdfzo/mizu](https://codeberg.org/cdfzo/mizu) |
| **Icons - Maintained** | 750+ | [yusifaliyevpro/vscode-icons](https://github.com/yusifaliyevpro/vscode-icons) |
| **JetBrains** | 90+ | [ardonplay/vscode-jetbrains-icon-theme](https://github.com/ardonplay/vscode-jetbrains-icon-theme) |
| **Charmed** | 240+ × 4 variants (Base, Light, Soft, Warm) | [littensy/charmed-icons](https://github.com/littensy/charmed-icons) |
| **Pierre Icons** | Complete (color), Standard (monochrome), Minimal; light/dark variants | [pierrecomputer/vscode-icons](https://github.com/pierrecomputer/vscode-icons) |

Pierre file icons are MIT licensed. Their copyright and license notice is retained in `src/data/pierre/LICENSE.md` and packaged as `licenses/pierre-icons-MIT.txt`.

## Install

[**Chrome Web Store**](https://chromewebstore.google.com/detail/github-icons/hjhebcpkgfacibbiohdccepipeekkjlj)

Safari and Firefox versions should be available soon!

Or build and load it locally:

```bash
git clone https://github.com/g-icons/github-icons
cd github-icons
npm install
npm run build
```

Then open `chrome://extensions`, enable Developer mode, and load `output/chrome-mv3` as an unpacked extension.

## Development

```bash
npm install
npm run dev          # dev server with hot reload
npm run build        # production build
npm run compile      # type check
npm run chrome       # build + zip for Chrome Web Store
```
