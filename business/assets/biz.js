/* 地域連携事業部サイト共通：ヘッダー・全画面メニュー・相談帯・フッター・表示アニメーション */
(function () {
  var TEL = '080-7893-4021';
  var PAGES = [
    ['/business/', 'トップ', 'Top'],
    ['/business/yone/', '訪問介護アプリ Y ONE', 'App'],
    ['/business/web/', 'ホームページ・採用ページ制作', 'Web'],
    ['/business/mobile/', 'スマホの見直し・修理', 'Mobile'],
    ['/business/training/', '職員研修', 'Training'],
    ['/business/staff/', 'スタッフ紹介', 'Staff'],
    ['/business/contact/', 'ご相談・お問い合わせ', 'Contact']
  ];

  var hd = document.createElement('header');
  hd.className = 'hd';
  hd.innerHTML =
    '<div class="in">' +
    '<a class="logo" href="/business/"><img src="/assets/newvalley-logo.png" alt="NewValley" width="34" height="34"><span><b>NewValley 地域連携事業部</b>福祉・介護の事業所さまへ</span></a>' +
    '<div class="r"><a class="cta" href="/business/contact/">相談する</a>' +
    '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="biz-nav">MENU<i></i></button></div></div>';
  document.body.prepend(hd);

  var nav = document.createElement('div');
  nav.className = 'nav';
  nav.id = 'biz-nav';
  nav.setAttribute('role', 'dialog');
  nav.setAttribute('aria-label', 'メニュー');
  nav.innerHTML =
    '<div class="top"><a class="logo" href="/business/"><img src="/assets/newvalley-logo.png" alt="NewValley" width="34" height="34"><span style="color:#fff"><b>NewValley 地域連携事業部</b></span></a>' +
    '<button class="close" type="button">CLOSE ×</button></div>' +
    '<div class="body"><ol>' +
    PAGES.map(function (p) { return '<li><a href="' + p[0] + '"><span class="tx">' + p[1] + '</span><small>' + p[2] + '</small></a></li>'; }).join('') +
    '</ol><div class="side"><p>お電話でのご相談（NewValley 地域連携事業部）</p>' +
    '<a class="tel" href="tel:' + TEL.replace(/-/g, '') + '">' + TEL + '</a>' +
    '<div class="sub">メール：nv.business@newvalleyhp.com</div>' +
    '<a class="cta" href="/business/contact/#form">フォームで相談する</a>' +
    '<div class="links"><a href="/">会社ホームページ</a><a href="/company.dc.html">会社概要</a><a href="/business/NewValley_service-guide.pdf">サービス案内PDF</a></div>' +
    '</div></div>';
  document.body.appendChild(nav);

  var btn = hd.querySelector('.menu-btn');
  function setOpen(o) {
    nav.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', o);
    document.body.style.overflow = o ? 'hidden' : '';
    if (o) nav.querySelector('.close').focus(); else btn.focus();
  }
  btn.addEventListener('click', function () { setOpen(true); });
  nav.querySelector('.close').addEventListener('click', function () { setOpen(false); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false); });

  function onScroll() { hd.classList.toggle('solid', window.scrollY > 80); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 相談帯（相談ページ以外）
  var here = location.pathname.replace(/index\.html$/, '');
  if (here !== '/business/contact/') {
    var band = document.createElement('section');
    band.className = 'band';
    band.innerHTML =
      '<div class="in"><div><span class="en">Contact</span><h2>全部でなくても、<br>気になるところだけ。</h2>' +
      '<p>ご相談は無料です。NewValley 地域連携事業部の担当者からご連絡します。</p></div>' +
      '<div class="act"><a class="tel" href="tel:' + TEL.replace(/-/g, '') + '">' + TEL + '</a>' +
      '<a class="dark" href="/business/contact/#form">フォームで相談する</a></div></div>';
    document.querySelector('main').appendChild(band);
  }

  var ft = document.createElement('footer');
  ft.className = 'ft';
  ft.innerHTML =
    '<div class="in"><div><b>株式会社NewValley 地域連携事業部</b>〒242-0024 神奈川県大和市福田5520 茜ビル2階<br>TEL ' + TEL + '</div>' +
    '<nav>' + PAGES.slice(1).map(function (p) { return '<a href="' + p[0] + '">' + p[1] + '</a>'; }).join('') +
    '<a href="/">会社ホームページ</a></nav>' +
    '<small>&copy; NewValley Inc.</small></div>';
  document.body.appendChild(ft);

  // スクロールで表示
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('on'); });
  }
})();
