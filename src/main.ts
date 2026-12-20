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
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['地域課題検索', '課題分類・キーワードで検索', '#/search'],
    ['課題分類一覧', '防災・交通・福祉・環境など', '#/categories'],
    ['課題メモ', '地域課題を記録（このブラウザ内）', '#/post'],
    ['地域別課題情報', '47都道府県の地域課題', '#/regions'],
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

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', 'デジタル庁、総務省、内閣府、e-Stat、data.go.jp、自治体公式サイト、自治体オープンデータ、NPO法人ポータルサイトなどを優先して調査します。無断スクレイピングやアクセス制限の回避は行いません。'),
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
