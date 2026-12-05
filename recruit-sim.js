/* =====================================================================
   放デイ求人ページ「お給料チェック」（recruit-march-part.dc.html）
   - 金額はこの CONFIG だけで管理しています（求人ページ・採用サイトと同じ数字）
   - 結果は目安です。実際の条件は面談で決まります
   - 名前・連絡先などの個人情報は入力させず、どこにも保存しません
   ===================================================================== */
(function () {
  var CONFIG = {
    // 正社員（児童指導員・新規事業所）月給（円）
    seiTrain: [204500, 206500],   // 研修期間（2〜4か月）
    seiMain: [211500, 215500],    // 児童指導員へ移行後
    // 給与表（施設従事系基本給ベース）：月給＝基本給＋職能給（処遇改善含む・等級で変わる）＋業務手当
    // 公開は管理A・児発管まで（統括管理・マネージャーは金額を出さない）
    ladder: [
      { t: '指導員・研修', s: '入社後2〜4か月。仕事を覚えながら、児童指導員Bへ', m: [204500, 206500], train: true },
      { t: '児童指導員B', s: '児童指導員としてのスタート', m: [211500, 215500] },
      { t: '児童指導員A', s: '経験・評価により等級が上がります', m: [218500, 222000] },
      { t: '児童指導員S', s: '', m: [235500, 238000] },
      { t: '児童指導員S+', s: '', m: [244500, 247000] },
      { t: '児童指導員L', s: '現場のリーダー', m: [256000, 258000] },
      { t: '管理B', s: '事業所の運営を担う', m: [271000, 273500] },
      { t: '管理A', s: '', m: [315000, 317000] },
      { t: '児童発達支援管理責任者（兼務）', s: '実務経験と研修修了が必要。役職の月給に、兼務役職手当100,000円＋資格手当5,000円がつきます（例は管理Aと兼務）', m: [420000, 422000] }
    ],
    // 資格手当（月額・円）
    allow: { child: 5000, fukushi: 5000, kodo: 1000 },
    // 短時間社員：正社員の給与に対する割合（採用サイトの表記に合わせる）
    ratio: { s32: 0.8, s28: 0.6 },
    // パート時給（円）と、新規事業所の平日の勤務時間（13:00〜18:00 など＝5時間）
    partWage: [1226, 1500],
    partHoursPerDay: 5,
    weeksPerMonth: 4.3
  };
  var LINE_ID = '@296dkcwv';
  var LINE_URL = 'https://line.me/R/ti/p/' + LINE_ID;
  var TEL = '046-206-7238';

  var Q = [
    { id: 'quals', q: '持っている資格や、学んだことは？', sub: 'あてはまるものをすべて選んでください', type: 'multi', opts: [
      { v: 'hoiku', t: '保育士' },
      { v: 'kyoin', t: '教員免許（幼稚園・小学校・中学校・高校など）' },
      { v: 'shafuku', t: '社会福祉士・精神保健福祉士' },
      { v: 'univ', t: '4年制大学で、社会福祉・心理・教育・社会学のどれかを学んだ' },
      { v: 'none', t: 'どれもあてはまらない', excl: true },
      { v: 'unknown', t: 'よくわからない', excl: true }
    ]},
    { id: 'exp', q: '子どもや福祉に関わる仕事の経験は？', type: 'one', opts: [
      { v: 'none', t: '経験はない' },
      { v: 'short', t: '2年未満' },
      { v: 'child2', t: '2年以上（放課後デイ・児童発達支援など、子どもの福祉）' },
      { v: 'other2', t: '2年以上（介護・障がい福祉など、大人の福祉）' }
    ]},
    { id: 'lic', q: '運転免許は？', type: 'one', opts: [
      { v: 'car', t: '普通自動車免許がある' },
      { v: 'none', t: '普通自動車免許はない' }
    ]},
    { id: 'style', q: '希望の働き方は？', type: 'one', opts: [
      { v: 'sei', t: '正社員', d: 'しっかり働いて、新しい事業所を一緒につくりたい' },
      { v: 's32', t: '短時間社員（週32時間）', d: '社員（契約社員）として、家庭と両立したい' },
      { v: 's28', t: '短時間社員（週28時間）', d: 'もう少し時間を短くしたい' },
      { v: 'part', t: 'パート', d: '午後だけ、自分のペースで働きたい' }
    ]},
    { id: 'days', q: '週に何日くらい働けそうですか？', sub: '平日は午後の5時間くらい（例：13:00〜18:00）で計算します', type: 'one', when: function (a) { return a.style === 'part'; }, opts: [
      { v: 2, t: '週2日くらい' }, { v: 3, t: '週3日くらい' }, { v: 4, t: '週4日くらい' }, { v: 5, t: '週5日' }
    ]},
    { id: 'start', q: '働くならいつからがいいですか？', type: 'one', opts: [
      { v: 'feb', t: '2027年2月から' }, { v: 'mar', t: '2027年3月から' }, { v: 'apr', t: '2027年4月から' },
      { v: 'later', t: 'それより後' }, { v: 'undecided', t: 'まだ決めていない' }
    ]}
  ];

  var A = {}, box;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function yen(n) { return Math.round(n).toLocaleString() + '円'; }
  function man(n) { return (Math.round(n / 1000) / 10).toFixed(1) + '万円'; }
  function visible() { return Q.filter(function (q) { return !q.when || q.when(A); }); }
  function has(k) { return (A.quals || []).indexOf(k) >= 0; }
  function label(id, v) {
    var q = Q.filter(function (x) { return x.id === id; })[0];
    if (q.type === 'multi') return (v || []).map(function (x) { return label1(q, x); }).join('、');
    return label1(q, v);
  }
  function label1(q, v) { var o = q.opts.filter(function (x) { return x.v === v; })[0]; return o ? o.t : ''; }
  function arrow() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'; }

  function start() {
    A = {};
    box.innerHTML =
      '<div class="sm-card sm-start">' +
        '<p class="sm-eye">30秒でかんたん</p>' +
        '<h3>あなたのお給料、どのくらい？</h3>' +
        '<p>資格・経験・運転免許・働き方に答えるだけで、<br class="pc">新しい事業所でのお給料の目安がわかります。</p>' +
        '<ul class="sm-pts"><li>質問は5〜6問</li><li>名前や連絡先の入力なし</li><li>資格がわからなくてもOK</li></ul>' +
        '<button type="button" class="btn sm-go">お給料をチェックする ' + arrow() + '</button>' +
      '</div>';
    box.querySelector('.sm-go').onclick = function () { ask(0, true); };
  }

  function ask(i, scroll) {
    var qs = visible(), q = qs[i];
    if (!q) return result();
    var cur = A[q.id];
    var opts = q.opts.map(function (o, k) {
      var on = q.type === 'multi' ? (cur || []).indexOf(o.v) >= 0 : cur === o.v;
      return '<button type="button" class="sm-opt" data-k="' + k + '" aria-pressed="' + on + '"><b>' + esc(o.t) + '</b>' + (o.d ? '<small>' + esc(o.d) + '</small>' : '') + '</button>';
    }).join('');
    box.innerHTML =
      '<div class="sm-card">' +
        '<div class="sm-prog"><span style="width:' + Math.round(i / qs.length * 100) + '%"></span></div>' +
        '<p class="sm-step">Q' + (i + 1) + ' / ' + qs.length + '</p>' +
        '<h3 class="sm-q">' + esc(q.q) + '</h3>' + (q.sub ? '<p class="sm-sub">' + esc(q.sub) + '</p>' : '') +
        '<div class="sm-opts' + (q.opts.length > 4 ? ' two' : '') + '">' + opts + '</div>' +
        '<div class="sm-nav">' +
          (i > 0 ? '<button type="button" class="sm-back">← 戻る</button>' : '<span></span>') +
          (q.type === 'multi' ? '<button type="button" class="btn btn-s sm-next"' + ((cur || []).length ? '' : ' disabled') + '>次へ ' + arrow() + '</button>' : '') +
        '</div>' +
      '</div>';
    box.querySelectorAll('.sm-opt').forEach(function (b) {
      b.onclick = function () {
        var o = q.opts[+b.getAttribute('data-k')];
        if (q.type === 'one') { A[q.id] = o.v; ask(i + 1, true); return; }
        var list = (A[q.id] || []).slice(), at = list.indexOf(o.v);
        if (at >= 0) list.splice(at, 1);
        else if (o.excl) list = [o.v];
        else { list = list.filter(function (v) { return v !== 'none' && v !== 'unknown'; }); list.push(o.v); }
        A[q.id] = list; ask(i, false);
      };
    });
    var back = box.querySelector('.sm-back'); if (back) back.onclick = function () { ask(i - 1, true); };
    var next = box.querySelector('.sm-next'); if (next) next.onclick = function () { ask(i + 1, true); };
    if (scroll) box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function result() {
    var c = CONFIG;
    var jido = has('hoiku') || has('kyoin') || has('shafuku') || has('univ') || A.exp === 'child2';
    var unknown = has('unknown');
    var asJido = jido || unknown;
    var noLic = A.lic === 'none';
    var role, roleNote, payTitle, payBig, payLines = [], notes = [], other = '';

    if (jido) { role = '児童指導員として応募できそうです'; roleNote = 'お持ちの資格や経験は、面談で一緒に確認します。'; }
    else if (unknown) { role = '児童指導員にあたるか、一緒に確認しましょう'; roleNote = '大学で学んだことや、これまでのお仕事の経験で当てはまることがあります。ここでは児童指導員として計算しています。'; }
    else { role = '「指導員」（資格不要）からスタートできます'; roleNote = '働きながら、強度行動障害の資格を社内で取得できます。高校卒業以上の方は、児童福祉の仕事を2年以上続けると、児童指導員の対象になります。'; }

    if ((A.style === 'sei' || A.style === 's32' || A.style === 's28') && !asJido) {
      payTitle = 'パートでのスタートが中心です';
      payBig = '時給 ' + c.partWage[0].toLocaleString() + '〜' + c.partWage[1].toLocaleString() + '円';
      payLines.push('資格がない場合は、パートでのスタートが中心です。社員としての働き方は、面談でご相談ください。');
    } else if (A.style === 'sei') {
      payTitle = '正社員の月給（目安）';
      payBig = '月給 ' + yen(c.seiMain[0]) + '〜' + yen(c.seiMain[1]);
      payLines.push('研修期間（2〜4か月）は 月給 ' + yen(c.seiTrain[0]) + '〜' + yen(c.seiTrain[1]));
      payLines.push('12か月分で 約' + man(c.seiMain[0] * 12) + '〜' + man(c.seiMain[1] * 12) + '（このほかに賞与あり）');
      payLines.push('年間休日105日＋夏季3日・冬季3日・バースデー休暇1日、有給休暇10日');
      notes.push('ほかに、運転手当（運転免許があり送迎をする社員）、精勤手当・会議手当（各10,000円・条件あり）、家族手当（1人5,000円）、通勤費があります。');
    } else if (A.style === 's32' || A.style === 's28') {
      var r = c.ratio[A.style];
      payTitle = '短時間社員の月給（目安）';
      payBig = '月給 約' + man(c.seiMain[0] * r) + '〜' + man(c.seiMain[1] * r);
      payLines.push('正社員の月給の' + Math.round(r * 100) + '%で計算した目安です。くわしい金額は面談でご案内します。');
      payLines.push('社員（契約社員）として働けます。曜日・時間はご家庭に合わせて相談できます。');
      notes.push('ほかに、運転手当（運転免許があり送迎をする社員）や資格手当などがあります。');
    } else {
      var h = c.partHoursPerDay * A.days * c.weeksPerMonth;
      payTitle = 'パートの月収（目安）';
      payBig = '月 約' + man(c.partWage[0] * h) + '〜' + man(c.partWage[1] * h);
      payLines.push('時給 ' + c.partWage[0].toLocaleString() + '〜' + c.partWage[1].toLocaleString() + '円 × 1日5時間 × 週' + A.days + '日 で計算しています。');
      payLines.push('時給は、送迎ができるか・資格・経験などで決まります。残業はありません。');
    }

    if (noLic && asJido) notes.push('児童指導員は、運転免許がなくても応募できます（免許がある方は優遇）。');
    if (!noLic) notes.push('運転免許がある方は優遇します。送迎もお願いできると、お仕事の幅が広がります。');
    if (noLic && !asJido) {
      notes.push('放デイの「指導員」は送迎があるため、普通自動車免許が必要です。');
      other = '<a class="sm-other" href="careers/career/kaigo/">訪問介護（クラージュ）など、ほかの働き方もご案内できます ' + arrow() + '</a>';
    }

    var allowList = [];
    if (has('hoiku') || has('kyoin') || has('univ') || A.exp === 'child2') allowList.push('保育士・児童指導員 月' + c.allow.child.toLocaleString() + '円');
    if (has('shafuku')) allowList.push('社会福祉士・精神保健福祉士 月' + c.allow.fukushi.toLocaleString() + '円');
    var showAllow = allowList.length && A.style !== 'part';

    var r2 = (A.style === 's32' || A.style === 's28') ? c.ratio[A.style] : 1;
    var nowIdx = asJido ? 0 : -1;
    var road = c.ladder.map(function (st, k) {
      var lo = st.m[0] * r2, hi = st.m[1] * r2;
      var mon = (r2 < 1 ? '月給 約' + man(lo) + '〜' + man(hi) : '月給 ' + yen(lo) + '〜' + yen(hi));
      var yr = st.train ? '' : '<i>12か月で 約' + Math.round(lo * 12 / 10000) + '〜' + Math.round(hi * 12 / 10000) + '万円</i>';
      return '<li class="' + (k === nowIdx ? 'now' : '') + (k === c.ladder.length - 1 ? ' top' : '') + '">' + (k === nowIdx ? '<span class="here">ここからスタート</span>' : '') +
        '<b>' + esc(st.t) + '</b><em>' + esc(mon) + '</em>' + yr + (st.s ? '<small>' + esc(st.s) + '</small>' : '') + '</li>';
    }).join('');
    var roadHead = A.style === 'part' ? '社員になった場合の、これからの道すじ' : (r2 < 1 ? 'これからの道すじ（短時間社員の場合・正社員の' + Math.round(r2 * 100) + '%）' : 'これからの道すじ');
    var roadHtml = '<div class="sm-road"><h4>' + esc(roadHead) + '</h4>' +
      (asJido ? '' : '<p class="sm-road-n">資格がない方は「指導員」からスタートし、児童指導員の対象になると、この道すじに進めます。</p>') +
      '<ol>' + road + '</ol><p class="sm-road-n">このほかに、さらに上の役職（統括管理など）もあります。年収は月給×12か月で、賞与は含みません。等級は経験・評価により上がります。</p></div>';

    var startMsg = { feb: '2月の入社、大歓迎です。面接は12月から行っています。', mar: '3月からの入社でも大丈夫です。面接は12月から行っています。', apr: '4月からの入社でも大丈夫です。面接は12月から行っています。', later: '後からの入社でも大丈夫です。まずは見学・相談だけでもどうぞ。', undecided: 'まだ決まっていなくても大丈夫です。まずは見学・相談だけでもどうぞ。' }[A.start];

    var lineText = [
      '【放デイ お給料チェックの結果】',
      '資格：' + label('quals', A.quals),
      '経験：' + label('exp', A.exp),
      '運転免許：' + label('lic', A.lic),
      '働き方：' + label('style', A.style) + (A.style === 'part' ? '（' + label('days', A.days) + '）' : ''),
      '入社時期：' + label('start', A.start),
      '目安：' + payBig,
      '',
      '見学・相談をしたいです。'
    ].join('\n');
    var lineHref = 'https://line.me/R/oaMessage/' + LINE_ID + '/?' + encodeURIComponent(lineText);

    box.innerHTML =
      '<div class="sm-card sm-res">' +
        '<p class="sm-eye">チェック結果</p>' +
        '<h3 class="sm-role">' + esc(role) + '</h3>' +
        '<p class="sm-rnote">' + esc(roleNote) + '</p>' +
        '<div class="sm-pay"><p class="k">' + esc(payTitle) + '</p><p class="v">' + esc(payBig) + '</p>' +
          '<ul>' + payLines.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
        (notes.length ? '<ul class="sm-notes">' + notes.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        (showAllow ? '<div class="sm-allow"><b>あなたの資格手当（月額・上の月給とは別）</b><ul>' + allowList.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '') +
        other +
        roadHtml +
        '<p class="sm-start-msg">' + esc(startMsg) + '</p>' +
        '<div class="sm-cta">' +
          '<p class="sm-cta-t">この結果をもとに、まずは気軽に相談してみませんか？</p>' +
          '<a class="btn gr" href="' + lineHref + '" target="_blank" rel="noopener">LINEで結果を送る ' + arrow() + '</a>' +
          '<a class="sm-tel" href="tel:' + TEL.replace(/-/g, '') + '">電話で相談する ' + TEL + '</a>' +
          '<a class="sm-entry" href="entry.dc.html">応募フォームへ進む ' + arrow() + '</a>' +
        '</div>' +
        '<div class="sm-tools"><button type="button" class="sm-copy">結果をコピーする</button><button type="button" class="sm-retry">もう一度チェックする</button></div>' +
        '<p class="sm-fine">※金額は目安です。実際のお給料は、資格・経験・送迎の有無・勤務内容により、面談で決まります。LINEのボタンを押すと、結果の文章が入った状態でトーク画面が開きます（送るかどうかはご自身で決められます）。開かないときは「結果をコピーする」を押して、<a href="' + LINE_URL + '" target="_blank" rel="noopener">LINE公式アカウント</a>に貼り付けてください。</p>' +
      '</div>';

    box.querySelector('.sm-retry').onclick = function () { A = {}; ask(0, true); };
    box.querySelector('.sm-copy').onclick = function () {
      var b = this, done = function () { b.textContent = 'コピーしました！'; setTimeout(function () { b.textContent = '結果をコピーする'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lineText).then(done, function () { fallback(lineText); done(); });
      else { fallback(lineText); done(); }
    };
    box.setAttribute('data-result', JSON.stringify({ role: role, pay: payBig }));
    box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function fallback(t) {
    var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
  }

  function init() { box = document.getElementById('sim-box'); if (box && !box.childNodes.length) start(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else init();
})();
