import fs from 'node:fs/promises'
import path from 'node:path'
import pkg from '../package.json' with { type: 'json' }
import { createPorcelainTheme } from './helpers.mjs'

const lightTheme = createPorcelainTheme({
  name: 'Porcelain Light',
  appearance: 'light',
}, {
  text: {
    default: '#314158ff',
    muted: '#62748eff',
    dimmed: '#90a1b9ff',
  },
  bg: {
    default: '#ffffffff',
    elevated: '#f7f9fcff',
  },
  border: {
    default: '#e2e8f0ff',
    stroked: '#cad5e2ff',
  },
  red: '#b12f4bff',
  scarlet: '#cb616aff',
  orange: '#d56f34ff',
  yellow: '#bd883dff',
  green: '#4d8d3fff',
  cyan: '#398e9dff',
  blue: '#4372d1ff',
  magenta: '#8c57d1ff',
})

const darkTheme = createPorcelainTheme({
  name: 'Porcelain Dark',
  appearance: 'dark',
}, {
  text: {
    default: '#e2e8f0ff',
    muted: '#90a1b9ff',
    dimmed: '#62748eff',
  },
  bg: {
    default: '#0f172bff',
    elevated: '#151f33ff',
  },
  border: {
    default: '#1d293dff',
    stroked: '#314158ff',
  },
  red: '#f38ba8ff',
  scarlet: '#eba0acff',
  orange: '#fab387ff',
  yellow: '#f9e2afff',
  green: '#a6e3a1ff',
  cyan: '#74c7ecff',
  blue: '#89b4faff',
  magenta: '#cba6f7ff',
})

const themeFamily = {
  $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
  name: 'Porcelain',
  author: pkg.author,
  themes: [
    lightTheme,
    darkTheme,
  ],
}

await fs.mkdir(
  path.resolve(import.meta.dirname, '../themes'),
  { recursive: true },
)
await fs.writeFile(
  path.resolve(import.meta.dirname, '../themes/porcelain.json'),
  JSON.stringify(themeFamily, null, 2) + '\n',
)
