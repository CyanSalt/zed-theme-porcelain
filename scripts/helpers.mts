import { colord } from 'colord'

export interface PorcelainColors {
  text: {
    default: string,
    muted: string,
    dimmed: string,
  },
  bg: {
    default: string,
    elevated: string,
  },
  border: {
    default: string,
    stroked: string,
  },
  red: string,
  scarlet: string,
  orange: string,
  yellow: string,
  green: string,
  cyan: string,
  blue: string,
  magenta: string,
}

export interface PorcelainThemeMetadata {
  name: string,
  appearance: 'light' | 'dark',
}

function statusColors(status: string, color: string) {
  return {
    [status]: color,
    [`${status}.background`]: colord(color).alpha(0x20 / 0xff).toHex(),
    [`${status}.border`]: colord(color).alpha(0x20 / 0xff).toHex(),
  }
}

function terminalColors(type: string, color: string, brightColor?: string) {
  return {
    [`terminal.ansi.${type}`]: color,
    [`terminal.ansi.bright_${type}`]: brightColor ?? color,
    [`terminal.ansi.dim_${type}`]: colord(color).alpha(0x90 / 0xff).toHex(),
  }
}

function playerColors(n: bigint, color: string) {
  return {
    [`players.${n}.cursor`]: color,
    [`players.${n}.background`]: color,
    [`players.${n}.selection`]: colord(color).alpha(0x3d / 0xff).toHex(),
  }
}

export function createPorcelainTheme(metadata: PorcelainThemeMetadata, colors: PorcelainColors) {
  const isLight = metadata.appearance === 'light'
  // const pureColor = isLight ? '#000000' : '#ffffff'
  // const grayColor = isLight ? '#222222' : '#eeeeee'

  const primaryColor = colors.blue

  const transparentColor = '#00000000'

  const foregroundColor = isLight ? colors.text.default : '#ffffff'
  const linkColor = primaryColor

  const errorColor = colors.red
  const warningColor = colors.orange
  const successColor = colors.green
  const infoColor = colors.blue
  const hintColor = colors.cyan

  const modifiedColor = colors.blue
  const deletedColor = colors.red
  const addedColor = colors.green
  const conflictColor = colors.yellow
  const renamedColor = colors.cyan

  const languageColors = {
    type: colors.yellow,
    function: colors.blue,
    comment: colors.text.dimmed,
    string: colors.green,
    keyword: colors.magenta,
    literal: colors.orange,
    operator: colors.cyan,
    key: colors.yellow,
    tag: colors.scarlet,
    attribute: colors.magenta,
    variable: colors.text.default,
    builtin: colors.red,
  }

  const style = {
    accents: [
      colors.blue,
      colors.cyan,
      colors.green,
      colors.red,
      colors.scarlet,
      colors.orange,
      colors.yellow,
      colors.magenta,
    ],
    // Surface
    background: colors.bg.default,
    'surface.background': colors.bg.default,
    'elevated_surface.background': colors.bg.default,
    'panel.background': colors.bg.default,
    'panel.focused_border': colors.border.stroked,
    'panel.overlay_background': colors.bg.default,
    'panel.overlay_hover': colors.bg.default,
    'pane.focused_border': colors.border.stroked,
    // Border
    border: colors.border.default,
    'border.variant': colors.border.default,
    'border.focused': colors.border.stroked,
    'border.selected': colors.border.stroked,
    'border.disabled': colors.border.default,
    // Text
    text: colors.text.default,
    'text.muted': colors.text.muted,
    'text.placeholder': colors.text.dimmed,
    'text.disabled': colors.text.dimmed,
    'text.accent': primaryColor,
    'link_text.hover': linkColor,
    // Icon
    icon: colors.text.default,
    'icon.muted': colors.text.muted,
    'icon.disabled': colors.text.dimmed,
    'icon.accent': primaryColor,
    // Editor
    'editor.foreground': colors.text.default,
    'editor.background': colors.bg.default,
    'editor.gutter.background': colors.bg.default,
    'editor.active_line.background': colors.bg.elevated,
    'editor.highlighted_line.background': colors.bg.default,
    'editor.subheader.background': colors.bg.default,
    'editor.active_line_number': colors.text.muted,
    'editor.line_number': colord(colors.text.default).alpha(0x80 / 0xff).toHex(),
    'editor.hover_line_number': colors.text.muted,
    'editor.invisible': colors.text.dimmed,
    'editor.wrap_guide': colors.border.default,
    'editor.active_wrap_guide': colors.border.default,
    'editor.document_highlight.read_background': colord(primaryColor).alpha(0x66 / 0xff).toHex(),
    'editor.document_highlight.write_background': colord(primaryColor).alpha(0x66 / 0xff).toHex(),
    'search.match_background': isLight ? '#e6cc7744' : '#eed49f22',
    // Navigation
    'status_bar.background': colors.bg.default,
    'title_bar.background': colors.bg.default,
    'title_bar.inactive_background': colors.bg.default,
    'toolbar.background': colors.bg.default,
    // Element
    'element.background': colors.bg.default,
    'element.hover': colors.bg.elevated,
    'element.active': colors.bg.elevated,
    'element.selected': colors.bg.elevated,
    'element.disabled': colors.bg.default,
    // Ghost Element
    'ghost_element.disabled': colors.bg.elevated,
    'ghost_element.hover': colors.bg.elevated,
    'ghost_element.active': colors.bg.elevated,
    'ghost_element.selected': colors.bg.elevated,
    // Drop Target
    'drop_target.background': colord(colors.bg.default).alpha(0x90 / 0xff).toHex(),
    // Tabs
    'tab_bar.background': colors.bg.default,
    'tab.inactive_background': colors.bg.default,
    'tab.active_background': colors.bg.default,
    // Scrollbar
    'scrollbar.thumb.background': colord(foregroundColor).alpha(0x20 / 0xff).toHex(),
    'scrollbar.thumb.hover_background': colord(foregroundColor).alpha(0x50 / 0xff).toHex(),
    'scrollbar.thumb.border': transparentColor,
    'scrollbar.track.background': colors.bg.default,
    'scrollbar.track.border': colors.border.default,
    // Minimap
    'minimap.thumb.background': colord(foregroundColor).alpha(0x20 / 0xff).toHex(),
    'minimap.thumb.hover_background': colord(foregroundColor).alpha(0x50 / 0xff).toHex(),
    'minimap.thumb.border': transparentColor,
    // Status
    ...statusColors('hint', hintColor),
    ...statusColors('info', infoColor),
    ...statusColors('success', successColor),
    ...statusColors('warning', warningColor),
    ...statusColors('error', errorColor),
    ...statusColors('created', addedColor),
    ...statusColors('modified', modifiedColor),
    ...statusColors('deleted', deletedColor),
    ...statusColors('conflict', conflictColor),
    ...statusColors('renamed', renamedColor),
    hidden: colors.text.dimmed,
    'hidden.background': colors.bg.elevated,
    'hidden.border': colors.bg.elevated,
    ignored: colors.text.dimmed,
    'ignored.background': colors.bg.elevated,
    'ignored.border': colors.bg.elevated,
    predictive: isLight ? '#999999ff' : '#666666ff',
    'predictive.background': colors.bg.elevated,
    'predictive.border': colors.bg.elevated,
    unreachable: colors.text.dimmed,
    'unreachable.background': colors.bg.elevated,
    'unreachable.border': colors.bg.elevated,
    // Version Control
    'version_control.added': addedColor,
    'version_control.modified': modifiedColor,
    'version_control.deleted': deletedColor,
    'version_control.renamed': renamedColor,
    'version_control.conflict': conflictColor,
    'version_control.ignored': colors.text.dimmed,
    // Terminal
    'terminal.background': colors.bg.default,
    ...terminalColors('foreground', colors.text.default),
    ...terminalColors('red', colors.red),
    ...terminalColors('blue', colors.blue),
    ...terminalColors('cyan', colors.cyan),
    ...terminalColors('black', isLight ? colors.text.default : colors.bg.default, '#000000ff'),
    ...terminalColors('green', colors.green),
    ...terminalColors('white', isLight ? colors.bg.default : colors.text.default, '#ffffffff'),
    ...terminalColors('yellow', colors.yellow),
    ...terminalColors('magenta', colors.magenta),
    // Players
    ...playerColors(0n, colors.blue),
    ...playerColors(1n, colors.magenta),
    ...playerColors(2n, colors.yellow),
    ...playerColors(3n, colors.red),
    ...playerColors(4n, colors.cyan),
    ...playerColors(5n, colors.orange),
    ...playerColors(6n, colors.scarlet),
    ...playerColors(7n, colors.green),

    syntax: {
      // Comments & Docs
      comment: { color: languageColors.comment, font_style: 'italic' },
      'comment.doc': { color: languageColors.comment, font_style: 'italic' },
      // Strings & Literals
      string: { color: languageColors.string },
      'string.escape': { color: languageColors.operator },
      'string.regex': { color: languageColors.operator },
      'string.special': { color: languageColors.builtin },
      'string.special.symbol': { color: languageColors.builtin },
      'text.literal': { color: languageColors.string },
      // Numbers & Constants
      number: { color: languageColors.literal },
      boolean: { color: languageColors.literal },
      constant: { color: languageColors.literal },
      // Keywords & Operators
      keyword: { color: languageColors.keyword },
      operator: { color: languageColors.operator },
      preproc: { color: languageColors.keyword },
      // Functions & Methods
      function: { color: languageColors.function },
      constructor: { color: languageColors.function },
      attribute: { color: languageColors.attribute },
      // Types & Classes
      type: { color: languageColors.type },
      enum: { color: languageColors.type },
      namespace: { color: languageColors.variable },
      variant: { color: languageColors.keyword },
      // Variables & Properties
      variable: { color: languageColors.variable },
      'variable.special': { color: languageColors.builtin, font_style: 'italic' },
      property: { color: languageColors.variable },
      label: { color: languageColors.variable },
      // Punctuation
      punctuation: { color: languageColors.comment },
      'punctuation.bracket': { color: languageColors.comment },
      'punctuation.delimiter': { color: languageColors.comment },
      'punctuation.list_marker': { color: languageColors.operator },
      'punctuation.markup': { color: languageColors.comment },
      'punctuation.special': { color: languageColors.operator },
      // Markup & Tags
      tag: { color: languageColors.tag },
      title: { color: languageColors.type },
      emphasis: { color: languageColors.function, font_style: 'italic' },
      'emphasis.strong': { color: languageColors.type, font_weight: 700 },
      link_text: { color: linkColor },
      link_uri: { color: languageColors.operator },
      selector: { color: languageColors.type },
      'selector.pseudo': { color: languageColors.keyword },
      // Other
      primary: { color: languageColors.variable },
      embedded: { color: languageColors.variable },
      predictive: { color: colors.text.muted },
      hint: { color: colors.cyan },
      'diff.minus': { color: colors.red },
      'diff.plus': { color: colors.green },
    },
  }

  return {
    name: metadata.name,
    appearance: metadata.appearance,
    style,
  }
}
