import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.searchSelection': 'Buscar la selección en la web',
  'command.searchSelectionWith': 'Buscar la selección en la web con...',
  'command.searchTitle': 'Buscar el título de la nota en la web',
  'command.searchTitleWith': 'Buscar el título de la nota en la web con...',

  'menu.search': 'Buscar «{text}» en {engine}',
  'menu.searchWith': 'Buscar en la web con...',
  'menu.copy': 'Copiar',
  'notice.badAddress': 'No se pudo buscar en {engine}: revisa su dirección en los ajustes.',
  'picker.placeholder': 'Buscar «{text}» en la web con...',

  'problem.noName': 'no tiene nombre',
  'problem.badScheme': 'la dirección debe empezar por http:// o https://',
  'problem.noPlace': 'la dirección debe contener {placeholder}',
  'problem.skipped': 'Se omitió la línea {line}: {problem}.',
  'problem.duplicate': 'Se omitió la línea {line}: «{name}» ya está en la lista.',

  'setting.engines.name': 'Buscadores',
  'setting.engines.desc': 'Uno por línea: un nombre, una barra y la dirección con {placeholder} donde va el texto buscado. Ejemplo: {example}. El primero es el predeterminado. Vacío vuelve a la lista integrada.',
  'setting.menuEngines.name': 'Buscadores en el menú',
  'setting.menuEngines.desc': 'Cuántos buscadores tienen su propia opción en el menú contextual. Los demás están a un clic en la opción del selector.',
};

export default es;
