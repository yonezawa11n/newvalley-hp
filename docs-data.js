/* ============================================================
   パンフレット・資料 データファイル（コードで管理する分）
   ふだんの追加は管理画面（/admin-docs.html）から行います。
   ここに書いたものと、管理画面で追加したものが合わせて表示されます。

   フィールド:
     id          : 一意のID
     date        : 'YYYY-MM-DD'
     category    : 会社案内／求人・採用／相談支援／放課後等デイサービス／訪問介護／研修／お知らせ・チラシ
     title       : 資料名
     description : 一覧に出す説明（60〜100字程度）
     pdf         : PDFのパス
     thumb       : 表紙画像のパス
     pages       : ページ数（省略可）
     size        : 判型（例：'A4 三つ折り'、省略可）
============================================================ */

var DOCS_DATA = [
  {
    id: 'kaisha-annai-trifold-2026-12',
    date: '2026-12-05',
    category: '会社案内',
    title: 'NewValley 会社案内（福祉事業所さま向け）',
    description: '放課後等デイサービス・訪問介護・相談支援・研修機関リフルカレッジの紹介と、採用・研修・HP制作など、同じ福祉の仲間として一緒にできることをまとめました。',
    pdf: 'uploads/shiryo/newvalley-kaisha-annai-trifold.pdf',
    thumb: 'uploads/shiryo/newvalley-kaisha-annai-trifold.jpg',
    pages: 2,
    size: 'A4 三つ折り'
  }
];
