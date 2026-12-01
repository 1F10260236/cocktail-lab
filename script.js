/* ===== お酒のデータ =====
   [名前, 種類, 度数, 色, 甘さ, 酸味, 苦味, 説明]
   甘さ・酸味・苦味は 0〜5 の目安 */
const I = [
  ["ジン", "ベース酒", 40, "#cfe3e6", 0, 0, 1, "ジュニパーベリーなどのハーブ香が特徴。すっきりして、カクテルのベースに万能です。"],
  ["ウォッカ", "ベース酒", 40, "#dbe7ea", 0, 0, 0, "無色でクセが少なく、どんな材料とも合わせやすい。"],
  ["ホワイトラム", "ベース酒", 40, "#e4e9dc", 1, 0, 0, "サトウキビ由来の軽やかな甘み。南国系やミント系に。"],
  ["ウイスキー", "ベース酒", 40, "#c98a2b", 1, 0, 1, "樽由来のバニラやスモーキーな香り。ソーダ割りが定番です。"],
  ["テキーラ", "ベース酒", 40, "#e6e0b5", 0, 0, 1, "アガベから造る。ライムや塩とよく合います。"],
  ["ブランデー", "ベース酒", 40, "#a8541c", 1, 0, 0, "ぶどうの蒸溜酒。芳醇で、食後のカクテルにも。"],
  ["日本酒", "ベース酒", 15, "#efe8cf", 1, 0, 0, "米の旨みとほのかな甘み。和のカクテルに挑戦するなら。"],
  ["ドライベルモット", "リキュール", 18, "#e8e2a8", 1, 0, 1, "ハーブで香りづけしたワイン。マティーニに欠かせません。"],
  ["スイートベルモット", "リキュール", 16, "#6b2a1c", 3, 0, 2, "甘みのある赤いベルモット。ネグローニの要です。"],
  ["カンパリ", "リキュール", 25, "#c4202c", 3, 0, 5, "ほろ苦いイタリアのリキュール。鮮やかな赤色が特徴。"],
  ["コアントロー", "リキュール", 40, "#f3d9a0", 3, 0, 0, "オレンジピール風味の透明なリキュール。"],
  ["カルーア", "リキュール", 20, "#3a2218", 4, 0, 1, "コーヒー風味の甘いリキュール。牛乳と合わせて。"],
  ["ライムジュース", "割り材", 0, "#d6eaa6", 0, 5, 0, "酸味の主役。少量で味が引き締まります。"],
  ["レモンジュース", "割り材", 0, "#f5e98a", 0, 5, 0, "さわやかな酸味。シロップと合わせて甘酸っぱく。"],
  ["オレンジジュース", "割り材", 0, "#f5a623", 3, 2, 0, "飲みやすい甘酸っぱさ。"],
  ["トニックウォーター", "割り材", 0, "#e6f1f3", 2, 0, 2, "キニーネ由来のほのかな苦みと甘み。"],
  ["ソーダ", "割り材", 0, "#eef6f8", 0, 0, 0, "無糖の炭酸水。味を変えずに軽くします。"],
  ["ジンジャーエール", "割り材", 0, "#e3c46a", 3, 0, 0, "甘みとスパイシーさ。ウォッカやウイスキーと好相性。"],
  ["シュガーシロップ", "割り材", 0, "#f4efe0", 5, 0, 0, "甘さを足すための砂糖水。"],
  ["牛乳", "割り材", 0, "#fbf7ee", 1, 0, 0, "まろやかさを加えます。"]
];

/* 材料名から、上の配列の番号を調べる */
const idx = (n) => I.findIndex((x) => x[0] === n);

/* ===== 定番レシピ =====
   [名前, 説明, [[材料名, ml], ...]] */
const PRE = [
  ["ジントニック", "定番のさわやかロング", [["ジン", 45], ["トニックウォーター", 120]]],
  ["ハイボール", "ウイスキーのソーダ割り", [["ウイスキー", 45], ["ソーダ", 135]]],
  ["モスコミュール", "ジンジャーの辛みとライム", [["ウォッカ", 45], ["ライムジュース", 15], ["ジンジャーエール", 120]]],
  ["マティーニ", "辛口で強い、カクテルの王様", [["ジン", 60], ["ドライベルモット", 10]]],
  ["ネグローニ", "ほろ苦くて大人の味", [["ジン", 30], ["カンパリ", 30], ["スイートベルモット", 30]]],
  ["ダイキリ", "ラムの甘みとライムの酸味", [["ホワイトラム", 45], ["ライムジュース", 20], ["シュガーシロップ", 10]]],
  ["マルガリータ", "テキーラの塩気と酸味", [["テキーラ", 30], ["コアントロー", 15], ["ライムジュース", 15]]],
  ["スクリュードライバー", "オレンジジュースで飲みやすく", [["ウォッカ", 45], ["オレンジジュース", 90]]],
  ["カルーアミルク", "コーヒー牛乳のような甘さ", [["カルーア", 45], ["牛乳", 90]]],
  ["ジンリッキー", "ライムとソーダで軽快に", [["ジン", 45], ["ライムジュース", 15], ["ソーダ", 90]]]
].map((p) => ({
  name: p[0],
  desc: p[1],
  rows: p[2].map((r) => ({ i: idx(r[0]), ml: r[1] }))
}));

const AX = ["甘さ", "酸味", "苦味", "強さ"];

/* ===== 画面の状態 ===== */
let tab = "lib";          // 表示中のタブ
let kind = "すべて";      // 図鑑の絞り込み
let M = [];               // 今作っているカクテルの材料
let name = "";            // カクテルの名前
let T = [2, 2, 1, 2];     // 好みスライダーの値
let msg = "";             // お知らせメッセージ

const $ = (s) => document.querySelector(s);
const view = $("#view");

/* ===== 計算 =====
   度数・純アルコール量・味のバランスを求める */
function calc(rows) {
  let total = 0;
  let alcohol = 0;
  let sweet = 0;
  let sour = 0;
  let bitter = 0;

  rows.forEach((r) => {
    const x = I[r.i];
    total += r.ml;
    alcohol += r.ml * x[2] / 100;
    sweet += r.ml * x[4];
    sour += r.ml * x[5];
    bitter += r.ml * x[6];
  });

  if (!total) {
    return { t: 0, abv: 0, g: 0, tp: [0, 0, 0, 0] };
  }

  const abv = alcohol / (total * 1.2) * 100; // 氷で約20%薄まる想定
  const taste = [sweet, sour, bitter].map((v) => Math.min(5, v / total * 1.5));

  return {
    t: total,
    abv: abv,
    g: alcohol * 0.8,                         // 純アルコール量(g)
    tp: taste.concat(Math.min(5, abv / 6))    // 甘・酸・苦・強さ
  };
}

/* 味メーター1本分のHTML */
const meter = (label, v) =>
  `<span class="m">${label}<i><b style="width:${v / 5 * 100}%"></b></i></span>`;

/* ===== 保存と読み込み(ブラウザ内) ===== */
const load = () => {
  try {
    return JSON.parse(localStorage.getItem("my-cocktails")) || [];
  } catch (e) {
    return [];
  }
};

const save = (list) => {
  try {
    localStorage.setItem("my-cocktails", JSON.stringify(list));
    return true;
  } catch (e) {
    return false;
  }
};

/* ===== タブ ===== */
function tabs() {
  const items = [
    ["lib", "お酒図鑑"],
    ["make", "つくる"],
    ["rec", "レシピ"]
  ];

  $("#tabs").innerHTML = items
    .map((t) => `<button class="tab" role="tab" aria-selected="${tab === t[0]}" data-t="${t[0]}">${t[1]}</button>`)
    .join("");

  document.querySelectorAll(".tab").forEach((b) => {
    b.onclick = () => {
      tab = b.dataset.t;
      msg = "";
      render();
    };
  });
}

function render() {
  tabs();
  if (tab === "lib") lib();
  else if (tab === "make") make();
  else rec();
}

/* 材料を追加(すでにあれば15ml増やす) */
function add(i) {
  const existing = M.find((r) => r.i === i);
  if (existing) {
    existing.ml += 15;
  } else {
    M.push({ i: i, ml: I[i][1] === "割り材" ? 60 : 30 });
  }
}

/* ===== お酒図鑑 ===== */
function lib() {
  const kinds = ["すべて", "ベース酒", "リキュール", "割り材"];

  const chips = kinds
    .map((k) => `<button class="chip" aria-pressed="${k === kind}" data-k="${k}">${k}</button>`)
    .join("");

  const cards = I
    .map((x, i) => ({ x, i }))
    .filter((o) => kind === "すべて" || o.x[1] === kind)
    .map(({ x, i }) => `
      <div class="box item">
        <div>
          <h3><span class="sw" style="background:${x[3]}"></span>${x[0]}</h3>
          <div class="sub">${x[1]}・${x[2] ? "度数 " + x[2] + "%" : "ノンアルコール"}</div>
          <p>${x[7]}</p>
          <div class="meters">
            ${meter("甘", x[4])}
            ${meter("酸", x[5])}
            ${meter("苦", x[6])}
          </div>
        </div>
        <button class="btn" data-a="${i}">入れてみる</button>
      </div>`)
    .join("");

  view.innerHTML = `<div class="row">${chips}</div>${cards}`;

  document.querySelectorAll(".chip").forEach((b) => {
    b.onclick = () => {
      kind = b.dataset.k;
      lib();
    };
  });

  document.querySelectorAll("[data-a]").forEach((b) => {
    b.onclick = () => {
      add(+b.dataset.a);
      tab = "make";
      msg = "材料に追加しました。";
      render();
    };
  });
}

/* ===== 好みに近い定番レシピを探す ===== */
function reco() {
  const scored = PRE
    .map((p) => {
      const c = calc(p.rows);
      const dist = Math.sqrt(c.tp.reduce((sum, v, k) => sum + (v - T[k]) ** 2, 0));
      return { p: p, m: Math.max(0, Math.round(100 - dist * 20)) };
    })
    .sort((a, b) => b.m - a.m)
    .slice(0, 3);

  $("#reco").innerHTML = scored
    .map((o) => `
      <button data-p="${PRE.indexOf(o.p)}">
        <b>${o.p.name}</b>
        <span class="sub">一致度 ${o.m}%・${o.p.desc}</span>
      </button>`)
    .join("");

  document.querySelectorAll("[data-p]").forEach((b) => {
    b.onclick = () => {
      const preset = PRE[+b.dataset.p];
      M = preset.rows.map((r) => ({ ...r }));
      name = preset.name;
      msg = "レシピを読み込みました。量を変えて自分好みに。";
      make();
    };
  });
}

/* ===== つくる ===== */
function make() {
  const c = calc(M);
  const ref = Math.max(c.t, 150); // グラスの高さの基準(ml)

  /* スライダー */
  const sliders = AX
    .map((a, k) => `
      <label class="sl">${a}
        <input type="range" min="0" max="5" step="0.5" value="${T[k]}" data-s="${k}" aria-label="${a}">
        <span id="sv${k}">${T[k]}</span>
      </label>`)
    .join("");

  /* グラスの中身 */
  const layers = M
    .map((r) => `<div title="${I[r.i][0]}" style="height:${r.ml / ref * 100}%;background:${I[r.i][3]}"></div>`)
    .join("");

  /* 材料の行 */
  const rows = M
    .map((r, k) => `
      <div class="r">
        <span class="sw" style="background:${I[r.i][3]}"></span>
        <span class="n">${I[r.i][0]}</span>
        <button class="st" data-m="${k}" aria-label="減らす">−</button>
        <span class="ml">${r.ml}ml</span>
        <button class="st" data-p="${k}" aria-label="増やす">＋</button>
        <button class="x" data-d="${k}" aria-label="削除">×</button>
      </div>`)
    .join("");

  /* 材料が入っているときの表示 */
  const built = `
    <div class="build">
      <div class="glass" aria-label="グラスの中身">${layers}</div>
      <div class="rows">${rows}</div>
    </div>
    <div class="stats">
      <div>
        <div class="big">${c.abv.toFixed(1)}%</div>
        <div class="sub">度数の目安（氷で約20%薄まる想定）</div>
      </div>
      <div>
        <div class="big">${c.g.toFixed(0)}g</div>
        <div class="sub">純アルコール量・合計 ${c.t}ml</div>
      </div>
    </div>
    <div class="meters" style="margin-top:12px;gap:16px;font-size:14px">
      ${AX.map((a, k) => meter(a, c.tp[k])).join("")}
    </div>
    <p class="note">厚生労働省が示す節度ある飲酒量は、1日あたり純アルコール約20gです。</p>`;

  const empty = `<p class="empty">まだ材料がありません。下から追加するか、「好みから探す」を使ってみましょう。</p>`;

  /* 材料の選択肢 */
  const options = ["ベース酒", "リキュール", "割り材"]
    .map((k) => `
      <optgroup label="${k}">
        ${I.map((x, i) => (x[1] === k ? `<option value="${i}">${x[0]}</option>` : "")).join("")}
      </optgroup>`)
    .join("");

  /* 名前と保存 */
  const saveRow = M.length
    ? `<div class="row">
        <input type="text" id="nm" placeholder="カクテルの名前" value="${name}" maxlength="20" aria-label="名前">
        <button class="btn" id="sv">レシピに保存</button>
        <button class="btn ghost" id="clr">空にする</button>
      </div>`
    : "";

  view.innerHTML = `
    <div class="box">
      <h2>好みから探す</h2>
      ${sliders}
      <div class="reco" id="reco"></div>
    </div>

    <div class="box">
      <h2>あなたのカクテル</h2>
      ${M.length ? built : empty}

      <div class="row" style="margin-top:14px">
        <select id="sel" aria-label="材料">${options}</select>
        <button class="btn ghost" id="addb">材料を追加</button>
      </div>

      ${saveRow}
      <p class="msg" role="status">${msg}</p>
    </div>`;

  reco();

  /* スライダーを動かしたとき */
  document.querySelectorAll("[data-s]").forEach((s) => {
    s.oninput = () => {
      T[+s.dataset.s] = +s.value;
      $("#sv" + s.dataset.s).textContent = s.value;
      reco();
    };
  });

  /* 量を減らす */
  document.querySelectorAll("[data-m]").forEach((b) => {
    b.onclick = () => {
      const r = M[+b.dataset.m];
      r.ml = Math.max(5, r.ml - 5);
      msg = "";
      make();
    };
  });

  /* 量を増やす */
  document.querySelectorAll(".st[data-p]").forEach((b) => {
    b.onclick = () => {
      M[+b.dataset.p].ml += 5;
      msg = "";
      make();
    };
  });

  /* 材料を削除 */
  document.querySelectorAll("[data-d]").forEach((b) => {
    b.onclick = () => {
      M.splice(+b.dataset.d, 1);
      msg = "";
      make();
    };
  });

  /* 材料を追加 */
  $("#addb").onclick = () => {
    add(+$("#sel").value);
    msg = "";
    make();
  };

  /* 名前・保存・空にする */
  const nm = $("#nm");
  if (nm) {
    nm.oninput = () => {
      name = nm.value;
    };

    $("#sv").onclick = () => {
      const n = name.trim() || "名前のないカクテル";
      const list = load();
      list.push({ name: n, rows: M.map((r) => [I[r.i][0], r.ml]) });
      msg = save(list)
        ? "「" + n + "」を保存しました。レシピタブで見られます。"
        : "この環境では保存できませんでした。";
      make();
    };

    $("#clr").onclick = () => {
      M = [];
      name = "";
      msg = "";
      make();
    };
  }
}

/* ===== レシピ(マイレシピ・定番) ===== */
function rec() {
  const mine = load();

  /* レシピ1件分のカード。type は "u"(自分の) か "p"(定番) */
  const card = (n, d, rows, type, k) => {
    const c = calc(rows);
    const detail = rows.map((r) => I[r.i][0] + " " + r.ml + "ml").join("、");

    return `
      <div class="box item">
        <div>
          <h3>${n}</h3>
          <div class="sub">${d || ""}${d ? "・" : ""}度数 ${c.abv.toFixed(1)}%・${detail}</div>
          <div class="meters" style="margin-top:6px">
            ${AX.map((a, j) => meter(a, c.tp[j])).join("")}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <button class="btn" data-l="${type}${k}">この味を試す</button>
          ${type === "u" ? `<button class="btn ghost" data-x="${k}">削除</button>` : ""}
        </div>
      </div>`;
  };

  const mineHtml = mine.length
    ? mine
        .map((m, k) => card(m.name, "", m.rows.map((r) => ({ i: idx(r[0]), ml: r[1] })), "u", k))
        .join("")
    : `<p class="empty">保存したカクテルはまだありません。「つくる」で作って保存しましょう。</p>`;

  view.innerHTML = `
    <h2>マイレシピ</h2>
    ${mineHtml}
    <h2 style="margin-top:20px">定番レシピ</h2>
    ${PRE.map((p, k) => card(p.name, p.desc, p.rows, "p", k)).join("")}`;

  /* 「この味を試す」 */
  document.querySelectorAll("[data-l]").forEach((b) => {
    b.onclick = () => {
      const type = b.dataset.l[0];
      const k = +b.dataset.l.slice(1);

      if (type === "p") {
        M = PRE[k].rows.map((r) => ({ ...r }));
        name = PRE[k].name;
      } else {
        const m = mine[k];
        M = m.rows.map((r) => ({ i: idx(r[0]), ml: r[1] }));
        name = m.name;
      }

      tab = "make";
      msg = "読み込みました。量を変えて自分好みに。";
      render();
    };
  });

  /* マイレシピの削除 */
  document.querySelectorAll("[data-x]").forEach((b) => {
    b.onclick = () => {
      mine.splice(+b.dataset.x, 1);
      save(mine);
      rec();
    };
  });
}

/* ===== 起動 ===== */
render();