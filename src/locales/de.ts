import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.searchSelection': 'Auswahl im Web suchen',
  'command.searchSelectionWith': 'Auswahl im Web suchen mit...',
  'command.searchTitle': 'Notiztitel im Web suchen',
  'command.searchTitleWith': 'Notiztitel im Web suchen mit...',

  'menu.search': '„{text}“ bei {engine} suchen',
  'menu.searchWith': 'Im Web suchen mit...',
  'menu.copy': 'Kopieren',
  'notice.badAddress': 'Suche bei {engine} nicht möglich: Prüfe die Adresse in den Einstellungen.',
  'picker.placeholder': '„{text}“ im Web suchen mit...',

  'problem.noName': 'es hat keinen Namen',
  'problem.badScheme': 'die Adresse muss mit http:// oder https:// beginnen',
  'problem.noPlace': 'die Adresse muss {placeholder} enthalten',
  'problem.skipped': 'Zeile {line} wurde übersprungen: {problem}.',
  'problem.duplicate': 'Zeile {line} wurde übersprungen: „{name}“ ist bereits aufgeführt.',

  'setting.engines.name': 'Suchmaschinen',
  'setting.engines.desc': 'Eins pro Zeile: ein Name, ein senkrechter Strich, dann die Adresse mit {placeholder} an der Stelle des Suchtexts. Beispiel: {example}. Der erste ist der Standard. Leer stellt die eingebaute Liste wieder her.',
  'setting.menuEngines.name': 'Suchmaschinen im Menü',
  'setting.menuEngines.desc': 'Wie viele Suchmaschinen einen eigenen Eintrag im Kontextmenü bekommen. Die übrigen sind unter dem Auswahl-Eintrag einen Klick entfernt.',
};

export default de;
