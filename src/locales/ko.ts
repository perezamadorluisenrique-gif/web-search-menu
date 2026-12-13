import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.searchSelection': '선택한 내용을 웹에서 검색',
  'command.searchSelectionWith': '검색 엔진을 골라 선택한 내용을 웹에서 검색…',
  'command.searchTitle': '노트 제목을 웹에서 검색',
  'command.searchTitleWith': '검색 엔진을 골라 노트 제목을 웹에서 검색…',

  'menu.search': '{engine}에서 “{text}” 검색',
  'menu.searchWith': '검색 엔진을 골라 웹에서 검색…',
  'menu.copy': '복사',
  'notice.badAddress': '{engine}에서 검색할 수 없습니다. 설정에서 주소를 확인하세요.',
  'picker.placeholder': '“{text}”을(를) 웹에서 검색할 검색 엔진…',

  'problem.noName': '이름이 없습니다',
  'problem.badScheme': '주소는 http:// 또는 https://로 시작해야 합니다',
  'problem.noPlace': '주소에 {placeholder}이(가) 있어야 합니다',
  'problem.skipped': '{line}번째 줄을 건너뛰었습니다: {problem}.',
  'problem.duplicate': '{line}번째 줄을 건너뛰었습니다: “{name}”은(는) 이미 목록에 있습니다.',

  'setting.engines.name': '검색 엔진',
  'setting.engines.desc': '한 줄에 하나씩: 이름, 세로선, 그다음 검색어가 들어갈 자리에 {placeholder}을(를) 넣은 주소. 예: {example}. 첫 번째가 기본값입니다. 비워 두면 기본 목록으로 돌아갑니다.',
  'setting.menuEngines.name': '메뉴에 표시할 검색 엔진',
  'setting.menuEngines.desc': '오른쪽 클릭 메뉴에 별도 항목으로 표시할 검색 엔진 수입니다. 나머지는 선택기 항목에서 한 번 클릭하면 됩니다.',
};

export default ko;
