/* ============================================================
   お知らせ データファイル
   新しい記事は先頭に追加してください。

   フィールド:
     id       : 一意のID（URLに使用）
     date     : 'YYYY-MM-DD' 形式
     category : カテゴリ名
     title    : 記事タイトル
     excerpt  : 一覧に表示する概要文（100〜150字程度）
     image    : サムネイル画像パス（省略可）
     body     : 記事本文（HTML可）
============================================================ */

var NEWS_DATA = [
  {
    id: 'chukan-keiei-keikaku-2026-12',
    date: '2026-12-21',
    category: 'イベント',
    title: '第11期 中間経営計画発表会を開催しました',
    excerpt: '12月9日、NewValleyで初めてとなる中間経営計画発表会を開催しました。上半期の振り返りとこれからの計画の共有、安全運転表彰、そしてビンゴ大会。当日の様子を動画でご覧いただけます。',
    image: 'uploads/oshirase/chukan-2026-bingo.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">12月9日、<strong>第11期 中間経営計画発表会</strong>を開催しました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">年に1回の経営計画発表会から半年。計画の振り返りと、スタッフの交流の場として、今回初めて開いた会です。スタッフは50名を超えました。</p>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">当日の様子（動画・約3分）</h3>
      <div style="text-align:center;margin:16px 0;">
        <video controls playsinline preload="none" poster="uploads/oshirase/chukan-2026-poster.jpg" style="width:100%;max-width:360px;aspect-ratio:9/16;border-radius:16px;background:#f3eee6;"><source src="uploads/oshirase/chukan-2026.mp4" type="video/mp4"></video>
        <p style="font-size:13px;line-height:1.8;color:#6b6358;margin:8px 0 0;">再生すると音が出ます</p>
      </div>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">会の内容</h3>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li><strong>社長から</strong>：上半期の振り返りと、これからの計画</li>
        <li><strong>福祉事業部長から</strong>：事業部の発表</li>
        <li><strong>安全運転表彰</strong>：日頃から安全運転を徹底しているスタッフを表彰</li>
        <li><strong>ビンゴ大会</strong>：景品は総額15万円。1等は Nintendo Switch 2</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">ビンゴ大会は、スマホに表示されたカードを見ながら、会場みんなで盛り上がりました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">これからも笑顔で、お仕事もプライベートも楽しめる会社でありたいと思っています。</p>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">一緒に働く仲間を募集しています</h3>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">訪問介護と放課後等デイサービスを中心に、スタッフを募集しています。来年4月から働きたいと考えている方も、ぜひご連絡ください。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="kyujin.dc.html" style="display:inline-flex;align-items:center;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#ff6a13;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #c94f08;">募集中のお仕事を見る</a>
      </div>
    `
  },
  {
    id: 'jihatsu-houday-opening-april-2026-12',
    date: '2026-12-15',
    category: '採用情報',
    title: '新規事業所の開所時期についてのお知らせ',
    excerpt: '2月開所予定で準備を進めていた児童発達支援・放課後等デイサービス（併設）は、開所を延期し、4月の開所に向けて準備を進めています。オープニングスタッフは、これまでどおり募集中です。',
    image: 'uploads/marchyamato.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">2月開所予定で準備を進めていた<strong>児童発達支援・放課後等デイサービス（併設）</strong>は、開所を延期することになりました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">現在は<strong>2027年4月の開所</strong>に向けて準備を進めています。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;"><strong>オープニングスタッフは、これまでどおり募集中です。</strong>「まずは話を聞いてみたい」という方も大歓迎です。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="recruit-march-part.dc.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#ff6a13;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #c94f08;">募集内容を見る</a>
      </div>
    `
  },
  {
    id: 'chiiki-renkei-2026-12',
    date: '2026-12-11',
    category: 'お知らせ',
    title: 'DX・ITデザイン事業とモバイル事業を「地域連携事業部」にまとめました',
    excerpt: 'これまでのDX・ITデザイン事業とモバイル事業をひとつにまとめ、「NewValley 地域連携事業部」として、福祉・介護の事業所さまのご相談をひとつの窓口でお受けします。',
    image: '',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">これまでの<strong>DX・ITデザイン事業</strong>と<strong>モバイル事業</strong>をひとつにまとめ、「NewValley 地域連携事業部」になりました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">訪問介護アプリ「Y ONE」、ホームページ・採用ページ制作、スマホの見直し・修理、職員研修を、ひとつの窓口でご相談いただけます。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">エックスモバイルは、2026年12月1日から正規代理店としてご案内しています。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">ホームページのメニューも「地域連携事業部」にまとめました。以前のDX・ITデザインのページをブックマークしている方は、新しいページへ自動でご案内します。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;"><a href="/business/" style="color:#3F5F27;">地域連携事業部のページへ →</a><br><a href="/xmobile.dc.html" style="color:#3F5F27;">エックスモバイル正規代理店のページへ →</a></p>
    `
  },
  {
    id: 'kyodo-kenshu-2026-12',
    date: '2026-12-10',
    category: 'お知らせ',
    title: '12月17日・18日・19日に「強度行動障害支援者養成研修（基礎・実践）」をオンラインで開催します',
    excerpt: 'おかげさまで毎月開催できるようになった、リフルカレッジの強度行動障害支援者養成研修（基礎・実践）。12月は17日（木）〜19日（土）にZoomで開催します。お申込みは12月11日（金）まで、ご入金は12月14日（月）までです。資格を取るとどんな仕事で役立つかもまとめました。',
    image: '',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">当社が運営する研修校「<strong>リフルカレッジ（LIFUL College）</strong>」の<strong>強度行動障害支援者養成研修（基礎・実践）</strong>は、おかげさまでたくさんの方に受講いただき、<strong>毎月開催できるようになりました</strong>。受講してくださった皆さま、本当にありがとうございます。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">12月は、17日・18日・19日に開催します。講師は現役の支援者なので、現場ですぐ使える内容です。</p>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">日程</h3>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>12月17日（木）9:30〜18:50　基礎研修 1日目</li>
        <li>12月18日（金）9:30〜13:40　基礎研修 2日目</li>
        <li>12月18日（金）14:30〜18:40　実践研修 1日目</li>
        <li>12月19日（土）9:30〜18:50　実践研修 2日目</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">3日間で基礎と実践をまとめて受けられます。基礎のみ（17日・18日）、実践のみ（18日・19日）の受講もできます。</p>
      <div style="background:#fff4ec;border:2px solid #e8b48f;border-radius:16px;padding:20px 24px;margin:20px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0;"><strong>お申込み：12月11日（金）まで</strong><br><strong>ご入金：12月14日（月）まで</strong></p>
        <p style="font-size:14px;line-height:1.9;color:#6b6358;margin:8px 0 0;">テキストなどの教材は、受講前にご自宅へ郵送しています。締切ギリギリのお申込みだと、教材が間に合わず受講できなくなることがありますので、<strong>お早めのお申込み</strong>をおすすめします。定員は10名です。</p>
      </div>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">研修の内容</h3>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li><strong>受講方法</strong>：オンライン（Zoom）。ご自宅や事業所から受講できます（カメラはオンでお願いします）</li>
        <li><strong>指定・修了証</strong>：埼玉県の指定を受けた研修です。修了証は全国で有効。試験はなく、全科目を受講すると修了です</li>
        <li><strong>基礎研修</strong>：行動の背景の考え方／障がい特性の理解／伝わるコミュニケーション／わかりやすい環境づくり／権利擁護と支援者の心構え</li>
        <li><strong>実践研修</strong>：情報の整理／支援計画・支援手順の作成／記録を使った振り返り／チームで一貫した支援</li>
      </ul>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">受講料（税込・1名）</h3>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>基礎＋実践セット：<strong>37,400円</strong>（テキスト代込み）</li>
        <li>基礎のみ：20,900円（テキスト代込み）</li>
        <li>実践のみ：17,600円（テキストをお持ちでない方は別途3,520円）</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">お支払いは銀行振込です。法人でのお申込み（請求書払い）にも対応しています。</p>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">この資格は、どんな仕事で役立つの？</h3>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">強度行動障害支援者養成研修は、自傷や他害など、強い行動の表れがある方を支えるための研修です。修了すると、たとえば次のような場面で役立ちます。</p>
      <div style="background:#faf7f0;border-radius:16px;padding:20px 24px;margin:16px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0 0 4px;"><strong>① 放課後等デイサービス・児童発達支援</strong></p>
        <p style="font-size:14px;line-height:1.9;color:#6b6358;margin:0;">「強度行動障害児支援加算」は、実践研修の修了者を配置していることが要件のひとつです。</p>
      </div>
      <div style="background:#faf7f0;border-radius:16px;padding:20px 24px;margin:16px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0 0 4px;"><strong>② 行動援護（外出のサポート）</strong></p>
        <p style="font-size:14px;line-height:1.9;color:#6b6358;margin:0;">行動援護のヘルパーとして働くための研修要件として、基礎・実践の修了が認められています（あわせて一定の実務経験が必要です）。</p>
      </div>
      <div style="background:#faf7f0;border-radius:16px;padding:20px 24px;margin:16px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0 0 4px;"><strong>③ 重度訪問介護</strong></p>
        <p style="font-size:14px;line-height:1.9;color:#6b6358;margin:0;">基礎研修の修了で、行動障害のある方への重度訪問介護に従事できるようになります。</p>
      </div>
      <div style="background:#faf7f0;border-radius:16px;padding:20px 24px;margin:16px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0 0 4px;"><strong>④ 生活介護・グループホーム・短期入所など</strong></p>
        <p style="font-size:14px;line-height:1.9;color:#6b6358;margin:0;">「重度障害者支援加算」で、基礎研修の修了者は支援を行う職員として、実践研修の修了者は支援計画をつくる職員として位置づけられています。</p>
      </div>
      <div style="background:#faf7f0;border-radius:16px;padding:20px 24px;margin:16px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0 0 4px;"><strong>⑤ 相談支援</strong></p>
        <p style="font-size:14px;line-height:1.9;color:#6b6358;margin:0;">実践研修まで修了すると、相談支援の体制加算の対象になります。</p>
      </div>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">加算や資格のことだけでなく、「行動の背景を考える」「伝わる工夫をする」「チームで同じ支援をする」という考え方は、どの現場でも、毎日の支援の土台になります。</p>
      <p style="font-size:13px;line-height:1.9;color:#a99c8f;">※加算は、研修を修了するだけで算定できるものではありません。対象となる方の要件・支援計画の作成・記録・届出などが必要です。制度の内容は改定されることがあるため、最新の情報は自治体・厚生労働省の資料でご確認ください。</p>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">お申込み</h3>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">リフルカレッジのホームページから、Webフォーム（約3分）でお申込みいただけます。教材の郵送があるため、お早めにお申込みください。締切を過ぎた方は、次回（2027年1月）の日程もご確認ください。</p>
      <div style="background:#faf7f0;border-radius:16px;padding:20px 24px;margin:20px 0;">
        <p style="font-size:15px;line-height:2.0;color:#43332a;margin:0 0 6px;"><strong>12月の受講お申込みURL</strong></p>
        <ul style="font-size:14px;line-height:1.9;color:#6b6358;padding-left:1.4em;margin:0;">
          <li>基礎＋実践セット（12/17〜19）：<br><a href="https://www.liful-college.com/apply.html?offer=kyodo-2612-set" target="_blank" rel="noopener" style="color:#4a7a3f;word-break:break-all;">https://www.liful-college.com/apply.html?offer=kyodo-2612-set</a></li>
          <li>基礎のみ（12/17〜18）：<br><a href="https://www.liful-college.com/apply.html?offer=kyodo-2612-kiso" target="_blank" rel="noopener" style="color:#4a7a3f;word-break:break-all;">https://www.liful-college.com/apply.html?offer=kyodo-2612-kiso</a></li>
          <li>実践のみ（12/18〜19）：<br><a href="https://www.liful-college.com/apply.html?offer=kyodo-2612-jissen" target="_blank" rel="noopener" style="color:#4a7a3f;word-break:break-all;">https://www.liful-college.com/apply.html?offer=kyodo-2612-jissen</a></li>
          <li>研修の詳しい内容：<br><a href="https://www.liful-college.com/kyodo.html" target="_blank" rel="noopener" style="color:#4a7a3f;word-break:break-all;">https://www.liful-college.com/kyodo.html</a></li>
        </ul>
        <p style="font-size:13px;line-height:1.8;color:#a99c8f;margin:10px 0 0;">※当日のZoomの参加URLは、お申込み・ご入金のあとに「受講のご案内」でお送りします。</p>
      </div>
      <div style="text-align:center;margin:32px 0 0;display:flex;flex-direction:column;align-items:center;gap:14px;">
        <a href="https://www.liful-college.com/apply.html?offer=kyodo-2612-set" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#4a7a3f;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #3a6131;">12月の研修に申し込む →</a>
        <a href="https://www.liful-college.com/kyodo.html" target="_blank" rel="noopener" style="text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:14px;color:#6f9fc1;">研修の詳しい内容を見る（リフルカレッジ）→</a>
      </div>
    `
  },
  {
    id: 'biz-hp-update-day1-2026-12',
    date: '2026-12-04',
    category: 'お知らせ',
    title: '営業部HP更新中。1日目。',
    excerpt: '営業部（地域連携事業部）のホームページを更新中です。1日目。少しずつ内容を増やしていきます。',
    image: '',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">営業部HP更新中。1日目。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">少しずつ内容を増やしていきます。</p>
    `
  },
  {
    id: 'xmobile-dairiten-2026-12',
    date: '2026-12-01',
    category: 'お知らせ',
    title: '12月1日から、エックスモバイル正規代理店がスタートしました',
    excerpt: '2026年12月1日から、NewValley 地域連携事業部でエックスモバイル正規代理店としての取り扱いを始めました。法人のお客さま・福祉サービスの利用者さま・施設さまのスマホの見直しや修理のご相談を受け付けています。',
    image: '',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">2026年12月1日から、NewValley 地域連携事業部でエックスモバイル正規代理店としての取り扱いを始めました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">法人のお客さま、福祉サービスの利用者さま、施設さまのスマホの見直し・修理のご相談を受け付けています。お気軽にご相談ください。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;"><a href="/business/mobile/" style="color:#3F5F27;">スマホの見直し・修理について →</a></p>
    `
  },
  {
    id: 'jihatsu-houday-opening-2026-12',
    date: '2026-12-02',
    category: '採用情報',
    title: '大和市の新しい児童発達支援・放課後等デイ（2027年4月オープン予定）のスタッフを募集しています',
    excerpt: '2027年4月、大和市に児童発達支援と放課後等デイサービスを併設した事業所をオープンします。児童指導員の資格をお持ちの常勤スタッフを8名募集中です。運転免許がなくても応募できます（免許がある方は優遇）。面接は12月から、入社は2月〜4月など後からでも大丈夫です。',
    image: 'uploads/marchyamato.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">2027年4月、大和市に<strong>児童発達支援と放課後等デイサービスを併設した新しい事業所</strong>をオープンします。オープンに向けて、一緒に事業所をつくっていくスタッフを募集しています。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">募集の内容</p>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>職種：児童指導員（正社員・短時間社員・パート）</li>
        <li>募集人数：資格をお持ちの常勤スタッフ 8名</li>
        <li>応募資格：児童指導員任用資格・保育士・教員免許など</li>
        <li><strong>運転免許がある方は優遇。なくても応募できます</strong></li>
        <li>面接：12月から</li>
        <li><strong>入社：2月・3月・4月など、後からの入社でも大丈夫です</strong></li>
        <li>勤務地：大和市</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">児童指導員の資格（任用資格）は、大学で学んだ分野（社会福祉・心理・教育・社会学など）や、子どもの福祉のお仕事の経験でも当てはまることがあります。<strong>「自分が当てはまるか分からない」という方も、お気軽にご応募ください。</strong>一度お話を伺ってご案内します。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">マーチ・びよんどなど、今ある事業所でも引き続き募集しています。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="recruit-march-part.dc.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#c86880;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #a5536a;">放課後等デイの求人を見る →</a>
      </div>
    `
  },
  {
    id: 'xmobile-store-close-2026-11',
    date: '2026-11-30',
    category: 'お知らせ',
    title: 'エックスモバイル大和桜ヶ丘駅前店の店舗運営終了のお知らせ（11月30日まで）',
    excerpt: 'モバイル事業の店舗運営を、2026年11月30日で終了します。12月からは、法人のお客さま・福祉サービスの利用者さま・施設さまへの対応が中心になります。個人のお客さまは予約制で対応し、修理・物販・イベントはウェブで受け付けます。',
    image: '',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">いつもエックスモバイル大和桜ヶ丘駅前店をご利用いただき、ありがとうございます。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">モバイル事業の<strong>店舗運営を、2026年11月30日で終了</strong>することになりました。これまでご来店いただいたみなさまに、心よりお礼申し上げます。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;"><strong>12月からの対応</strong></p>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>法人のお客さま、福祉サービスの利用者さま、施設さまへの対応が中心になります。</li>
        <li>個人のお客さまは、ご予約をいただいたときに対応します。</li>
        <li>修理・物販・イベントは、ウェブでの受付になります。</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">今お使いのスマートフォンや回線で困ったことがあれば、これまでどおりご連絡ください。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="https://www.xmobile-yamatosakuragaoka.com/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#6f9fc1;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #5a89ab;">ウェブ受付・お問い合わせはこちら →</a>
      </div>
    `
  },
  {
    id: 'kyodo-kensyu-2026-11',
    date: '2026-11-24',
    category: 'お知らせ',
    title: '強度行動障害支援者養成研修を11月23日から開催しています',
    excerpt: 'リフルカレッジのページを更新しました。11月23日から、強度行動障害支援者養成研修を開催しています。研修の詳細は、リフルカレッジのサイトをご覧ください。',
    image: 'uploads/oshirase/kyodo-kensyu-2026-11.jpg',
    body: `
      <img src="uploads/oshirase/kyodo-kensyu-2026-11.jpg" alt="強度行動障害支援者養成研修をオンラインで受講している様子" style="width:100%;border-radius:16px;margin:0 0 24px;">
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">リフルカレッジのページを更新しました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;"><strong>11月23日から、強度行動障害支援者養成研修</strong>を開催しています。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">研修の日程や申し込み方法などの詳細は、リフルカレッジのサイトをご覧ください。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="https://www.liful-college.com/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#4a7a3f;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #365c2e;">リフルカレッジのサイトへ →</a>
      </div>
    `
  },
  {
    id: 'nurse-kyujin-2026',
    date: '2026-11-13',
    category: '採用情報',
    title: '看護師の募集を始めました（日勤のみ・夜勤なし）',
    excerpt: '看護師の資格を生かして働く社員の募集を始めました。社内の医療相談、初任者研修の講師、生活介護などの看護業務をお任せします。日勤のみで夜勤はありません。週32時間・28時間の短時間社員も選べます。勤務地は大和市（桜ケ丘駅 徒歩1分）です。',
    image: 'uploads/company-group.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;"><strong>看護師の資格を生かして働く社員</strong>の募集を始めました。病院とはちがう形で、看護師の知識と経験を生かせるお仕事です。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">お任せする仕事</p>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>社内の医療相談（スタッフからの相談に看護師の立場で答えます）</li>
        <li>介護職員初任者研修の講師（医学的な知識の科目）</li>
        <li>生活介護などの事業所での看護業務</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">募集の内容</p>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>一般候補：月収例 35万円（年収例 450万円〜）</li>
        <li>管理者候補：月収例 40万円（年収例 500万円〜）</li>
        <li>働き方：40時間社員・32時間社員・28時間社員から選べます</li>
        <li><strong>日勤のみ（夜勤はありません）</strong></li>
        <li>応募資格：正看護師</li>
        <li>勤務地：大和市（桜ケ丘駅 徒歩1分）</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">「話だけ聞いてみたい」という方も大歓迎です。エントリーフォームから気軽にご連絡ください。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="recruit-nurse.dc.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#2f8f8a;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #1f6b67;">看護師の求人を見る →</a>
      </div>
    `
  },
  {
    id: 'saiyou-lp-2026',
    date: '2026-11-04',
    category: '採用情報',
    title: '採用ページ「まだ福祉の仕事、NewValleyとやってないの？」を公開しました',
    excerpt: '放課後等デイサービス・訪問介護スタッフの採用ページを公開しました。働きやすさにつながる5つの約束や、募集職種・給与、応募までの流れをまとめています。2027年4月オープン予定の新規事業所のオープニングスタッフも募集中です。',
    image: 'uploads/oshirase/saiyou-lp.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">放課後等デイサービス（マーチ・びよんど）と訪問介護（クラージュ）のスタッフを募集する採用ページ<strong>「まだ福祉の仕事、NewValleyとやってないの？」</strong>を公開しました！</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">このページで紹介していること</p>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>働きやすさにつながる5つの約束（希望休・未経験サポート・キャリア・直行直帰・子どもの成長）</li>
        <li>数字で見るNewValley</li>
        <li>募集職種と給与・勤務時間（放課後等デイ／訪問介護）</li>
        <li>応募までの流れ・よくある質問</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">また、<strong>2027年4月に大和市で新しい放課後等デイサービスがオープン予定</strong>です。オープニングスタッフを募集しています。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">「話だけ聞いてみたい」という方も大歓迎です。LINEやエントリーフォームから気軽にご連絡ください。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="careers/saiyou/" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#ff6a13;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #c94f08;">採用ページを見る →</a>
      </div>
    `
  },
  {
    id: 'emitas-kasan-2026',
    date: '2026-11-02',
    category: 'お知らせ',
    title: '相談支援事業所 えみたすサポートの体制加算について公表しました',
    excerpt: '相談支援事業所「えみたすサポート」が、行動障害支援体制加算・精神障害者支援体制加算・高次脳機能障害支援体制加算の対象事業所となりましたので公表いたします。',
    image: 'uploads/soudanemitasu.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">相談支援事業所「えみたすサポート」は、下記の体制加算の対象事業所となりましたので公表いたします。</p>
      <ul style="font-size:15px;line-height:2.0;color:#6b6358;padding-left:1.4em;">
        <li>行動障害支援体制加算</li>
        <li>精神障害者支援体制加算</li>
        <li>高次脳機能障害支援体制加算</li>
      </ul>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">それぞれの専門研修を修了した相談支援専門員を配置しています。引き続き、関係する研修を受講し、障がい特性の理解や支援技術の向上に努めてまいります。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">詳しい内容は、えみたすサポートのページに掲載しています。</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="emitas.dc.html#kasan" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#3a6b30;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #2a5022;">体制加算の公表を見る →</a>
      </div>
    `
  },
  {
    id: 'instagram-100-followers',
    date: '2026-11-02',
    category: 'お知らせ',
    title: 'Instagramフォロワー100人達成！',
    excerpt: 'このたび、Instagramのフォロワーが100人になりました！NewValleyに興味を持ち、フォローしてくださった皆さま、本当にありがとうございます！',
    image: 'uploads/oshirase/instagram-100.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">🎉 このたび、Instagramのフォロワーが100人になりました！</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">私たちNewValleyに興味を持ち、フォローしてくださった皆さま、本当にありがとうございます！<br>会社のことを知ってくださる方が100人もいることを、とても嬉しく、ありがたく感じています。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">これからも、神奈川県央エリアで必要とされ、地域の皆さまに信頼していただける会社を目指して、一歩ずつ成長してまいります。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">福祉を通じて地域に貢献し、たくさんの方に「NewValleyがあってよかった」と思っていただけるよう、これからも精進してまいります！</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">今後ともNewValleyをよろしくお願いいたします！✨</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="https://www.instagram.com/newvalley_recruit/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#c86880;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #a5506a;">Instagramを見る →</a>
      </div>
    `
  },
  {
    id: 'halloween-2026',
    date: '2026-10-30',
    category: 'イベント',
    title: '1日前ハロウィンを開催しました',
    excerpt: '今年のハロウィン当日（10/31）は土曜日で本部がお休みのため、1日前の10月30日にハロウィンを開催しました。仮装をして、いつもお世話になっている方へおやつを配ったり、事業所をまわったりしました。',
    image: 'uploads/oshirase/halloween2026-main.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">今年のハロウィン当日（10月31日）は土曜日で、本部はお休み。<br>ということで、NewValley は<strong>1日前の10月30日にハロウィン</strong>を開催しました🎃</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">朝のオンライン会議からみんな仮装で参加。この日のお仕事は「お菓子詰め」からスタートです。</p>
      <div style="max-width:300px;margin:20px auto;"><img src="uploads/oshirase/halloween2026-okashi.jpg" alt="お菓子詰めの様子" style="width:100%;height:auto;border-radius:14px;display:block;" loading="lazy"></div>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">いつもお世話になっている方へ</h3>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">仮装のまま、いつもお世話になっている不動産屋さん・整骨院さん・近所のお店へおやつを配りにまわりました。整骨院さんとは一緒に動画撮影、お店では逆におやつをいただいてしまいました。ありがとうございました！</p>
      <div style="max-width:300px;margin:20px auto;"><img src="uploads/oshirase/halloween2026-seikotsu.jpg" alt="整骨院さんと一緒に" style="width:100%;height:auto;border-radius:14px;display:block;" loading="lazy"></div>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">事業所めぐり</h3>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">マーチ大和では、スタッフのみんなが笑顔で迎えてくれました。放課後等デイサービス びよんど にもおじゃましました。しょうが人形の正体は…ちょっと明かせません🤫</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:560px;margin:20px auto;"><img src="uploads/oshirase/halloween2026-march.jpg" alt="マーチ大和のスタッフ" style="width:100%;height:auto;border-radius:14px;display:block;" loading="lazy"><img src="uploads/oshirase/halloween2026-biyondo.jpg" alt="びよんどにて" style="width:100%;height:auto;border-radius:14px;display:block;" loading="lazy"></div>

      <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:36px 0 12px;">最後は高座渋谷駅へ</h3>
      <div style="max-width:300px;margin:20px auto;"><img src="uploads/oshirase/halloween2026-station.jpg" alt="高座渋谷駅にて" style="width:100%;height:auto;border-radius:14px;display:block;" loading="lazy"></div>

      <div style="background:#faf7f0;border-radius:16px;padding:24px 28px;margin:32px 0;">
        <p style="font-size:15px;line-height:2.0;color:#6b6358;margin:0;">「イベントやろう！」と社長が積極的に盛り上げる会社です。<br>来年は<strong>放課後デイのスタッフも一緒に、大和市のハロウィンイベントに参加予定</strong>です🎃</p>
      </div>

      <p style="font-size:15px;line-height:2.0;color:#6b6358;">楽しく働く会社で、一緒に働きませんか？</p>
      <div style="text-align:center;margin:32px 0 0;">
        <a href="/careers/" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#4a7a3f;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #365c2e;">採用情報を見る →</a>
      </div>
    `
  },
  {
    id: 'waku-award-2026',
    date: '2026-02-23',
    category: 'お知らせ',
    title: '大和市よりワーク・ライフ・バランス推進企業として表彰されました',
    excerpt: '令和7年度 大和市女性活躍及びワーク・ライフ・バランス推進企業表彰において、株式会社 New Valley が選考されました。令和7年11月21日の大和市産業人表彰式にて、大和市長より表彰状と記念品が贈られました。',
    image: 'uploads/oshirase/大和市より-ワークバランス推進企業として表彰.jpg',
    body: `
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">令和7年度 大和市女性活躍及びワーク・ライフ・バランス推進企業表彰において、株式会社 New Valley が選考されました。</p>
      <p style="font-size:15px;line-height:2.0;color:#6b6358;">令和7年11月21日（金）に開催した大和市産業人表彰式にて、大和市長より表彰状と記念品が贈られました。</p>

      <div style="background:#faf7f0;border-radius:16px;padding:24px 28px;margin:28px 0;">
        <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:17px;color:#43332a;margin:0 0 14px;">評価いただいた取り組み</h3>
        <ul style="font-size:15px;line-height:2.0;color:#6b6358;margin:0;padding-left:20px;">
          <li>多様性を受け入れる風土</li>
          <li>リラクゼーション支援制度（事業所でのマッサージ施術料無料、理美容代の補助等）</li>
          <li>資格取得支援制度</li>
          <li>家庭都合による復職制度</li>
        </ul>
      </div>

      <p style="font-size:14px;line-height:2.0;color:#6b6358;">今後もスタッフが働きやすい職場環境づくりに取り組んでまいります。</p>

      <p style="font-size:13px;color:#a99c8f;margin-top:28px;">出典：わくわくWAKU（男女共同参画社会を目指す情報誌） MAR 2026 Volume38</p>
    `
  },
  {
    id: 'training-qualification-2025',
    date: '2026-06-26',
    category: '採用情報',
    title: '社内研修で各種資格取得できます',
    excerpt: '当社では在職中に強度行動障がい（行動援護）・同行援護などの資格取得を支援しています。資格がなくても研修生として働きながら取得を目指せます。',
    image: '',
    body: `
      <h2 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:22px;color:#43332a;margin:0 0 8px;">社内研修で各種資格取得できます</h2>

      <div style="background:#faf7f0;border-radius:16px;padding:28px 32px;margin:32px 0;">
        <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:0 0 14px;">強度行動障害（行動援護）</h3>
        <p style="font-size:15px;line-height:2.0;color:#6b6358;margin:0;">行動援護と呼び方が２通りあります。対象者への支援は同じです。<br>当社ではよりカリキュラムの濃い<strong>強度行動障がいの資格取得</strong>を目指します。</p>
      </div>

      <div style="background:#faf7f0;border-radius:16px;padding:28px 32px;margin:32px 0;">
        <h3 style="font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:18px;color:#43332a;margin:0 0 14px;">同行援護</h3>
        <p style="font-size:15px;line-height:2.0;color:#6b6358;margin:0;">視覚障がい者の支援に必要な資格です。</p>
      </div>

      <div style="background:#fff8f0;border:2px solid #e8c898;border-radius:16px;padding:28px 32px;margin:32px 0;">
        <p style="font-size:15px;line-height:2.0;color:#6b6358;margin:0;">資格がなくても<strong>研修生としてお仕事可能</strong>です。<br>その間に初任者などの資格取得を目指します。<br>取得と現場の両輪でより実務的な能力が身に付きます。</p>
      </div>

      <div style="text-align:center;margin:40px 0 0;">
        <p style="font-size:14px;color:#a99c8f;margin:0 0 18px;">研修はリフルカレッジで受講できます</p>
        <a href="https://www.liful-college.com/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:'Zen Maru Gothic',sans-serif;font-weight:700;font-size:16px;color:#fff;background:#4a7a3f;padding:16px 36px;border-radius:999px;box-shadow:0 4px 0 #365c2e;">リフルカレッジのサイトへ →</a>
      </div>
    `
  },
  {
    id: 'welcome-2025',
    date: '2026-06-26',
    category: 'お知らせ',
    title: 'ニューバリー公式サイトをリニューアルしました',
    excerpt: '株式会社ニューバリーの公式ウェブサイトをリニューアルしました。各事業所の情報や採用情報を随時更新してまいります。ぜひお気軽にご覧ください。',
    image: 'uploads/company.jpg',
    body: `
      <p>株式会社ニューバリーの公式ウェブサイトをリニューアルしました。</p>
      <p>各事業所（マーチ大和・マーチ町田・びよんど・クラージュ・えみたすサポート）の最新情報や、採用情報を随時更新してまいります。</p>
      <p>ご不明な点はLINEまたはお問い合わせフォームよりお気軽にご連絡ください。</p>
    `
  }
];

/* カテゴリカラーマップ */
var NEWS_CATEGORY_COLORS = {
  'お知らせ':   '#4a7a3f',
  '採用情報':   '#6f9fc1',
  'イベント':   '#c86880',
  '活動報告':   '#c88a5a',
  'スタッフ':   '#6878b8',
  'その他':     '#a99c8f'
};

function newsCategoryColor(cat) {
  return NEWS_CATEGORY_COLORS[cat] || '#a99c8f';
}

function newsFormatDate(str) {
  var d = new Date(str);
  return d.getFullYear() + '年' + (d.getMonth()+1) + '月' + d.getDate() + '日';
}

/* 投稿日から5日間は NEW を表示 */
function newsIsNew(dateStr) {
  if (!dateStr) return false;
  var p = String(dateStr).split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
  var t = new Date(); t.setHours(0, 0, 0, 0);
  var days = Math.round((t - d) / 86400000);
  return days >= 0 && days < 5;
}
function newsNewBadge(dateStr) {
  return newsIsNew(dateStr) ? '<span style="flex:none;font-family:\'Quicksand\',sans-serif;font-weight:700;font-size:11px;letter-spacing:.06em;color:#fff;background:#e0564a;padding:2px 9px;border-radius:999px;line-height:1.6;">NEW</span>' : '';
}
