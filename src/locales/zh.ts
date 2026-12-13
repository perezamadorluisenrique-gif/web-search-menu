import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.searchSelection': '在网上搜索所选内容',
  'command.searchSelectionWith': '用指定搜索引擎在网上搜索所选内容…',
  'command.searchTitle': '在网上搜索笔记标题',
  'command.searchTitleWith': '用指定搜索引擎在网上搜索笔记标题…',

  'menu.search': '在 {engine} 中搜索“{text}”',
  'menu.searchWith': '用其他搜索引擎在网上搜索…',
  'menu.copy': '复制',
  'notice.badAddress': '无法在 {engine} 中搜索：请在设置中检查其地址。',
  'picker.placeholder': '用以下搜索引擎在网上搜索“{text}”…',

  'problem.noName': '没有名称',
  'problem.badScheme': '地址必须以 http:// 或 https:// 开头',
  'problem.noPlace': '地址必须包含 {placeholder}',
  'problem.skipped': '第 {line} 行已跳过：{problem}。',
  'problem.duplicate': '第 {line} 行已跳过：“{name}”已在列表中。',

  'setting.engines.name': '搜索引擎',
  'setting.engines.desc': '每行一个：名称、竖线，然后是地址，其中用 {placeholder} 表示搜索文本的位置。示例：{example}。第一个为默认引擎。留空则恢复内置列表。',
  'setting.menuEngines.name': '菜单中的搜索引擎',
  'setting.menuEngines.desc': '右键菜单中有多少个搜索引擎拥有独立菜单项。其余的只需点一下选择器项即可使用。',
};

export default zh;
