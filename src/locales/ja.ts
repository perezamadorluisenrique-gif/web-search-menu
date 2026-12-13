import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.searchSelection': '選択範囲をウェブで検索',
  'command.searchSelectionWith': '選択範囲をウェブで検索（検索エンジンを選択）…',
  'command.searchTitle': 'ノートのタイトルをウェブで検索',
  'command.searchTitleWith': 'ノートのタイトルをウェブで検索（検索エンジンを選択）…',

  'menu.search': '{engine} で「{text}」を検索',
  'menu.searchWith': 'ウェブで検索（検索エンジンを選択）…',
  'menu.copy': 'コピー',
  'notice.badAddress': '{engine} で検索できませんでした。設定でそのアドレスを確認してください。',
  'picker.placeholder': '「{text}」をウェブで検索する検索エンジン…',

  'problem.noName': '名前がありません',
  'problem.badScheme': 'アドレスは http:// または https:// で始める必要があります',
  'problem.noPlace': 'アドレスに {placeholder} を含める必要があります',
  'problem.skipped': '{line} 行目をスキップしました：{problem}。',
  'problem.duplicate': '{line} 行目をスキップしました：「{name}」はすでに一覧にあります。',

  'setting.engines.name': '検索エンジン',
  'setting.engines.desc': '1 行に 1 つ：名前、縦線、そしてアドレス（検索テキストの位置に {placeholder}）。例：{example}。最初のものが既定です。空にすると組み込みの一覧に戻ります。',
  'setting.menuEngines.name': 'メニューに表示する検索エンジン',
  'setting.menuEngines.desc': '右クリックメニューに専用の項目を持つ検索エンジンの数。残りは選択項目から 1 クリックで使えます。',
};

export default ja;
