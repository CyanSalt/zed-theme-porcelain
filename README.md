# zed-theme-porcelain

<p align="center">
<img src="icon.png" alt="Icon" width="96" height="96"><br>
<img width="1024" alt="Porcelain Light Screenshot" src="screenshots/porcelain-light.png"><br>
<img width="1024" alt="Porcelain Dark Screenshot" src="screenshots/porcelain-dark.png">
</p>

Inspired by
- Interface contrast from [Vitesse Theme](https://github.com/antfu/vscode-theme-vitesse)
- Hue of the token coloring from [Boxy Theme Kit](https://github.com/trongthanh/vscode-boxythemekit)
- Palette modified from [Catppuccin](https://github.com/catppuccin/catppuccin)
- Color levels of foreground and background from [Nuxt UI](https://ui.nuxt.com/).

Also see [vscode-theme-porcelain](https://github.com/CyanSalt/vscode-theme-porcelain).

## Installation

This extension has not been released yet since Zed does not support extensions with a build process currently. You can install this extension manually in the following ways:

- Clone or download the source code of this repository

- Execute the following commands in the extension's source code directory:

```sh
pnpm install
pnpm run build
```

- Press `Command/Ctrl` + `Shift` + `P`, select `zed: install dev extension`, and then select the extension's source code directory in Zed.

## Usage

```jsonc
// Zed settings
{
  "theme": {
    "mode": "system",
    "light": "Porcelain Light",
    "dark": "Porcelain Dark"
  }
}
```

## Recommendation

### Icon Theme

- File Icon Theme: [Catppuccin](https://github.com/catppuccin/zed) (Latte for light, Mocha for dark)

```jsonc
// Zed settings
{
  "icon_theme": {
    "mode": "system",
    "light": "Catppuccin Latte",
    "dark": "Catppuccin Mocha"
  }
}
```

### Font

I use [Fira Code](https://github.com/tonsky/FiraCode) with ligatures enabled, but these fonts are also quite interesting:

- [Annotation Mono](https://github.com/qwerasd205/AnnotationMono): A monospaced font with handwriting-style characters.
- [Input Mono](https://input.djr.com/): A monospaced font with a modern look.

### Terminal

Porcelain themes include terminal colors. It looks fantastic when used with [Starship](https://starship.rs/).
