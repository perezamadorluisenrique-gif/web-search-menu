import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.searchSelection': 'Rechercher la sélection sur le web',
  'command.searchSelectionWith': 'Rechercher la sélection sur le web avec...',
  'command.searchTitle': 'Rechercher le titre de la note sur le web',
  'command.searchTitleWith': 'Rechercher le titre de la note sur le web avec...',

  'menu.search': 'Rechercher « {text} » sur {engine}',
  'menu.searchWith': 'Rechercher sur le web avec...',
  'menu.copy': 'Copier',
  'notice.badAddress': 'Impossible de rechercher sur {engine} : vérifiez son adresse dans les réglages.',
  'picker.placeholder': 'Rechercher « {text} » sur le web avec...',

  'problem.noName': 'il n’a pas de nom',
  'problem.badScheme': 'l’adresse doit commencer par http:// ou https://',
  'problem.noPlace': 'l’adresse doit contenir {placeholder}',
  'problem.skipped': 'La ligne {line} a été ignorée : {problem}.',
  'problem.duplicate': 'La ligne {line} a été ignorée : « {name} » figure déjà dans la liste.',

  'setting.engines.name': 'Moteurs de recherche',
  'setting.engines.desc': 'Un par ligne : un nom, une barre verticale, puis l’adresse avec {placeholder} à l’endroit du texte recherché. Exemple : {example}. Le premier est celui par défaut. Vide pour revenir à la liste intégrée.',
  'setting.menuEngines.name': 'Moteurs dans le menu',
  'setting.menuEngines.desc': 'Combien de moteurs ont leur propre entrée dans le menu contextuel. Les autres sont à un clic, sous l’entrée du sélecteur.',
};

export default fr;
