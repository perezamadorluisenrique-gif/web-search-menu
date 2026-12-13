import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.searchSelection': 'Pesquisar a seleção na web',
  'command.searchSelectionWith': 'Pesquisar a seleção na web com...',
  'command.searchTitle': 'Pesquisar o título da nota na web',
  'command.searchTitleWith': 'Pesquisar o título da nota na web com...',

  'menu.search': 'Pesquisar “{text}” no {engine}',
  'menu.searchWith': 'Pesquisar na web com...',
  'menu.copy': 'Copiar',
  'notice.badAddress': 'Não foi possível pesquisar no {engine}: verifique o endereço nas configurações.',
  'picker.placeholder': 'Pesquisar “{text}” na web com...',

  'problem.noName': 'não tem nome',
  'problem.badScheme': 'o endereço deve começar com http:// ou https://',
  'problem.noPlace': 'o endereço deve conter {placeholder}',
  'problem.skipped': 'A linha {line} foi ignorada: {problem}.',
  'problem.duplicate': 'A linha {line} foi ignorada: “{name}” já está na lista.',

  'setting.engines.name': 'Mecanismos de busca',
  'setting.engines.desc': 'Um por linha: um nome, uma barra vertical e o endereço com {placeholder} onde vai o texto da busca. Exemplo: {example}. O primeiro é o padrão. Vazio volta à lista integrada.',
  'setting.menuEngines.name': 'Mecanismos no menu',
  'setting.menuEngines.desc': 'Quantos mecanismos têm um item próprio no menu de contexto. Os demais estão a um clique no item do seletor.',
};

export default ptBR;
