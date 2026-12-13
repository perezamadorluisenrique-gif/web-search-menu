// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.searchSelection': 'Search the web for the selection',
  'command.searchSelectionWith': 'Search the web for the selection with...',
  'command.searchTitle': 'Search the web for the note title',
  'command.searchTitleWith': 'Search the web for the note title with...',

  // Menus and messages
  'menu.search': 'Search {engine} for “{text}”',
  'menu.searchWith': 'Search the web with...',
  'menu.copy': 'Copy',
  'notice.badAddress': 'Could not search {engine}: check its address in the settings.',
  'picker.placeholder': 'Search the web for “{text}” with...',

  // Engine list problems
  'problem.noName': 'it has no name',
  'problem.badScheme': 'the address must start with http:// or https://',
  'problem.noPlace': 'the address must contain {placeholder}',
  'problem.skipped': 'Line {line} was skipped: {problem}.',
  'problem.duplicate': 'Line {line} was skipped: "{name}" is already listed.',

  // Settings
  'setting.engines.name': 'Search engines',
  'setting.engines.desc': 'One per line: a name, a bar, then the address with {placeholder} where the search text goes. Example: {example}. The first one is the default. Empty goes back to the built-in list.',
  'setting.menuEngines.name': 'Engines in the menu',
  'setting.menuEngines.desc': 'How many engines get their own item in the right-click menu. The others are one click away under the picker item.',
} as const;

export default en;
