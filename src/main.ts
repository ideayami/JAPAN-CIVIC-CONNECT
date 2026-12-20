import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const CATEGORIES = ['防災・防犯','交通・道路','医療・介護・福祉','子育て・教育','環境・自然','ごみ・資源循環','観光・地域活性化','商店街・経済','雇用・働き方','住宅・空き家','公共施設','デジタル化','地域コミュニティ','その他'];

const SOURCES = [
  { name: 'デジタル庁', url: 'https://www.digital.go.jp/', note: '行政デジタル化・公開情報' },
  { name: '総務省', url: 'https://www.soumu.go.jp/', note: '地方自治・地域統計' },
  { name: '内閣府', url: 'https://www.cao.go.jp/', note: '市民参加・地域政策' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '全国地域統計' },
  { name: 'e-Govデータポータル', url: 'https://data.e-gov.go.jp/', note: 'オープンデータ取組済自治体一覧（PDL1.0）' },
  { name: 'e-Govパブリック・コメント', url: 'https://public-comment.e-gov.go.jp/', note: '意見募集案件RSS（PDL1.0）' },
];

interface Issue { title: string; category: string; region: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN CIVIC CONNECT</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/search">地域課題検索</a>
        <a href="#/categories">課題分類</a>
        <a href="#/post">課題メモ</a>
        <a href="#/regions">地域別</a>
        <a href="#/municipalities">自治体データ</a>
        <a href="#/public-comments">意見募集（実データ）</a>
        <a href="#/services">行政サービス</a>
        <a href="#/volunteers">ボランティア・イベント</a>
        <a href="#/projects">地域プロジェクト</a>
        <a href="#/solutions">解決事例</a>
        <a href="#/ai">AI市民案内</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN CIVIC CONNECT — 全国市民参加・行政協働・地域課題解決ネットワーク</p>
    <p>開発・運用は完全無料です。市民投稿を行政の公式情報として扱いません。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '公式情報、団体確認済み、自治体提供、市民投稿、未確認を区別して表示します。自治体から正式な連携・承認を受けていない情報を、公式回答や行政の見解として表示しません。');
}

function loadIssues(): Issue[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-civic-connect:issues') ?? '[]') as Issue[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '市民の声を、地域の未来へ'), notice());
  const stats = el('div', 'card-grid');
  const statData: Array<[string, string]> = [
    ['1,965件', '全国の都道府県・市区町村・政令市行政区（総務省コード、令和6年1月1日現在）'],
    ['1,573件', 'オープンデータ取組済一覧に掲載された自治体（デジタル庁、2025年10月31日版）'],
    ['79件', 'e-Govパブリック・コメント意見募集案件（2026年12月20日取得、RSS掲載分）'],
  ];
  for (const [value, label] of statData) {
    const card = el('article', 'card stat-card');
    card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
    stats.append(card);
  }
  page.append(stats);
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['地域課題検索', '課題分類・キーワードで検索', '#/search'],
    ['課題分類一覧', '防災・交通・福祉・環境など', '#/categories'],
    ['課題メモ', '地域課題を記録（このブラウザ内）', '#/post'],
    ['地域別課題情報', '47都道府県の地域課題', '#/regions'],
    ['自治体データ（実データ）', '全国1,965団体のコード・オープンデータ窓口を検索', '#/municipalities'],
    ['意見募集（実データ）', 'e-Govパブリック・コメント79件を締切順に検索', '#/public-comments'],
    ['行政サービス・意見募集', '制度・パブリックコメント検索', '#/services'],
    ['ボランティア・地域イベント', '市民活動への参加', '#/volunteers'],
    ['地域プロジェクト', '課題解決活動の管理', '#/projects'],
    ['解決事例データベース', '全国の地域課題解決事例', '#/solutions'],
    ['AI市民案内', '課題整理・提案・行政情報案内', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
    ['運用方針', '中立性と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderSearch(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国地域課題検索'), notice(),
    el('p', '', '投稿数は実際の問題発生件数ではなく、プラットフォーム上の投稿件数として表示します。賛同数は関心の目安であり、住民投票の代わりにはしません。'));
  const search = el('input', 'input');
  search.placeholder = '課題分類・キーワードで検索';
  search.setAttribute('aria-label', '課題分類・キーワードで検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const category of CATEGORIES.filter((c) => !q || c.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', category), el('p', '', '課題情報：未取得（公式ページで確認）'), el('p', 'meta', '進捗は未確認。自治体の正式な対応状況と混同しません。'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する課題分類がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sourceCards());
  root.replaceChildren(page);
}

function renderCategories(): void {
  const page = el('section', '');
  page.append(el('h1', '', '課題分類一覧'), notice());
  const grid = el('div', 'card-grid');
  for (const category of CATEGORIES) {
    const card = el('article', 'card');
    card.append(el('h3', '', category), el('p', '', '投稿位置は市区町村や町丁目などの地域単位を基本とし、個人宅が特定されないようにします。'));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderPost(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域課題メモ'), notice(),
    el('p', '', 'メモはこのブラウザ内にのみ保存され、公開されません。個人情報、他人の住所・電話番号、誹謗中傷は登録しないでください。'));
  const key = 'japan-civic-connect:issues';
  let items = loadIssues();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', '課題メモはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／分類：${item.category}／地域：${item.region}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '課題のタイトル';
  const category = el('select', 'input');
  for (const c of CATEGORIES) { const opt = el('option', '', c); opt.value = c; category.append(opt); }
  const region = el('select', 'input');
  for (const p of PREFECTURES) { const opt = el('option', '', p); opt.value = p; region.append(opt); }
  const note = el('input', 'input'); note.placeholder = '改善してほしい内容';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, category, region, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), category: category.value, region: region.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別課題情報'), notice(),
    el('p', '', '地域ごとの課題や取り組みを比較できるように段階実装します。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '地域課題・活動情報：未取得（公式ページで確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}


function categoryPage(title: string, lead: string, items: string[]): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const grid = el('div', 'card-grid');
  for (const item of items) {
    const card = el('article', 'card');
    card.append(el('h3', '', item), el('p', '', '情報：未取得（公式ページで確認）'), el('p', 'meta', '出典・更新日は公式情報で確認してください。'));
    grid.append(card);
  }
  page.append(grid, sourceCards());
  root.replaceChildren(page);
}
function renderServices(): void {
  categoryPage('行政サービス・意見募集検索', '制度の対象者・申請期限・必要書類・利用条件は公式情報を確認してください。AIが利用資格を確定しません。正式な提出は各機関の指定する公式手続きで行います。', ['行政サービス','補助金・助成金','子育て支援','高齢者支援','福祉サービス','パブリックコメント','住民説明会','行政相談窓口']);
}
function renderVolunteers(): void {
  categoryPage('ボランティア・地域イベント検索', '未成年者の参加、災害ボランティア、専門的な支援活動は主催者の安全管理や参加条件を確認してください。', ['防災・災害復興','子ども・教育支援','高齢者・障害者支援','環境保全・清掃活動','地域イベント','文化財保護','農業支援','国際交流']);
}
function renderProjects(): void {
  categoryPage('地域プロジェクト管理', '自治体から公式回答がない場合、プラットフォーム側が勝手に行政の対応状況を確定しません。', ['地域の公園再生','空き家の活用','地域交通の改善','子どもの居場所づくり','商店街活性化','防災体制の強化','地域デジタル化','高齢者の生活支援']);
}
function renderSolutions(): void {
  categoryPage('地域課題の解決事例データベース', '出典が確認できない情報を事実として提示しません。他地域での応用可能性は条件とともに確認してください。', ['課題の内容','解決方法','実施主体','必要な資源','成果','継続課題','参考制度','類似事例']);
}
function renderAi(): void {
  categoryPage('AI市民案内', 'AIは課題整理、提案作成、行政情報案内、意見分析を補助します。行政の正式回答を捏造せず、住民全体の意思を断定せず、政治的思想を推定しません。', ['AI CIVIC ASSISTANT','AI CIVIC ISSUE ANALYZER','AI PROPOSAL ASSISTANT','AI PUBLIC SERVICE NAVIGATOR','AI CIVIC SENTIMENT ANALYZER','AI REGIONAL PROJECT PLANNER','AI CIVIC KNOWLEDGE ASSISTANT','AI CIVIC ACCESSIBILITY ASSISTANT']);
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '地域の課題や相談を入力（例：通学路の歩道が狭い）';
  input.setAttribute('aria-label', '地域の課題や相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '課題を入力すると、整理の観点と、ブラウザ版AIへ貼り付けるための指示文を作成します。行政の正式回答ではありません。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '課題整理の観点（AI参考・未確認）'),
      el('p', '', `入力内容：${q}`),
      el('p', '', '整理すること：場所（地域単位）、困っている人、影響、改善してほしい内容、公式窓口の確認、参考資料。個人が特定される情報は含めないでください。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、提案文の整理補助に使えます。行政の正式回答や住民全体の意思として扱わないでください。'),
      el('p', '', `次の地域課題について、事実と意見を分け、改善提案の整理だけを行ってください。行政の正式回答を捏造しないでください。課題：${q}`),
    );
  });
  root.append(form, result);
}

// ===== 実データ（公式・公開データ、PDL1.0） =====
type MuniRow = [string, string, string, string?, string?];
interface DataSourceInfo { name: string; url: string; license: string }
interface DataMeta { title: string; fetched: string; sources: DataSourceInfo[]; note: string; count: number; opendataCount?: number }
interface MuniFile { meta: DataMeta; items: MuniRow[] }
interface PublicComment { id: string; title: string; category: string; ministry: string; published: string; deadline: string; url: string }
interface PublicCommentFile { meta: DataMeta; items: PublicComment[] }

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`./${path}`);
  if (!res.ok) throw new Error(`取得失敗: ${res.status}`);
  return (await res.json()) as T;
}

function sourceBox(meta: DataMeta): HTMLElement {
  const box = el('div', 'card notice');
  box.append(el('h3', '', '出典・利用条件'));
  for (const src of meta.sources) {
    const line = el('p', 'meta');
    const link = el('a', '', src.name);
    link.href = src.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    line.append(document.createTextNode('出典：'), link, document.createTextNode(`／利用条件：${src.license}`));
    box.append(line);
  }
  box.append(el('p', 'meta', `取得日：${meta.fetched}／掲載件数：${meta.count.toLocaleString()}件`));
  box.append(el('p', 'meta', meta.note));
  return box;
}

function muniType(code: string, name: string): string {
  const pref = PREFECTURES[Number(code.slice(0, 2)) - 1] ?? '';
  if (name === pref) return '都道府県';
  const last = name.slice(-1);
  return ['市', '区', '町', '村'].includes(last) ? last : 'その他';
}

function renderMunicipalities(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国自治体データ（実データ）'), notice(),
    el('p', '', '総務省「都道府県コード及び市区町村コード」（令和6年1月1日現在）の全1,965団体（都道府県47・市区町村・東京23区・政令指定都市の行政区を含む）に、デジタル庁「オープンデータ取組済自治体一覧」（2025年10月31日版）の掲載自治体1,573件のオープンデータ関連サイトを団体コードで統合して表示します。未掲載の自治体は「未掲載」と表示し、オープンデータ取組の有無を断定しません。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  const controls = el('div', 'row');
  const search = el('input', 'input inline-input');
  search.placeholder = '市区町村名・カナ・団体コードで検索';
  search.setAttribute('aria-label', '市区町村名・カナ・団体コードで検索');
  const prefSel = el('select', 'input inline-input');
  prefSel.setAttribute('aria-label', '都道府県で絞り込み');
  const allPref = el('option', '', 'すべての都道府県'); allPref.value = ''; prefSel.append(allPref);
  for (const pref of PREFECTURES) { const opt = el('option', '', pref); opt.value = pref; prefSel.append(opt); }
  const typeSel = el('select', 'input inline-input');
  typeSel.setAttribute('aria-label', '区分で絞り込み');
  for (const t of ['', '都道府県', '市', '区', '町', '村']) {
    const opt = el('option', '', t === '' ? 'すべての区分' : t); opt.value = t; typeSel.append(opt);
  }
  const odLabel = el('label', 'meta');
  const odOnly = el('input', '');
  odOnly.type = 'checkbox';
  odLabel.append(odOnly, document.createTextNode(' オープンデータ掲載のみ'));
  controls.append(search, prefSel, typeSel, odLabel);
  const count = el('p', 'meta', '');
  const tableWrap = el('div', 'table-wrap');
  const moreBtn = el('button', 'button secondary', 'さらに表示');
  moreBtn.type = 'button';
  const metaSlot = el('div', '');
  page.append(status, controls, count, tableWrap, moreBtn, metaSlot);
  root.replaceChildren(page);

  let rows: MuniRow[] = [];
  let shown = 200;
  const draw = () => {
    const q = search.value.trim();
    const filtered = rows.filter(([code, name, kana, url]) => {
      const pref = PREFECTURES[Number(code.slice(0, 2)) - 1] ?? '';
      if (prefSel.value && pref !== prefSel.value) return false;
      if (typeSel.value && muniType(code, name) !== typeSel.value) return false;
      if (odOnly.checked && !url) return false;
      if (q && !name.includes(q) && !kana.includes(q) && !code.includes(q) && !pref.includes(q)) return false;
      return true;
    });
    count.textContent = `該当 ${filtered.length.toLocaleString()} 件（全 ${rows.length.toLocaleString()} 件中）／${Math.min(shown, filtered.length).toLocaleString()} 件を表示`;
    const table = el('table', 'data-table');
    const thead = el('thead', '');
    const hrow = el('tr', '');
    for (const h of ['団体コード', '都道府県', '市区町村名', 'カナ', '区分', 'オープンデータ関連サイト']) hrow.append(el('th', '', h));
    thead.append(hrow);
    const tbody = el('tbody', '');
    for (const [code, name, kana, url, url2] of filtered.slice(0, shown)) {
      const tr = el('tr', '');
      tr.append(el('td', '', code), el('td', '', PREFECTURES[Number(code.slice(0, 2)) - 1] ?? '未確認'),
        el('td', '', name), el('td', '', kana), el('td', '', muniType(code, name)));
      const td = el('td', '');
      if (url) {
        const link = el('a', '', '公式関連サイト');
        link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
        td.append(link);
        if (url2) {
          const link2 = el('a', '', '／サイト2');
          link2.href = url2; link2.target = '_blank'; link2.rel = 'noopener noreferrer';
          td.append(link2);
        }
      } else {
        td.textContent = '未掲載（未確認）';
      }
      tr.append(td);
      tbody.append(tr);
    }
    table.append(thead, tbody);
    tableWrap.replaceChildren(table);
    moreBtn.style.display = filtered.length > shown ? '' : 'none';
  };
  for (const input of [search, prefSel, typeSel, odOnly]) {
    input.addEventListener('input', () => { shown = 200; draw(); });
    input.addEventListener('change', () => { shown = 200; draw(); });
  }
  moreBtn.addEventListener('click', () => { shown += 400; draw(); });

  Promise.all([fetchJson<MuniFile>('data/municipalities-1.json'), fetchJson<MuniFile>('data/municipalities-2.json')])
    .then(([a, b]) => {
      rows = [...a.items, ...b.items];
      status.textContent = `実データ ${rows.length.toLocaleString()} 件を読み込みました（取得日：${a.meta.fetched}）。`;
      metaSlot.replaceChildren(sourceBox(a.meta));
      draw();
    })
    .catch(() => {
      status.textContent = '実データの読み込みに失敗しました（未取得）。公式ページで確認してください。';
      metaSlot.replaceChildren(sourceCards());
    });
}

function renderPublicComments(): void {
  const page = el('section', '');
  page.append(el('h1', '', '意見募集・パブリックコメント（実データ）'), notice(),
    el('p', '', 'デジタル庁 e-Govパブリック・コメントの意見募集案件を、公式RSS（カテゴリー別53フィード、2026年12月20日取得）から重複を除いて79件掲載しています。RSSは直近公示分を中心に配信されるため募集中案件の全件ではありません。意見の提出は各案件の公式ページから行ってください。本サイトへの投稿は正式な意見提出にはなりません。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  const controls = el('div', 'row');
  const search = el('input', 'input inline-input');
  search.placeholder = '案件名・所管省庁・案件番号で検索';
  search.setAttribute('aria-label', '案件名・所管省庁・案件番号で検索');
  const catSel = el('select', 'input inline-input');
  catSel.setAttribute('aria-label', 'カテゴリーで絞り込み');
  const statusSel = el('select', 'input inline-input');
  statusSel.setAttribute('aria-label', '募集状況で絞り込み');
  for (const [value, label] of [['', 'すべての状況'], ['open', '募集中のみ'], ['closed', '締切済のみ']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; statusSel.append(opt);
  }
  controls.append(search, catSel, statusSel);
  const count = el('p', 'meta', '');
  const list = el('div', 'card-grid');
  const metaSlot = el('div', '');
  page.append(status, controls, count, list, metaSlot);
  root.replaceChildren(page);

  let items: PublicComment[] = [];
  const isOpen = (deadline: string): boolean => {
    const t = Date.parse(deadline.replace(/\//g, '-').replace(' ', 'T') + ':00+09:00');
    return Number.isNaN(t) ? false : t >= Date.now();
  };
  const draw = () => {
    const q = search.value.trim();
    const filtered = items.filter((item) => {
      if (catSel.value && item.category !== catSel.value) return false;
      if (statusSel.value === 'open' && !isOpen(item.deadline)) return false;
      if (statusSel.value === 'closed' && isOpen(item.deadline)) return false;
      if (q && !item.title.includes(q) && !item.ministry.includes(q) && !item.id.includes(q) && !item.category.includes(q)) return false;
      return true;
    });
    count.textContent = `該当 ${filtered.length.toLocaleString()} 件（掲載 ${items.length.toLocaleString()} 件中、受付締切が近い順）`;
    list.replaceChildren();
    for (const item of filtered) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページで意見を提出');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(
        el('h3', '', item.title),
        el('p', 'meta', `状況：${isOpen(item.deadline) ? '募集中' : '締切済'}／カテゴリー：${item.category}`),
        el('p', 'meta', `所管：${item.ministry}`),
        el('p', 'meta', `案の公示日：${item.published}／受付締切日時：${item.deadline}／案件番号：${item.id}`),
        link,
      );
      list.append(card);
    }
    if (!filtered.length) list.append(el('p', '', '該当する意見募集案件がありません。'));
  };
  for (const input of [search, catSel, statusSel]) {
    input.addEventListener('input', draw);
    input.addEventListener('change', draw);
  }

  fetchJson<PublicCommentFile>('data/public-comments.json')
    .then((data) => {
      items = data.items;
      const allCat = el('option', '', 'すべてのカテゴリー'); allCat.value = ''; catSel.append(allCat);
      for (const cat of [...new Set(items.map((i) => i.category))].sort()) {
        const opt = el('option', '', cat); opt.value = cat; catSel.append(opt);
      }
      status.textContent = `実データ ${items.length.toLocaleString()} 件を読み込みました（取得日：${data.meta.fetched}）。`;
      metaSlot.replaceChildren(sourceBox(data.meta));
      draw();
    })
    .catch(() => {
      status.textContent = '実データの読み込みに失敗しました（未取得）。公式ページで確認してください。';
      metaSlot.replaceChildren(sourceCards());
    });
}


function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', 'デジタル庁、総務省、内閣府、e-Stat、data.go.jp、自治体公式サイト、自治体オープンデータ、NPO法人ポータルサイトなどを優先して調査します。無断スクレイピングやアクセス制限の回避は行いません。'),
    el('p', '', '実データ掲載中：総務省「都道府県コード及び市区町村コード」（令和6年1月1日現在、全1,965団体）とデジタル庁「オープンデータ取組済自治体一覧」（2025年10月31日版、掲載1,573件）の統合データ、e-Govパブリック・コメント意見募集案件79件（公式RSS、2026年12月20日取得）。いずれも公共データ利用規約（第1.0版）PDL1.0に基づき出典を表示し、編集・加工した旨を明示しています。利用条件が確認できないデータは取り込まず、公式リンクに留めます。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を確認できない機能は無効化します。'),
    el('p', '', '本システムは特定の政党、政治家、政治団体を支援・攻撃する目的で運営しません。AIは政治的思想の推定、選挙行動への誘導、行政機関の公式回答の捏造を行いません。'),
    el('p', '', '個人情報の投稿、誹謗中傷、脅迫・差別・嫌がらせ、虚偽情報の拡散は禁止します。投稿審査と通報機能を段階実装します。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/search')) renderSearch();
  else if (hash.startsWith('#/categories')) renderCategories();
  else if (hash.startsWith('#/post')) renderPost();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/municipalities')) renderMunicipalities();
  else if (hash.startsWith('#/public-comments')) renderPublicComments();
  else if (hash.startsWith('#/services')) renderServices();
  else if (hash.startsWith('#/volunteers')) renderVolunteers();
  else if (hash.startsWith('#/projects')) renderProjects();
  else if (hash.startsWith('#/solutions')) renderSolutions();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
