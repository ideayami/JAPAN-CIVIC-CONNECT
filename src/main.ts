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
  { name: 'e-Govパブリック・コメント', url: 'https://public-comment.e-gov.go.jp/', note: '意見募集・結果公示案件RSS（PDL1.0）' },
  { name: '統計ダッシュボード', url: 'https://dashboard.e-stat.go.jp/', note: '市民参加・地域社会の公式統計（e-Stat利用規約）' },
];


// ===== 公式情報で確認したカテゴリ解説（確認日：2026-12-20） =====
interface InfoItem { name: string; summary: string; confirmed: string; source: string; url: string }

function infoCard(item: InfoItem): HTMLElement {
  const card = el('article', 'card');
  const link = el('a', 'button secondary', '公式ページを開く');
  link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
  card.append(
    el('h3', '', item.name),
    el('p', '', item.summary),
    el('p', '', `確認した内容：${item.confirmed}`),
    el('p', 'meta', `出典：${item.source}／確認日：2026-12-20／確認状態：公式情報で確認`),
    link,
  );
  return card;
}

const CATEGORY_INFO: InfoItem[] = [
  { name: '防災・防犯', summary: '災害への備え、避難情報の確認、防犯対策に関する地域課題の分類です。', confirmed: '内閣府防災情報のページで防災施策・災害情報が公開されていること、警察庁で防犯・犯罪情勢の情報が公開されていることを確認。避難指示等は自治体の公式発表が優先します。', source: '内閣府防災情報', url: 'https://www.bousai.go.jp/' },
  { name: '交通・道路', summary: '道路の維持管理、交通安全、地域交通に関する課題の分類です。', confirmed: '国土交通省道路局のページで道路政策・交通安全対策の情報が公開されていることを確認。個別路線の管理者は国・都道府県・市区町村で異なります。', source: '国土交通省 道路局', url: 'https://www.mlit.go.jp/road/' },
  { name: '医療・介護・福祉', summary: '医療体制、介護保険、福祉サービスに関する課題の分類です。', confirmed: '厚生労働省のページで介護保険制度・高齢者福祉の施策情報が公開されていることを確認。介護認定や給付の可否は市区町村の窓口で確認が必要です。', source: '厚生労働省', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/index.html' },
  { name: '子育て・教育', summary: '子育て支援、保育、学校教育に関する課題の分類です。', confirmed: 'こども家庭庁で子育て支援施策、文部科学省で学校教育施策の情報が公開されていることを確認。保育所の空き状況等は自治体ごとに異なります。', source: 'こども家庭庁', url: 'https://www.cfa.go.jp/' },
  { name: '環境・自然', summary: '自然環境の保全、公害対策、気候変動に関する課題の分類です。', confirmed: '環境省のページで自然環境・環境保全の施策情報が公開されていることを確認。', source: '環境省', url: 'https://www.env.go.jp/nature/' },
  { name: 'ごみ・資源循環', summary: 'ごみの分別・収集、リサイクル、資源循環に関する課題の分類です。', confirmed: '環境省のページで廃棄物・リサイクル対策の情報が公開されていることを確認。分別区分や収集日は自治体ごとに定められています。', source: '環境省 廃棄物・リサイクル対策', url: 'https://www.env.go.jp/recycle/' },
  { name: '観光・地域活性化', summary: '観光振興、地域資源の活用、関係人口に関する課題の分類です。', confirmed: '観光庁のページで観光施策・統計情報が公開されていることを確認。', source: '観光庁', url: 'https://www.mlit.go.jp/kankocho/' },
  { name: '商店街・経済', summary: '商店街の活性化、中心市街地、地域経済に関する課題の分類です。', confirmed: '中小企業基盤整備機構で中心市街地・商店街等診断・サポート事業（まちづくりオンライン相談等）が実施されていることを確認。', source: '中小企業基盤整備機構', url: 'https://www.smrj.go.jp/supporter/urban_vitalization/support/index.html' },
  { name: '雇用・働き方', summary: '雇用対策、労働条件、働き方改革に関する課題の分類です。', confirmed: '厚生労働省のページで雇用・労働分野の施策情報が公開されていることを確認。個別の労働相談は労働局等の窓口が案内されています。', source: '厚生労働省 雇用・労働', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/index.html' },
  { name: '住宅・空き家', summary: '住宅政策、空き家対策、住環境に関する課題の分類です。', confirmed: '国土交通省住宅局のページで住宅政策・空き家対策の情報が公開されていることを確認。空き家バンク等の運用は自治体ごとに異なります。', source: '国土交通省 住宅局', url: 'https://www.mlit.go.jp/jutakukentiku/house/' },
  { name: '公共施設', summary: '公共施設の維持管理、統廃合、バリアフリー化に関する課題の分類です。', confirmed: '総務省の地方自治に関するページで地方行財政の情報が公開されていることを確認。個別施設の管理・利用条件は設置自治体の公式情報で確認が必要です。', source: '総務省 地方自治', url: 'https://www.soumu.go.jp/main_sosiki/jichi_gyousei/index.html' },
  { name: 'デジタル化', summary: '行政手続きのオンライン化、オープンデータ、デジタル格差に関する課題の分類です。', confirmed: 'デジタル庁のページで行政デジタル化の施策が公開されていること、本サイトの自治体データでオープンデータ取組済自治体1,573件（デジタル庁2025年10月31日版）を確認。', source: 'デジタル庁', url: 'https://www.digital.go.jp/' },
  { name: '地域コミュニティ', summary: '自治会・町内会、NPO、市民活動に関する課題の分類です。', confirmed: '内閣府NPOホームページでNPO法人制度・法人情報検索が公開されていることを確認。', source: '内閣府NPOホームページ', url: 'https://www.npo-homepage.go.jp/' },
  { name: 'その他', summary: '上記分類に当てはまらない地域課題の分類です。', confirmed: '国の行政への苦情・意見・要望は総務省の行政相談窓口「きくみみ」で受け付けていること（電話0570-090110、メールフォーム、オンライン相談）を確認。', source: '総務省 行政相談', url: 'https://www.soumu.go.jp/main_sosiki/hyouka/soudan_n/soudan_uketuke.html' },
];

const SERVICE_INFO: InfoItem[] = [
  { name: '行政サービス', summary: '国・自治体の手続きや制度を調べる入口です。', confirmed: 'e-Gov（電子政府の総合窓口）で行政手続き・制度情報が公開されていることを確認。申請は各機関の公式手続きで行います。', source: 'e-Gov', url: 'https://www.e-gov.go.jp/' },
  { name: '補助金・助成金', summary: '国等の補助金情報を検索できる公式ポータルがあります。', confirmed: 'デジタル庁のJグランツ（補助金申請システム）で補助金情報が公開されていることを確認。対象者・期限・要件は各補助金の公式公募要領で確認が必要です。採択を保証するものではありません。', source: 'Jグランツ（デジタル庁）', url: 'https://www.jgrants-portal.go.jp/' },
  { name: '子育て支援', summary: '児童手当、保育、子育て支援サービスの制度情報です。', confirmed: 'こども家庭庁の子育て支援ページで施策情報が公開されていることを確認。利用可否や申込方法は居住自治体の窓口で確認が必要です。', source: 'こども家庭庁 子育て支援', url: 'https://www.cfa.go.jp/policies/kosodateshien' },
  { name: '高齢者支援', summary: '介護保険、地域包括ケア、認知症施策などの制度情報です。', confirmed: '厚生労働省のページで地域包括ケアシステムの施策情報が公開されていることを確認。相談先として地域包括支援センターが位置付けられています。', source: '厚生労働省 地域包括ケア', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/index.html' },
  { name: '福祉サービス', summary: '生活困窮者支援、障害福祉などの制度情報です。', confirmed: '厚生労働省のページで生活保護・生活困窮者支援の施策情報が公開されていることを確認。給付の可否は自治体の審査で決まります。', source: '厚生労働省 生活保護・生活困窮者支援', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/index.html' },
  { name: 'パブリックコメント', summary: '国の政策案に対する意見募集の公式制度です。', confirmed: 'e-Govパブリック・コメントで意見募集案件が公開されていること、本サイトの実データページに公式RSS取得分77件（2026年12月21日取得）を掲載していることを確認。正式な意見提出は各案件の公式ページから行います。', source: 'e-Govパブリック・コメント', url: 'https://public-comment.e-gov.go.jp/' },
  { name: '住民説明会', summary: '自治体や事業者が計画・事業について住民に説明する場です。', confirmed: '開催の有無・日時・対象は自治体や事業者ごとに公示されるため、全国一律の公式一覧は確認できませんでした。参加条件は各自治体の公式案内で確認してください。', source: '総務省 地方自治', url: 'https://www.soumu.go.jp/main_sosiki/jichi_gyousei/index.html' },
  { name: '行政相談窓口', summary: '国の行政などへの苦情・意見・要望を受け付ける公式窓口です。', confirmed: '総務省行政相談センター「きくみみ」で、電話（0570-090110）・メールフォーム・オンライン相談・来訪等で相談を受け付けていることを確認。', source: '総務省 行政相談', url: 'https://www.soumu.go.jp/main_sosiki/hyouka/soudan_n/soudan_uketuke.html' },
];

const VOLUNTEER_INFO: InfoItem[] = [
  { name: '防災・災害復興', summary: '災害時のボランティア活動は、被災地の社会福祉協議会等が設置する災害ボランティアセンターを通じて行うのが基本です。', confirmed: '内閣府防災情報のページで防災・災害対応の情報が公開されていることを確認。募集状況や参加条件は被災自治体・社会福祉協議会の公式案内で確認が必要です。', source: '内閣府防災情報', url: 'https://www.bousai.go.jp/' },
  { name: '子ども・教育支援', summary: '学習支援、放課後活動、子どもの居場所づくりなどの市民活動分野です。', confirmed: '文部科学省のページで学習支援等の施策情報が公開されていることを確認。未成年者が参加する場合は主催者の安全管理・参加条件の確認が必要です。', source: '文部科学省', url: 'https://www.mext.go.jp/a_menu/ikusei/gakusyushien/index.htm' },
  { name: '高齢者・障害者支援', summary: '見守り、移動支援、生活支援などの市民活動分野です。', confirmed: '厚生労働省のページで地域包括ケア・生活支援の施策情報が公開されていることを確認。専門的な支援は資格・研修等の条件がある場合があります。', source: '厚生労働省 地域包括ケア', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/index.html' },
  { name: '環境保全・清掃活動', summary: '自然保護、清掃、緑化などの市民活動分野です。', confirmed: '環境省のページで自然環境保全の施策情報が公開されていることを確認。立入制限区域等では主催者の指示に従う必要があります。', source: '環境省 自然環境', url: 'https://www.env.go.jp/nature/' },
  { name: '地域イベント', summary: '祭り、マルシェ、スポーツ大会など地域行事への参加・運営支援です。', confirmed: '全国一律の公式イベント一覧は確認できませんでした。開催情報は各自治体・主催団体の公式案内で確認してください。', source: '総務省 地方自治', url: 'https://www.soumu.go.jp/main_sosiki/jichi_gyousei/index.html' },
  { name: '文化財保護', summary: '文化財の保存・活用を支える市民活動分野です。', confirmed: '文化庁のページで文化財保護の施策情報が公開されていることを確認。文化財の取扱いには所有者・管理者の許可が必要な場合があります。', source: '文化庁', url: 'https://www.bunka.go.jp/' },
  { name: '農業支援', summary: '農作業支援、農村の地域づくりなどの市民活動分野です。', confirmed: '農林水産省のページで農村振興の施策情報が公開されていることを確認。', source: '農林水産省 農村振興', url: 'https://www.maff.go.jp/j/nousin/' },
  { name: '国際交流', summary: '多文化共生、日本語学習支援、国際交流イベントなどの市民活動分野です。', confirmed: '総務省のページで多文化共生を含む地域国際化の情報が公開されていることを確認。', source: '総務省', url: 'https://www.soumu.go.jp/main_sosiki/jichi_gyousei/index.html' },
];

const PROJECT_INFO: InfoItem[] = [
  { name: '地域の公園再生', summary: '公園の維持管理・活用に住民が関わる地域プロジェクトの類型です。', confirmed: '国土交通省のページで都市公園等の施策情報が公開されていることを確認。管理者は自治体ごとに異なり、活動には管理者の許可が必要な場合があります。', source: '国土交通省', url: 'https://www.mlit.go.jp/road/' },
  { name: '空き家の活用', summary: '空き家バンク、改修・活用による地域課題解決の類型です。', confirmed: '国土交通省住宅局のページで空き家対策の情報が公開されていることを確認。物件情報や支援制度は自治体ごとに異なります。', source: '国土交通省 住宅局', url: 'https://www.mlit.go.jp/jutakukentiku/house/jutakukentiku_house_tk3_000013.html' },
  { name: '地域交通の改善', summary: 'コミュニティバス、デマンド交通など地域の移動手段を改善する類型です。', confirmed: '国土交通省のページで地域公共交通の施策情報が公開されていることを確認。運行の可否や路線は自治体・事業者の公式情報で確認が必要です。', source: '国土交通省', url: 'https://www.mlit.go.jp/' },
  { name: '子どもの居場所づくり', summary: '放課後の居場所、子ども食堂、学習支援などの類型です。', confirmed: 'こども家庭庁のページで子育て支援・子どもの居場所に関する施策情報が公開されていることを確認。', source: 'こども家庭庁', url: 'https://www.cfa.go.jp/policies/kosodateshien' },
  { name: '商店街活性化', summary: '商店街の集客、空き店舗活用、地域コミュニティの担い手としての取組の類型です。', confirmed: '中小企業基盤整備機構で中心市街地・商店街等診断・サポート事業が実施されていることを確認。', source: '中小企業基盤整備機構', url: 'https://www.smrj.go.jp/supporter/urban_vitalization/support/index.html' },
  { name: '防災体制の強化', summary: '自主防災組織、避難訓練、要配慮者支援などの類型です。', confirmed: '内閣府防災情報のページで地域防災の施策情報が公開されていることを確認。避難指示等は自治体の公式発表が優先します。', source: '内閣府防災情報', url: 'https://www.bousai.go.jp/' },
  { name: '地域デジタル化', summary: '自治体のデジタル化、オープンデータ活用、デジタル支援の類型です。', confirmed: 'デジタル庁のページで行政デジタル化の施策が公開されていること、オープンデータ取組済自治体一覧（1,573件掲載、2025年10月31日版）を確認。', source: 'デジタル庁', url: 'https://www.digital.go.jp/' },
  { name: '高齢者の生活支援', summary: '見守り、買い物支援、移動支援など地域包括ケアの類型です。', confirmed: '厚生労働省のページで地域包括ケアシステムの施策情報が公開されていることを確認。', source: '厚生労働省 地域包括ケア', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/index.html' },
];

const SOLUTION_INFO: InfoItem[] = [
  { name: '課題の内容', summary: '解決事例を記録する際の項目です。対象地域、困っている人、影響範囲を事実に基づいて書きます。', confirmed: '内閣府地方創生のページで地域課題解決の取組情報が公開されていることを確認。投稿件数は住民全体の意見を表すものではありません。', source: '内閣府 地方創生', url: 'https://www.chisou.go.jp/sousei/index.html' },
  { name: '解決方法', summary: '実施した施策・活動の内容を記録する項目です。', confirmed: '総務省「地域おこし協力隊」のページで、人口減少・高齢化等の課題を抱える地域が都市部から人材を受け入れる制度の概要が公開されていることを確認。', source: '総務省 地域おこし協力隊', url: 'https://www.soumu.go.jp/chiikiokoshitai' },
  { name: '実施主体', summary: '自治体、NPO、企業、住民団体など、誰が実施したかを記録する項目です。', confirmed: '内閣府NPOホームページでNPO法人の情報検索が公開されていることを確認。団体が確認済みかどうかを区別して表示します。', source: '内閣府NPOホームページ', url: 'https://www.npo-homepage.go.jp/' },
  { name: '必要な資源', summary: '予算、人材、施設など、実施に必要だった資源を記録する項目です。', confirmed: '補助金の公募情報はJグランツで公開されていることを確認。金額や要件は各公募要領で確認が必要です。', source: 'Jグランツ（デジタル庁）', url: 'https://www.jgrants-portal.go.jp/' },
  { name: '成果', summary: '数値や変化など、確認できる成果を記録する項目です。', confirmed: '成果の数値は出典と測定方法を併記する場合のみ掲載します。出典が確認できない成果は事実として提示しません。', source: '内閣府 地方創生', url: 'https://www.chisou.go.jp/sousei/index.html' },
  { name: '継続課題', summary: '解決後も残る課題、運用上の課題を記録する項目です。', confirmed: '自治体から公式回答がない場合、本サイトは行政の対応状況を確定しません。継続課題は投稿者の見解として区別して表示します。', source: '総務省 行政相談', url: 'https://www.soumu.go.jp/main_sosiki/hyouka/soudan_n/soudan_uketuke.html' },
  { name: '参考制度', summary: '活用した国・自治体の制度を記録する項目です。', confirmed: '国の制度情報はe-Govで公開されていることを確認。制度の対象者・期限は公式情報で確認が必要です。', source: 'e-Gov', url: 'https://www.e-gov.go.jp/' },
  { name: '類似事例', summary: '他地域の同種の取組を参照する項目です。', confirmed: '他地域での応用可能性は、人口規模・財政・主体などの条件とともに確認する必要があります。条件が異なる事例の成果をそのまま当てはめません。', source: '内閣府 地方創生', url: 'https://www.chisou.go.jp/sousei/index.html' },
];

const AI_INFO: InfoItem[] = [
  { name: 'AI CIVIC ASSISTANT', summary: '地域課題の整理や相談先の案内を補助する機能の構想です。', confirmed: 'デジタル庁のページで行政における生成AI活用（ガバメントAI）の取組が公開されていることを確認。本サイトのAI案内は行政の正式回答ではありません。', source: 'デジタル庁 ガバメントAI', url: 'https://www.digital.go.jp/policies/genai' },
  { name: 'AI CIVIC ISSUE ANALYZER', summary: '課題投稿を分類・要約して傾向を整理する補助機能の構想です。', confirmed: '投稿の集計はプラットフォーム上の投稿件数であり、住民全体の意思や問題の発生件数を表すものではありません。', source: 'デジタル庁 ガバメントAI', url: 'https://www.digital.go.jp/policies/genai' },
  { name: 'AI PROPOSAL ASSISTANT', summary: '改善提案文の下書き整理を補助する機能の構想です。', confirmed: '下の入力欄で作成できる案内文は、事実と意見を分けて整理するための指示文です。行政への正式な提出は各機関の公式手続きで行います。', source: 'e-Gov', url: 'https://www.e-gov.go.jp/' },
  { name: 'AI PUBLIC SERVICE NAVIGATOR', summary: '制度・窓口の探し方を案内する補助機能の構想です。', confirmed: '国の行政手続き・制度情報はe-Govで公開されていることを確認。利用資格の確定はAIでは行いません。', source: 'e-Gov', url: 'https://www.e-gov.go.jp/' },
  { name: 'AI CIVIC SENTIMENT ANALYZER', summary: '意見の傾向を整理する補助機能の構想です。', confirmed: '意見の傾向分析は投稿者層に偏りがあるため、住民全体の意思として断定しません。政治的思想の推定は行いません。', source: 'デジタル庁 ガバメントAI', url: 'https://www.digital.go.jp/policies/genai' },
  { name: 'AI REGIONAL PROJECT PLANNER', summary: '地域プロジェクトの計画づくりを補助する機能の構想です。', confirmed: '地域課題解決の取組情報は内閣府地方創生のページで公開されていることを確認。計画の実現可能性は条件とともに確認が必要です。', source: '内閣府 地方創生', url: 'https://www.chisou.go.jp/sousei/index.html' },
  { name: 'AI CIVIC KNOWLEDGE ASSISTANT', summary: '制度や事例の調べ方を案内する補助機能の構想です。', confirmed: '出典が確認できない情報を事実として提示しません。回答には公式情報へのリンクを併記する方針です。', source: 'デジタル庁 ガバメントAI', url: 'https://www.digital.go.jp/policies/genai' },
  { name: 'AI CIVIC ACCESSIBILITY ASSISTANT', summary: 'やさしい日本語への言い換えなど、情報アクセシビリティを補助する機能の構想です。', confirmed: '総務省の行政相談では多言語対応の相談方法が案内されていることを確認。公式文書の正確な内容は原文で確認してください。', source: '総務省 行政相談', url: 'https://www.soumu.go.jp/main_sosiki/hyouka/soudan_n/soudan_uketuke.html' },
];

// 都道府県別の団体数・オープンデータ掲載数（総務省コード全1,965団体／デジタル庁一覧1,573件から集計、2026-12-20確認）
const REGION_STATS: Array<[number, number]> = [[196,170],[41,41],[34,16],[41,36],[26,14],[36,18],[60,60],[45,43],[26,23],[36,33],[74,64],[61,50],[63,52],[62,34],[39,23],[16,16],[20,20],[18,18],[28,17],[78,78],[43,43],[42,36],[71,49],[30,30],[20,17],[38,27],[75,36],[51,34],[40,38],[31,20],[20,9],[20,20],[32,24],[32,17],[20,19],[25,23],[18,18],[21,21],[35,34],[75,52],[21,11],[22,22],[51,46],[19,19],[27,16],[44,24],[42,42]];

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
        <a href="#/civic-data">結果公示・統計（実データ）</a>
        <a href="#/analysis">分析ダッシュボード</a>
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
    ['77件', 'e-Govパブリック・コメント意見募集案件（2026年12月21日取得、RSS掲載分）'],
    ['213件', 'e-Govパブリック・コメント結果公示案件（提出意見数付き、2026年12月21日取得）'],
    ['13指標・7,524件', 'ボランティア行動者率・公民館数など市民参加・地域社会の公式統計（統計ダッシュボード）'],
    ['210件', 'e-Govデータポータルの自治体・NPO・市民参加・防災・ボランティア関連データセット・カタログ（メタデータ、2026年12月22日取得）'],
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
    ['意見募集（実データ）', 'e-Govパブリック・コメント77件を締切順に検索', '#/public-comments'],
    ['結果公示・統計・カタログ（実データ）', '結果公示213件、公式統計13指標、データセット210件を検索', '#/civic-data'],
    ['分析ダッシュボード', '公式実データの集計（カテゴリー・所管・掲載率・統計最新値）', '#/analysis'],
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
    for (const item of CATEGORY_INFO.filter((c) => !q || c.name.includes(q) || c.summary.includes(q))) {
      list.append(infoCard(item));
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
  page.append(el('p', '', '投稿位置は市区町村や町丁目などの地域単位を基本とし、個人宅が特定されないようにします。各分類の概要と公式情報源は以下のとおりです。'));
  const grid = el('div', 'card-grid');
  for (const item of CATEGORY_INFO) grid.append(infoCard(item));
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
    el('p', '', '都道府県ごとの団体数と、デジタル庁「オープンデータ取組済自治体一覧」への掲載数を表示します。掲載数は取組の有無を断定するものではありません。各団体の詳細は自治体データページで検索できます。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    PREFECTURES.forEach((pref, i) => {
      if (!pref.includes(search.value.trim())) return;
      const [total, listed] = REGION_STATS[i] ?? [0, 0];
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '自治体データで見る');
      link.href = '#/municipalities';
      card.append(
        el('h3', '', pref),
        el('p', '', `団体数：${total}団体（都道府県・市区町村・政令市行政区を含む）／オープンデータ取組済一覧への掲載：${listed}団体`),
        el('p', 'meta', '出典：総務省「都道府県コード及び市区町村コード」（令和6年1月1日現在）、デジタル庁「オープンデータ取組済自治体一覧」（2025年10月31日版）／確認日：2026-12-20／確認状態：公式情報で確認'),
        link,
      );
      list.append(card);
    });
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}


function categoryPage(title: string, lead: string, items: InfoItem[]): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const grid = el('div', 'card-grid');
  for (const item of items) grid.append(infoCard(item));
  page.append(grid, sourceCards());
  root.replaceChildren(page);
}
function renderServices(): void {
  categoryPage('行政サービス・意見募集検索', '制度の対象者・申請期限・必要書類・利用条件は公式情報を確認してください。AIが利用資格を確定しません。正式な提出は各機関の指定する公式手続きで行います。', SERVICE_INFO);
}
function renderVolunteers(): void {
  categoryPage('ボランティア・地域イベント検索', '未成年者の参加、災害ボランティア、専門的な支援活動は主催者の安全管理や参加条件を確認してください。', VOLUNTEER_INFO);
}
function renderProjects(): void {
  categoryPage('地域プロジェクト管理', '自治体から公式回答がない場合、プラットフォーム側が勝手に行政の対応状況を確定しません。', PROJECT_INFO);
}
function renderSolutions(): void {
  categoryPage('地域課題の解決事例データベース', '出典が確認できない情報を事実として提示しません。他地域での応用可能性は条件とともに確認してください。', SOLUTION_INFO);
}
function renderAi(): void {
  categoryPage('AI市民案内', 'AIは課題整理、提案作成、行政情報案内、意見分析を補助します。行政の正式回答を捏造せず、住民全体の意思を断定せず、政治的思想を推定しません。', AI_INFO);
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

function downloadCsv(filename: string, header: string[], rows: string[][]): void {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = [header.join(','), ...rows.map((r) => r.map(esc).join(','))];
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = el('a', '');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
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
  const csvBtn = el('button', 'button secondary', '絞り込み結果をCSVで保存');
  csvBtn.type = 'button';
  const metaSlot = el('div', '');
  page.append(status, controls, count, tableWrap, moreBtn, csvBtn, metaSlot);
  root.replaceChildren(page);

  let rows: MuniRow[] = [];
  let lastFiltered: MuniRow[] = [];
  let fetchedDate = '';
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
    lastFiltered = filtered;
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
  csvBtn.addEventListener('click', () => {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = [['団体コード', '都道府県', '市区町村名', 'カナ', '区分', 'オープンデータ関連サイト', '関連サイト2', '出典', '取得日'].join(',')];
    for (const [code, name, kana, url, url2] of lastFiltered) {
      lines.push([code, PREFECTURES[Number(code.slice(0, 2)) - 1] ?? '未確認', name, kana, muniType(code, name), url ?? '未掲載（未確認）', url2 ?? '', '総務省コード／デジタル庁オープンデータ取組済自治体一覧（PDL1.0）', fetchedDate].map(esc).join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = el('a', '');
    a.href = URL.createObjectURL(blob);
    a.download = 'japan-civic-connect-municipalities.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  Promise.all([fetchJson<MuniFile>('data/municipalities-1.json'), fetchJson<MuniFile>('data/municipalities-2.json')])
    .then(([a, b]) => {
      rows = [...a.items, ...b.items];
      fetchedDate = a.meta.fetched;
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
    el('p', '', 'デジタル庁 e-Govパブリック・コメントの意見募集案件を、公式RSS（カテゴリー別53フィード、2026年12月21日取得）から重複を除いて77件掲載しています。RSSは直近公示分を中心に配信されるため募集中案件の全件ではありません。意見の提出は各案件の公式ページから行ってください。本サイトへの投稿は正式な意見提出にはなりません。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  const controls = el('div', 'row');
  const search = el('input', 'input inline-input');
  search.placeholder = '案件名・所管省庁・案件番号で検索';
  search.setAttribute('aria-label', '案件名・所管省庁・案件番号で検索');
  const catSel = el('select', 'input inline-input');
  catSel.setAttribute('aria-label', 'カテゴリーで絞り込み');
  const statusSel = el('select', 'input inline-input');
  statusSel.setAttribute('aria-label', '募集状況で絞り込み');
  for (const [value, label] of [['', 'すべての状況'], ['open', '募集中のみ'], ['soon', '締切まで7日以内'], ['closed', '締切済のみ']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; statusSel.append(opt);
  }
  controls.append(search, catSel, statusSel);
  const count = el('p', 'meta', '');
  const list = el('div', 'card-grid');
  const csvBtn = el('button', 'button secondary', '絞り込み結果をCSVで保存');
  csvBtn.type = 'button';
  const metaSlot = el('div', '');
  page.append(status, controls, count, list, csvBtn, metaSlot);
  root.replaceChildren(page);

  let items: PublicComment[] = [];
  let lastFiltered: PublicComment[] = [];
  csvBtn.addEventListener('click', () => {
    downloadCsv('japan-civic-connect-public-comments.csv',
      ['案件番号', '案件名', 'カテゴリー', '所管', '案の公示日', '受付締切日時', '状況', '公式URL', '出典', '取得日'],
      lastFiltered.map((i) => [i.id, i.title, i.category, i.ministry, i.published, i.deadline, isOpen(i.deadline) ? '募集中' : '締切済', i.url, 'e-Govパブリック・コメント公式RSS（PDL1.0）', '2026-12-21']));
  });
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
      if (statusSel.value === 'soon') { const t = Date.parse(item.deadline.replace(/\//g, '-').replace(' ', 'T') + ':00+09:00'); if (Number.isNaN(t) || t < Date.now() || t - Date.now() > 7 * 24 * 60 * 60 * 1000) return false; }
      if (q && !item.title.includes(q) && !item.ministry.includes(q) && !item.id.includes(q) && !item.category.includes(q)) return false;
      return true;
    });
    lastFiltered = filtered;
    count.textContent = `該当 ${filtered.length.toLocaleString()} 件（掲載 ${items.length.toLocaleString()} 件中、受付締切が近い順）`;
    list.replaceChildren();
    for (const item of filtered) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページで意見を提出');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(
        el('h3', '', item.title),
        el('p', 'meta', `状況：${isOpen(item.deadline) ? '募集中' : '締切済'}${isOpen(item.deadline) ? `（締切まであと${Math.ceil((Date.parse(item.deadline.replace(/\//g, '-').replace(' ', 'T') + ':00+09:00') - Date.now()) / (24 * 60 * 60 * 1000))}日）` : ''}／カテゴリー：${item.category}`),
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


// ===== 追加実データ（結果公示・公式統計・データカタログ） =====
interface PcResult { id: string; title: string; category: string; ministry: string; resultDate: string; published: string; deadline: string; promulgated: string; opinions: number | null; url: string }
interface PcResultFile { meta: DataMeta; items: PcResult[] }
interface CivicIndicator { code: string; name: string; stat: string; years: number[]; national: Array<number | null>; prefectureRows: Array<Array<number | null>> }
interface CivicStatsFile { meta: DataMeta; prefectures: string[]; indicators: CivicIndicator[] }
interface CatalogItem { query: string; title: string; organization: string; license: string | null; formats: string[]; modified: string; url: string }
interface CatalogFile { meta: DataMeta; items: CatalogItem[] }

function renderCivicData(): void {
  const page = el('section', '');
  page.append(el('h1', '', '結果公示・公式統計・データカタログ（実データ）'), notice(),
    el('p', '', 'e-Govパブリック・コメントの結果公示案件213件（提出意見数付き）、統計ダッシュボードの市民参加・地域社会に関する公式統計13指標・7,524件、e-Govデータポータルの自治体・NPO・市民参加関連データセット210件のカタログを掲載しています。結果公示は2026年12月21日、カタログは2026年12月22日、公式統計は2026年12月20日取得のスナップショットです。提出意見数は意見の賛否や住民全体の意思を表すものではありません。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  page.append(status);

  // 結果公示
  page.append(el('h2', '', 'パブリック・コメント結果公示（213件）'));
  const pcSearch = el('input', 'input');
  pcSearch.placeholder = '案件名・所管省庁・カテゴリー・案件番号で検索';
  pcSearch.setAttribute('aria-label', '結果公示案件を検索');
  const pcControls = el('div', 'row');
  const pcCatSel = el('select', 'input inline-input');
  pcCatSel.setAttribute('aria-label', '結果公示カテゴリーで絞り込み');
  const pcSortSel = el('select', 'input inline-input');
  pcSortSel.setAttribute('aria-label', '結果公示の並び順');
  for (const [value, label] of [['date', '結果公示日が新しい順'], ['opinions-desc', '提出意見数が多い順'], ['opinions-asc', '提出意見数が少ない順']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = value; pcSortSel.append(opt);
  }
  pcControls.append(pcCatSel, pcSortSel);
  const pcCount = el('p', 'meta', '');
  const pcList = el('div', 'card-grid');
  const pcCsvBtn = el('button', 'button secondary', '結果公示の絞り込み結果をCSVで保存');
  pcCsvBtn.type = 'button';
  const pcMeta = el('div', '');
  page.append(pcSearch, pcControls, pcCount, pcList, pcCsvBtn, pcMeta);

  // 公式統計
  page.append(el('h2', '', '市民参加・地域社会の公式統計（13指標・7,524件）'));
  const statSel = el('select', 'input');
  statSel.setAttribute('aria-label', '統計指標を選択');
  const statTableWrap = el('div', 'table-wrap');
  const statMeta = el('div', '');
  page.append(statSel, statTableWrap, statMeta);

  // カタログ
  page.append(el('h2', '', '自治体・NPO・市民参加・防災・ボランティア関連データセット（210件）'));
  const catSearch = el('input', 'input');
  catSearch.placeholder = 'データセット名・提供機関で検索';
  catSearch.setAttribute('aria-label', 'データセットを検索');
  const catQuerySel = el('select', 'input inline-input');
  catQuerySel.setAttribute('aria-label', 'カタログ検索語で絞り込み');
  const catCount = el('p', 'meta', '');
  const catList = el('div', 'card-grid');
  const catMeta = el('div', '');
  page.append(catSearch, catQuerySel, catCount, catList, catMeta);
  root.replaceChildren(page);

  let pcItems: PcResult[] = [];
  let lastPcFiltered: PcResult[] = [];
  pcCsvBtn.addEventListener('click', () => {
    downloadCsv('japan-civic-connect-public-comment-results.csv',
      ['案件番号', '案件名', 'カテゴリー', '所管', '結果公示日', '案の公示日', '受付締切', '命令等の公布日', '提出意見数', '公式URL', '出典', '取得日', '注意'],
      lastPcFiltered.map((i) => [i.id, i.title, i.category, i.ministry, i.resultDate, i.published, i.deadline, i.promulgated, i.opinions === null ? 'データなし' : String(i.opinions), i.url, 'e-Govパブリック・コメント結果公示RSS（PDL1.0）', '2026-12-21', '提出意見数は賛否や住民全体の意思ではない']));
  });
  const drawPc = () => {
    const q = pcSearch.value.trim();
    const filtered = pcItems.filter((i) => (!pcCatSel.value || i.category === pcCatSel.value) && (!q || i.title.includes(q) || i.ministry.includes(q) || i.category.includes(q) || i.id.includes(q)));
    if (pcSortSel.value === 'opinions-desc') filtered.sort((a, b) => (b.opinions ?? -1) - (a.opinions ?? -1));
    else if (pcSortSel.value === 'opinions-asc') filtered.sort((a, b) => (a.opinions ?? Number.MAX_SAFE_INTEGER) - (b.opinions ?? Number.MAX_SAFE_INTEGER));
    else filtered.sort((a, b) => b.resultDate.localeCompare(a.resultDate));
    lastPcFiltered = filtered;
    pcCount.textContent = `該当 ${filtered.length.toLocaleString()} 件（掲載 ${pcItems.length.toLocaleString()} 件中）`;
    pcList.replaceChildren();
    for (const item of filtered.slice(0, 100)) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページで結果を確認');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(
        el('h3', '', item.title),
        el('p', 'meta', `カテゴリー：${item.category}／所管：${item.ministry || 'データなし'}`),
        el('p', 'meta', `結果公示日：${item.resultDate || 'データなし'}／案の公示日：${item.published || 'データなし'}／受付締切：${item.deadline || 'データなし'}`),
        el('p', 'meta', `命令等の公布日：${item.promulgated || 'データなし'}／提出意見数：${item.opinions === null ? 'データなし' : item.opinions.toLocaleString() + '件'}／案件番号：${item.id}`),
        link,
      );
      pcList.append(card);
    }
    if (filtered.length > 100) pcList.append(el('p', 'meta', '先頭100件を表示しています。検索で絞り込んでください。'));
    if (!filtered.length) pcList.append(el('p', '', '該当する結果公示案件がありません。'));
  };
  pcSearch.addEventListener('input', drawPc);
  pcCatSel.addEventListener('change', drawPc);
  pcSortSel.addEventListener('change', drawPc);

  let statsData: CivicStatsFile | null = null;
  const drawStat = () => {
    if (!statsData) return;
    const ind = statsData.indicators[Number(statSel.value)] ?? statsData.indicators[0];
    if (!ind) return;
    const table = el('table', 'data-table');
    const thead = el('thead', '');
    const hrow = el('tr', '');
    hrow.append(el('th', '', '地域'));
    for (const y of ind.years) hrow.append(el('th', '', String(y)));
    thead.append(hrow);
    const tbody = el('tbody', '');
    const addRow = (label: string, values: Array<number | null>) => {
      const tr = el('tr', '');
      tr.append(el('td', '', label));
      for (const v of values) tr.append(el('td', '', v === null ? 'データなし' : v.toLocaleString()));
      tbody.append(tr);
    };
    addRow('全国', ind.national);
    statsData.prefectures.forEach((pref, i) => addRow(pref, ind.prefectureRows[i] ?? []));
    table.append(thead, tbody);
    statTableWrap.replaceChildren(
      el('p', 'meta', `指標：${ind.name}／出典統計：${ind.stat}／収録年：${ind.years[0]}〜${ind.years[ind.years.length - 1]}年。欠損は「データなし」と表示し、0とは区別します。`),
      table,
    );
  };
  statSel.addEventListener('change', drawStat);

  let catItems: CatalogItem[] = [];
  const drawCat = () => {
    const q = catSearch.value.trim();
    const filtered = catItems.filter((i) => (!catQuerySel.value || i.query === catQuerySel.value) && (!q || i.title.includes(q) || i.organization.includes(q) || i.query.includes(q)));
    catCount.textContent = `該当 ${filtered.length.toLocaleString()} 件（掲載 ${catItems.length.toLocaleString()} 件中）`;
    catList.replaceChildren();
    for (const item of filtered) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', 'データセット詳細（公式）');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(
        el('h3', '', item.title),
        el('p', 'meta', `提供機関：${item.organization || 'データなし'}／検索語：${item.query}`),
        el('p', 'meta', `形式：${item.formats.length ? item.formats.join('・') : 'データなし'}／最終更新：${item.modified || 'データなし'}／利用条件：${item.license ?? 'カタログ未設定（個別確認が必要）'}`),
        link,
      );
      catList.append(card);
    }
    if (!filtered.length) catList.append(el('p', '', '該当するデータセットがありません。'));
  };
  catSearch.addEventListener('input', drawCat);
  catQuerySel.addEventListener('change', drawCat);

  Promise.all([
    fetchJson<PcResultFile>('data/public-comment-results.json'),
    fetchJson<CivicStatsFile>('data/civic-statistics.json'),
    fetchJson<CatalogFile>('data/datagojp-catalog.json'),
  ]).then(([pc, stats, cat]) => {
    pcItems = pc.items;
    const allPcCat = el('option', '', 'すべてのカテゴリー'); allPcCat.value = ''; pcCatSel.append(allPcCat);
    for (const cat of [...new Set(pcItems.map((i) => i.category))].sort()) {
      const opt = el('option', '', cat); opt.value = cat; pcCatSel.append(opt);
    }
    pcMeta.replaceChildren(sourceBox(pc.meta));
    drawPc();
    statsData = stats;
    stats.indicators.forEach((ind, i) => {
      const opt = el('option', '', `${ind.name}（${ind.stat}）`);
      opt.value = String(i);
      statSel.append(opt);
    });
    statMeta.replaceChildren(sourceBox(stats.meta));
    drawStat();
    catItems = cat.items;
    const allQuery = el('option', '', 'すべての検索語'); allQuery.value = ''; catQuerySel.append(allQuery);
    for (const q of [...new Set(catItems.map((i) => i.query))]) {
      const opt = el('option', '', q); opt.value = q; catQuerySel.append(opt);
    }
    catMeta.replaceChildren(sourceBox(cat.meta));
    drawCat();
    status.textContent = `実データ 結果公示${pcItems.length.toLocaleString()}件・公式統計${stats.indicators.length}指標・カタログ${catItems.length.toLocaleString()}件を読み込みました（結果公示取得日：2026-12-21／カタログ取得日：2026-12-22／公式統計取得日：2026-12-20）。`;
  }).catch(() => {
    status.textContent = '実データの読み込みに失敗しました（未取得）。公式ページで確認してください。';
  });
}


// ===== 分析ダッシュボード（掲載中の公式実データの集計のみ） =====
function barRow(label: string, value: number, max: number, valueLabel: string): HTMLElement {
  const row = el('div', 'bar-row');
  const track = el('div', 'bar-track');
  const fill = el('div', 'bar-fill');
  fill.style.width = `${max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0}%`;
  track.append(fill);
  row.append(el('span', 'bar-label', label), track, el('span', 'bar-value', valueLabel));
  return row;
}

function renderAnalysis(): void {
  const page = el('section', '');
  page.append(el('h1', '', '分析ダッシュボード（公式実データの集計）'), notice(),
    el('p', '', '本サイトに掲載中の公式・公開データ（結果公示は2026年12月21日、自治体・公式統計は2026年12月20日取得）を集計したものです。パブリック・コメントの件数・提出意見数は、住民全体の意思や賛否、問題の発生件数を表すものではありません。オープンデータ掲載率は一覧への掲載割合であり、自治体の取組の有無や優劣を断定しません。'));
  const status = el('p', 'meta', '実データを読み込み中です…');
  const body = el('div', '');
  page.append(status, body);
  root.replaceChildren(page);

  Promise.all([
    fetchJson<PcResultFile>('data/public-comment-results.json'),
    fetchJson<CivicStatsFile>('data/civic-statistics.json'),
  ]).then(([pc, stats]) => {
    const totalOpinions = pc.items.reduce((sum, i) => sum + (i.opinions ?? 0), 0);
    const summary = el('div', 'card-grid');
    for (const [value, label] of [
      [`${pc.items.length.toLocaleString()}件`, '結果公示案件（掲載分）'],
      [`${totalOpinions.toLocaleString()}件`, '提出意見数の合計（掲載分・賛否ではない）'],
      [`${new Set(pc.items.map((i) => i.category)).size}分類`, '結果公示カテゴリー数'],
      ['80.1%', 'オープンデータ取組済一覧への掲載率（1,573／1,965団体）'],
    ] as Array<[string, string]>) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      summary.append(card);
    }
    body.append(summary);

    const aggregate = (key: (i: PcResult) => string) => {
      const map = new Map<string, { count: number; opinions: number }>();
      for (const item of pc.items) {
        const k = key(item) || 'データなし';
        const cur = map.get(k) ?? { count: 0, opinions: 0 };
        cur.count += 1; cur.opinions += item.opinions ?? 0;
        map.set(k, cur);
      }
      return [...map.entries()].sort((a, b) => b[1].count - a[1].count || b[1].opinions - a[1].opinions);
    };
    const addBars = (title: string, rows: Array<[string, { count: number; opinions: number }]>, note: string) => {
      const card = el('div', 'card');
      card.append(el('h2', '', title), el('p', 'meta', note));
      const top = rows.slice(0, 10);
      const max = top[0]?.[1].count ?? 0;
      for (const [label, v] of top) {
        card.append(barRow(label, v.count, max, `${v.count}件／意見${v.opinions.toLocaleString()}件`));
      }
      body.append(card);
    };
    addBars('結果公示：カテゴリー別 上位10', aggregate((i) => i.category), '出典：e-Govパブリック・コメント結果公示RSS（PDL1.0、2026年12月21日取得、掲載213件の集計）');
    addBars('結果公示：所管別 上位10', aggregate((i) => i.ministry), '出典：同上。所管名はRSS掲載表記のまま集計しています。');

    const topCard = el('div', 'card');
    topCard.append(el('h2', '', '提出意見数が多い結果公示案件 上位5'),
      el('p', 'meta', '意見数の多さは関心の目安であり、賛成・反対の内訳や住民全体の意思ではありません。内容は公式ページで確認してください。'));
    for (const item of [...pc.items].sort((a, b) => (b.opinions ?? 0) - (a.opinions ?? 0)).slice(0, 5)) {
      const row = el('div', 'row task-row');
      const link = el('a', 'button secondary', '公式ページ');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      row.append(el('span', '', `${item.title}（${item.category}／提出意見${(item.opinions ?? 0).toLocaleString()}件）`), link);
      topCard.append(row);
    }
    body.append(topCard);

    const coverage = PREFECTURES.map((pref, i) => {
      const [total, listed] = REGION_STATS[i] ?? [0, 0];
      return { pref, total, listed, rate: total ? (listed / total) * 100 : 0 };
    }).sort((a, b) => b.rate - a.rate || b.listed - a.listed);
    const covCard = el('div', 'card');
    covCard.append(el('h2', '', 'オープンデータ取組済一覧への掲載率：都道府県別 上位10・下位10'),
      el('p', 'meta', '出典：総務省団体コード（令和6年1月1日現在）とデジタル庁「オープンデータ取組済自治体一覧」（2025年10月31日版）の統合集計。未掲載は取組なしを意味しません（未確認）。'));
    for (const row of [...coverage.slice(0, 10), ...coverage.slice(-10)]) {
      covCard.append(barRow(row.pref, row.rate, 100, `${row.rate.toFixed(1)}%（${row.listed}／${row.total}団体）`));
    }
    body.append(covCard);

    const statCard = el('div', 'card');
    statCard.append(el('h2', '', '市民参加・地域社会の公式統計：全国の最新値'),
      el('p', 'meta', '出典：統計ダッシュボード（e-Stat利用規約）。指標ごとに最新年が異なります。欠損年は飛ばし、データのある最新年を表示します。'));
    const table = el('table', 'data-table');
    const thead = el('thead', '');
    const hrow = el('tr', '');
    for (const h of ['指標', '出典統計', '最新年', '全国値']) hrow.append(el('th', '', h));
    thead.append(hrow);
    const tbody = el('tbody', '');
    for (const ind of stats.indicators) {
      let idx = -1;
      ind.national.forEach((v, i) => { if (v !== null) idx = i; });
      const tr = el('tr', '');
      tr.append(el('td', '', ind.name), el('td', '', ind.stat),
        el('td', '', idx >= 0 ? `${ind.years[idx]}年` : 'データなし'),
        el('td', '', idx >= 0 ? (ind.national[idx] as number).toLocaleString() : 'データなし'));
      tbody.append(tr);
    }
    table.append(thead, tbody);
    const wrap = el('div', 'table-wrap');
    wrap.append(table);
    statCard.append(wrap);
    body.append(statCard);
    status.textContent = `集計対象：結果公示${pc.items.length.toLocaleString()}件（取得日：2026-12-21）・公式統計${stats.indicators.length}指標・自治体1,965団体（取得日：2026-12-20）。`;
  }).catch(() => {
    status.textContent = '実データの読み込みに失敗しました（未取得）。公式ページで確認してください。';
  });
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', 'デジタル庁、総務省、内閣府、e-Stat、data.go.jp、自治体公式サイト、自治体オープンデータ、NPO法人ポータルサイトなどを優先して調査します。無断スクレイピングやアクセス制限の回避は行いません。'),
    el('p', '', '実データ掲載中：総務省「都道府県コード及び市区町村コード」（令和6年1月1日現在、全1,965団体）とデジタル庁「オープンデータ取組済自治体一覧」（2025年10月31日版、掲載1,573件）の統合データ、e-Govパブリック・コメント意見募集案件77件と結果公示案件213件（公式RSS、2026年12月21日取得）、統計ダッシュボードの市民参加・地域社会に関する公式統計13指標・7,524件（e-Stat利用規約、出典統計名併記）、e-Govデータポータルの自治体・NPO・市民参加関連データセット210件のカタログ（2026年12月22日取得）（メタデータのみ、本体の利用条件は個別確認）。自治体・パブリックコメントは公共データ利用規約（第1.0版）PDL1.0、統計はe-Stat利用規約に基づき出典を表示し、編集・加工した旨を明示しています。利用条件が確認できないデータは取り込まず、公式リンクに留めます。'),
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
  else if (hash.startsWith('#/civic-data')) renderCivicData();
  else if (hash.startsWith('#/analysis')) renderAnalysis();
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
