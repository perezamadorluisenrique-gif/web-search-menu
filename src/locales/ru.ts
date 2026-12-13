import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.searchSelection': 'Искать выделенное в интернете',
  'command.searchSelectionWith': 'Искать выделенное в интернете через...',
  'command.searchTitle': 'Искать заголовок заметки в интернете',
  'command.searchTitleWith': 'Искать заголовок заметки в интернете через...',

  'menu.search': 'Искать «{text}» в {engine}',
  'menu.searchWith': 'Искать в интернете через...',
  'menu.copy': 'Копировать',
  'notice.badAddress': 'Не удалось выполнить поиск в {engine}: проверьте адрес в настройках.',
  'picker.placeholder': 'Искать «{text}» в интернете через...',

  'problem.noName': 'у него нет названия',
  'problem.badScheme': 'адрес должен начинаться с http:// или https://',
  'problem.noPlace': 'адрес должен содержать {placeholder}',
  'problem.skipped': 'Строка {line} пропущена: {problem}.',
  'problem.duplicate': 'Строка {line} пропущена: «{name}» уже есть в списке.',

  'setting.engines.name': 'Поисковые системы',
  'setting.engines.desc': 'По одному в строке: название, вертикальная черта и адрес с {placeholder} на месте поискового текста. Пример: {example}. Первый — по умолчанию. Пусто — вернуть встроенный список.',
  'setting.menuEngines.name': 'Поисковые системы в меню',
  'setting.menuEngines.desc': 'Сколько поисковых систем получают отдельный пункт в контекстном меню. Остальные доступны в один клик через пункт выбора.',
};

export default ru;
