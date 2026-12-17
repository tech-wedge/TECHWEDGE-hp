// 税理士向けの頁（/tax）の欄と表。文の正本は確定コピー（税理士向けの頁 案 v4・2026-12-14）。ここで文を作らない。

/** 受け口 v5（お名前が任意・税理士向けの自動の返信）を本番に入れて、届く事を確かめたら true にする。false の間は、送るボタンが送信のボタンにならない（JavaScript が動かなくても送られない） */
export const taxFormReady = false;

export const sampleRows = [
  { date: "10/15", shop: "ガソリンスタンド なにわ", amount: "5,650", check: false, img: "/tax/receipt_007.png" },
  { date: "10/15", shop: "ガソリンスタンド なにわ", amount: "5,650", check: true, img: "/tax/receipt_008.png" },
  { date: "日付不明", shop: "雑貨のひだまり", amount: "1,650", check: false, img: "/tax/receipt_011.png" },
  { date: "10/25", shop: "印刷のあおぞら", amount: "3,300", check: true, img: "/tax/receipt_012.png" },
];

export const jobs = [
  {
    name: "領収書の整理",
    status: "提供しています",
    help: "読み取り・一覧・迷う物への印・月ごとの写しの仕分け",
    decide: "職員の方（元の領収書との照らし）・税理士の先生（科目と税区分）",
  },
  {
    name: "会計ソフトへの登録支援",
    status: "マネーフォワードで提供しています（仕訳の登録と領収書の添付まで）",
    help: "事務所が確かめて承認した内容を、事務所の方が Claude に頼み、Claude が登録します。登録の前に、Claude が事務所の方に確かめます",
    decide: "事務所（内容の承認と登録の指示）・税理士の先生（判断）",
  },
  {
    name: "請求書と入出金の照合",
    status: "ご相談に乗れます",
    help: "照らす条件の整理から一緒に考えます",
    decide: "事務所",
  },
  {
    name: "月次の数字の整理と説明の下書き",
    status: "ご相談に乗れます",
    help: "月ごとの数字を並べ、前の月と比べる所までを一緒に考えます",
    decide: "事務所（増減の訳）・税理士の先生（税の判断）",
  },
];

/** 欄の選択肢は、上の「相談できる仕事」と必ず同じにする */
export const taxIssues = [...jobs.map((job) => job.name), "まだ決まっていない"];
