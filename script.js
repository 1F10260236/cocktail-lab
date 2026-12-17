// 名前, 種類, 度数, 色, 甘, 酸, 苦, 説明
const I=[
["ジン","ベース酒",40,"#cfe3e6",0,0,1,"ジュニパーベリーなどのハーブ香が特徴。すっきりして、カクテルのベースに万能です。"],
["ウォッカ","ベース酒",40,"#dbe7ea",0,0,0,"無色でクセが少なく、どんな材料とも合わせやすい。"],
["ホワイトラム","ベース酒",40,"#e4e9dc",1,0,0,"サトウキビ由来の軽やかな甘み。南国系やミント系に。"],
["ウイスキー","ベース酒",40,"#c98a2b",1,0,1,"樽由来のバニラやスモーキーな香り。ソーダ割りが定番です。"],
["テキーラ","ベース酒",40,"#e6e0b5",0,0,1,"アガベから造る。ライムや塩とよく合います。"],
["ブランデー","ベース酒",40,"#a8541c",1,0,0,"ぶどうの蒸溜酒。芳醇で、食後のカクテルにも。"],
["日本酒","ベース酒",15,"#efe8cf",1,0,0,"米の旨みとほのかな甘み。和のカクテルに挑戦するなら。"],
["ドライベルモット","リキュール",18,"#e8e2a8",1,0,1,"ハーブで香りづけしたワイン。マティーニに欠かせません。"],
["スイートベルモット","リキュール",16,"#6b2a1c",3,0,2,"甘みのある赤いベルモット。ネグローニの要です。"],
["カンパリ","リキュール",25,"#c4202c",3,0,5,"ほろ苦いイタリアのリキュール。鮮やかな赤色が特徴。"],
["コアントロー","リキュール",40,"#f3d9a0",3,0,0,"オレンジピール風味の透明なリキュール。"],
["カルーア","リキュール",20,"#3a2218",4,0,1,"コーヒー風味の甘いリキュール。牛乳と合わせて。"],
["ライムジュース","割り材",0,"#d6eaa6",0,5,0,"酸味の主役。少量で味が引き締まります。"],
["レモンジュース","割り材",0,"#f5e98a",0,5,0,"さわやかな酸味。シロップと合わせて甘酸っぱく。"],
["オレンジジュース","割り材",0,"#f5a623",3,2,0,"飲みやすい甘酸っぱさ。"],
["トニックウォーター","割り材",0,"#e6f1f3",2,0,2,"キニーネ由来のほのかな苦みと甘み。"],
["ソーダ","割り材",0,"#eef6f8",0,0,0,"無糖の炭酸水。味を変えずに軽くします。"],
["ジンジャーエール","割り材",0,"#e3c46a",3,0,0,"甘みとスパイシーさ。ウォッカやウイスキーと好相性。"],
["シュガーシロップ","割り材",0,"#f4efe0",5,0,0,"甘さを足すための砂糖水。"],
["牛乳","割り材",0,"#fbf7ee",1,0,0,"まろやかさを加えます。"]
];
const idx=n=>I.findIndex(x=>x[0]===n);
let L=loadL();L.forEach(l=>I.push([l.name,l.kind,+l.abv||0,l.color,+l.s,+l.so,+l.b,l.desc,l.id,l.photo]));
// 写真のファイル名（images フォルダに「名前.jpg」で置く）
const IMG={"ジン":"gin","ウォッカ":"vodka","ホワイトラム":"rum","ウイスキー":"whisky","テキーラ":"tequila","ブランデー":"brandy","日本酒":"sake","ドライベルモット":"dry-vermouth","スイートベルモット":"sweet-vermouth","カンパリ":"campari","コアントロー":"cointreau","カルーア":"kahlua","ライムジュース":"lime","レモンジュース":"lemon","オレンジジュース":"orange","トニックウォーター":"tonic","ソーダ":"soda","ジンジャーエール":"ginger-ale","シュガーシロップ":"syrup","牛乳":"milk"};
// 写真がないときに出すイラスト（ボトル／グラス）
const fb=i=>{const x=I[i],c=x[3],s="#675d78",body=x[1]==="割り材"
  ?`<path d="M18 24h44l-6 76H24z" fill="${c}" stroke="${s}" stroke-width="3"/>`
  :`<path d="M34 8h12v18c0 6 14 10 14 26v48a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V52c0-16 14-20 14-26z" fill="${c}" stroke="${s}" stroke-width="3"/><rect x="26" y="62" width="28" height="24" rx="3" fill="#fff" opacity=".75"/>`;
  return "data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 110"><rect width="80" height="110" fill="#ebe7f2"/>${body}</svg>`)};
const photoSrc=i=>{const x=I[i],m=B.find(b=>b.cat===x[0]&&b.photo);return m?m.photo:x[9]?x[9]:IMG[x[0]]?"images/"+IMG[x[0]]+".jpg":fb(i)};
const pic=(i,cls)=>`<img class="${cls}" style="${cls==="thumb"?"width:72px;height:96px":"width:24px;height:33px"};object-fit:cover" src="${photoSrc(i)}" alt="${I[i][0]}" loading="lazy" onerror="this.onerror=null;this.src=fb(${i})">`;
const PRE=[
["ジントニック","定番のさわやかロング",[["ジン",45],["トニックウォーター",120]]],
["ハイボール","ウイスキーのソーダ割り",[["ウイスキー",45],["ソーダ",135]]],
["モスコミュール","ジンジャーの辛みとライム",[["ウォッカ",45],["ライムジュース",15],["ジンジャーエール",120]]],
["マティーニ","辛口で強い、カクテルの王様",[["ジン",60],["ドライベルモット",10]]],
["ネグローニ","ほろ苦くて大人の味",[["ジン",30],["カンパリ",30],["スイートベルモット",30]]],
["ダイキリ","ラムの甘みとライムの酸味",[["ホワイトラム",45],["ライムジュース",20],["シュガーシロップ",10]]],
["マルガリータ","テキーラの塩気と酸味",[["テキーラ",30],["コアントロー",15],["ライムジュース",15]]],
["スクリュードライバー","オレンジジュースで飲みやすく",[["ウォッカ",45],["オレンジジュース",90]]],
["カルーアミルク","コーヒー牛乳のような甘さ",[["カルーア",45],["牛乳",90]]],
["ジンリッキー","ライムとソーダで軽快に",[["ジン",45],["ライムジュース",15],["ソーダ",90]]]
].map(p=>({name:p[0],desc:p[1],rows:p[2].map(r=>({i:idx(r[0]),ml:r[1]})).filter(r=>r.i>=0)}));
const AX=["甘さ","酸味","苦味","強さ"];
let tab="lib",kind="すべて",M=[],name="",T=[2,2,1,2],msg="",B=loadB(),F=blank(),delId=null,G=gblank(),showG=false,delLid=null;
const $=s=>document.querySelector(s),view=$("#view");
function calc(m){let t=0,al=0,s=0,so=0,b=0;m.forEach(r=>{const x=I[r.i];t+=r.ml;al+=r.ml*x[2]/100;s+=r.ml*x[4];so+=r.ml*x[5];b+=r.ml*x[6]});
 if(!t)return{t:0,abv:0,g:0,tp:[0,0,0,0]};
 const abv=al/(t*1.2)*100;
 return{t,abv,g:al*0.8,tp:[s,so,b].map(v=>Math.min(5,v/t*1.5)).concat(Math.min(5,abv/6))}}
const meter=(l,v)=>`<span class="m">${l}<i><b style="width:${v/5*100}%"></b></i></span>`;
const load=()=>{try{return JSON.parse(localStorage.getItem("my-cocktails"))||[]}catch(e){return[]}};
const save=a=>{try{localStorage.setItem("my-cocktails",JSON.stringify(a));return true}catch(e){return false}};
// 下のタブのアイコン
const ICO={
  lib:`<svg viewBox="0 0 24 24"><path d="M9 2h6v4l2 3v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-3z"/><path d="M7 13h10"/></svg>`,
  bot:`<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/></svg>`,
  make:`<svg viewBox="0 0 24 24"><path d="M4 5h16l-8 9z"/><path d="M12 14v6M8 21h8"/></svg>`,
  rec:`<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`,
  quiz:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8"/><path d="M12 17h.01"/></svg>`
};
function tabs(){
  $("#tabs").innerHTML=[["lib","お酒図鑑"],["bot","マイボトル"],["make","つくる"],["rec","レシピ"],["quiz","クイズ"]].map(t=>`<button class="tab" role="tab" aria-selected="${tab===t[0]||(t[0]==="lib"&&tab==="gin")}" data-t="${t[0]}">${ICO[t[0]]}<span>${t[1]}</span></button>`).join("");
  document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{tab=b.dataset.t;msg="";render();window.scrollTo(0,0)});
}
function render(){if(tab!=="make")GM.on=false;tabs();tab==="lib"?lib():tab==="bot"?bot():tab==="gin"?gin():tab==="quiz"?quizPage():tab==="make"?make():rec()}
function add(i){const ex=M.find(r=>r.i===i);if(ex)ex.ml+=15;else M.push({i,ml:I[i][1]==="割り材"?60:30})}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function blank(){return{id:null,cat:"ジン",name:"",abv:"",desc:"",photo:""}}
function loadB(){try{return JSON.parse(localStorage.getItem("my-bottles"))||[]}catch(e){return[]}}
function saveB(){try{localStorage.setItem("my-bottles",JSON.stringify(B));return true}catch(e){return false}}
function sync(){const g=q=>document.querySelector(q);if(!g("#bn"))return;F.cat=g("#bc").value;F.name=g("#bn").value;F.abv=g("#ba").value;F.desc=g("#bd").value}
// 写真を縮小して文字データにする（保存容量を節約）
function shrink(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.72))};im.src=r.result};r.readAsDataURL(file)}
function bot(){
  const opts=["ベース酒","リキュール","割り材"].map(k=>`<optgroup label="${k}">${I.map((x,i)=>x[1]===k?`<option value="${x[0]}" ${x[0]===F.cat?"selected":""}>${x[0]}</option>`:"").join("")}</optgroup>`).join("");
  const form=`<div class="box"><h2>${F.id?"ボトルを編集":"ボトルを追加"}</h2>
  <div class="build"><div><img class="thumb" style="width:110px;height:146px" src="${F.photo||fb(idx(F.cat))}" alt="写真"><br>
  <label class="btn ghost" style="display:inline-block;margin-top:8px;cursor:pointer">写真を選ぶ<input type="file" id="bp" accept="image/*" hidden></label></div>
  <div class="rows" style="min-width:200px;display:flex;flex-direction:column;gap:8px">
  <select id="bc" aria-label="種類">${opts}</select>
  <input type="text" id="bn" placeholder="銘柄・名前（例: ○○ドライジン）" maxlength="40" value="${esc(F.name)}">
  <input type="number" id="ba" placeholder="度数 %（空欄なら種類の標準）" min="0" max="96" step="0.5" value="${esc(F.abv)}">
  <textarea id="bd" rows="4" placeholder="説明・メモ（香り、味、好きな飲み方など）" maxlength="500">${esc(F.desc)}</textarea></div></div>
  <div class="row" style="margin-top:12px"><button class="btn" id="bs">保存</button>${F.id?`<button class="btn ghost" id="bx">キャンセル</button>`:""}</div>
  <p class="msg" role="status">${msg}</p><p class="note">写真とメモは、このブラウザの中にだけ保存されます。いつも同じURLで開いてください。</p></div>`;
  const list=I.filter(x=>B.some(b=>b.cat===x[0])).map(x=>`<h2 style="margin-top:18px">${x[0]}</h2>`+B.filter(b=>b.cat===x[0]).map(b=>`<div class="box item"><img class="thumb" style="width:72px;height:96px;object-fit:cover" src="${b.photo||fb(idx(b.cat))}" alt=""><div><h3>${esc(b.name)}</h3><div class="sub">度数 ${b.abv===""||b.abv==null?x[2]:esc(b.abv)}%</div><p style="white-space:pre-wrap">${esc(b.desc)||"説明はまだありません。"}</p></div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn ghost" data-be="${b.id}">編集</button><button class="btn ghost" data-bd="${b.id}">${delId===b.id?"もう一度押して削除":"削除"}</button></div></div>`).join("")).join("");
  view.innerHTML=form+(B.length?list:`<p class="empty">まだボトルがありません。上のフォームから、お気に入りのお酒を登録しましょう。</p>`);
  $("#bc").onchange=()=>{sync();bot()};
  $("#bp").onchange=e=>{const f=e.target.files[0];if(!f)return;sync();shrink(f,d=>{F.photo=d;msg="";bot()})};
  $("#bs").onclick=()=>{sync();
    if(!F.name.trim()){msg="名前を入力してください。";bot();return}
    const item={id:F.id||Date.now(),cat:F.cat,name:F.name.trim(),abv:F.abv,desc:F.desc,photo:F.photo};
    const k=B.findIndex(b=>b.id===item.id);if(k>=0)B[k]=item;else B.unshift(item);
    msg=saveB()?"「"+item.name+"」を保存しました。":"保存できませんでした。写真が多すぎるかもしれません。";
    F={...blank(),cat:F.cat};bot()};
  const bx=$("#bx");if(bx)bx.onclick=()=>{F=blank();msg="";bot()};
  document.querySelectorAll("[data-be]").forEach(b=>b.onclick=()=>{F={...B.find(x=>x.id===+b.dataset.be)};msg="";bot();window.scrollTo(0,0)});
  document.querySelectorAll("[data-bd]").forEach(b=>b.onclick=()=>{const id=+b.dataset.bd;if(delId===id){B=B.filter(x=>x.id!==id);saveB();delId=null}else delId=id;bot()});
}
function loadL(){try{return JSON.parse(localStorage.getItem("my-liquors"))||[]}catch(e){return[]}}
function saveL(){try{localStorage.setItem("my-liquors",JSON.stringify(L));return true}catch(e){return false}}
function gblank(){return{id:null,name:"",kind:"ベース酒",abv:"",color:"#cfe3e6",s:0,so:0,b:0,desc:"",photo:""}}
function syncG(){const g=q=>document.querySelector(q);if(!g("#gn"))return;G.name=g("#gn").value;G.kind=g("#gk").value;G.abv=g("#ga").value;G.color=g("#gc").value;G.s=+g("#gs").value;G.so=+g("#gso").value;G.b=+g("#gb").value;G.desc=g("#gd").value}
function gForm(){
  const btn=`<div class="row"><button class="btn" id="lnew">${showG?"登録フォームを閉じる":"＋ お酒を登録"}</button></div>`+(!showG&&msg?`<p class="msg" role="status">${msg}</p>`:"");
  if(!showG)return btn;
  const kinds=["ベース酒","リキュール","割り材"].map(k=>`<option ${k===G.kind?"selected":""}>${k}</option>`).join("");
  const sl=[["gs","甘さ",G.s],["gso","酸味",G.so],["gb","苦味",G.b]].map(a=>`<label class="sl">${a[1]}<input type="range" min="0" max="5" step="0.5" value="${a[2]}" id="${a[0]}"><span id="${a[0]}v">${a[2]}</span></label>`).join("");
  return btn+`<div class="box"><h2>${G.id?"お酒を編集":"お酒を登録"}</h2>
  <div class="build"><div>${G.photo?`<img class="thumb" style="width:110px;height:146px" src="${G.photo}" alt="写真">`:`<div class="thumb" style="width:110px;height:146px;background:${G.color}"></div>`}<br>
  <label class="btn ghost" style="display:inline-block;margin-top:8px;cursor:pointer">写真を選ぶ<input type="file" id="gp" accept="image/*" hidden></label></div>
  <div class="rows" style="min-width:200px;display:flex;flex-direction:column;gap:8px">
  <input type="text" id="gn" placeholder="お酒の名前（例: 梅酒、赤ワイン、焼酎）" maxlength="30" value="${esc(G.name)}" ${G.id?"disabled":""}>
  <select id="gk" aria-label="種類">${kinds}</select>
  <input type="number" id="ga" placeholder="度数 %" min="0" max="96" step="0.5" value="${esc(G.abv)}">
  <label class="sub">色 <input type="color" id="gc" value="${G.color}" style="width:48px;height:30px;padding:0;vertical-align:middle"></label>
  ${sl}
  <textarea id="gd" rows="4" placeholder="説明（どんなお酒か、味や飲み方など）" maxlength="500">${esc(G.desc)}</textarea></div></div>
  <div class="row" style="margin-top:12px"><button class="btn" id="gsv">保存</button><button class="btn ghost" id="gcx">キャンセル</button></div>
  <p class="msg" role="status">${msg}</p><p class="note">ワイン、ビール、焼酎、梅酒なども登録できます。味の数値は0〜5の目安です。名前は登録後に変更できません。</p></div>`}
function gBind(){
  const q=x=>document.querySelector(x);
  q("#lnew").onclick=()=>{showG=!showG;G=gblank();msg="";lib()};
  document.querySelectorAll("[data-le]").forEach(b=>b.onclick=()=>{const x=I[+b.dataset.le];G={id:x[8],name:x[0],kind:x[1],abv:x[2],color:x[3],s:x[4],so:x[5],b:x[6],desc:x[7],photo:x[9]||""};showG=true;msg="";lib();window.scrollTo(0,0)});
  document.querySelectorAll("[data-ld]").forEach(b=>b.onclick=()=>{const i=+b.dataset.ld,x=I[i];
    if(delLid===x[8]){const nm=x[0];I.splice(i,1);L=L.filter(l=>l.id!==x[8]);saveL();B=B.filter(v=>v.cat!==nm);saveB();M=M.filter(r=>r.i!==i).map(r=>({...r,i:r.i>i?r.i-1:r.i}));delLid=null}else delLid=x[8];
    lib()});
  if(!showG)return;
  ["gs","gso","gb"].forEach(id=>q("#"+id).oninput=e=>q("#"+id+"v").textContent=e.target.value);
  q("#gp").onchange=e=>{const f=e.target.files[0];if(!f)return;syncG();shrink(f,d=>{G.photo=d;msg="";lib()})};
  q("#gcx").onclick=()=>{showG=false;G=gblank();msg="";lib()};
  q("#gsv").onclick=()=>{syncG();const nm=G.name.trim();
    if(!nm){msg="名前を入力してください。";lib();return}
    if(!G.id&&idx(nm)>=0){msg="同じ名前のお酒がすでにあります。";lib();return}
    const r={id:G.id||Date.now(),name:nm,kind:G.kind,abv:G.abv===""?0:+G.abv,color:G.color,s:G.s,so:G.so,b:G.b,desc:G.desc,photo:G.photo};
    const a=[r.name,r.kind,r.abv,r.color,r.s,r.so,r.b,r.desc,r.id,r.photo],k=I.findIndex(x=>x[8]===r.id);
    if(k>=0){I[k]=a;L=L.map(l=>l.id===r.id?r:l)}else{I.push(a);L.push(r)}
    msg=saveL()?"「"+nm+"」を登録しました。":"保存できませんでした。写真が多すぎるかもしれません。";
    showG=false;G=gblank();lib()};
}
// ===== ジン学習 =====
// [年, 見出し, 説明, お客様への一言]
const GH=[
["1600年代","オランダでジュネヴァが広まる","ジュニパー（セイヨウネズ）で風味づけした薬用の蒸溜酒。麦芽の酒（モルトワイン）がベースで、ジンの前身です。","「ジンのご先祖は、オランダのジュネヴァなんですよ」"],
["1689年ごろ","ジュネヴァがイギリスへ","オランダ出身のウィリアム3世が王位についた頃、ジュネヴァがイギリスで広まり、国内の蒸溜も盛んになります。",""],
["1720〜1751年ごろ","ジン・クレイズ（ジン狂乱）","安いジンがロンドンにあふれ、社会問題に。「母の破滅（Mother’s Ruin）」と呼ばれました。ホガースの版画『ジン・レーン』（1751年）が有名です。","「昔のロンドンでは、ジンが社会問題になったほど流行したんです」"],
["1736〜1751年","ジン法","1736年の高税・免許制は守られず、1743年に廃止。1751年の新しいジン法（と穀物の値上がり）で、ブームは収まりました。",""],
["1769年","ゴードンズの誕生","アレクサンダー・ゴードンがロンドンのサザークに蒸溜所を開きました。のちに世界的なブランドになります。",""],
["1793年","プリマス・ジン","イギリス最古の現役ジン蒸溜所として知られます。根のボタニカルが生む、まろやかで土っぽい味わいが特徴です。",""],
["1830年ごろ","連続式蒸溜機の登場","イーニアス・コフィーが改良して特許を取得（1830〜31年とされます）。クリーンな原酒を大量に造れるようになり、ロンドン・ドライの土台になりました。同じ1830年にタンカレーも創業しています。","「今のすっきりしたジンは、この蒸溜機のおかげなんです」"],
["19世紀","海軍とインドで広がる","海軍の士官はジンとビターズ（ピンク・ジン）を、英領インドでは、キニーネ入りのトニックウォーターと合わせて飲みました。これがジントニックの始まりです。","「ジントニックは、もともと薬代わりの飲み方だったんですよ」"],
["1860年代","ビーフィーターのルーツ","ジェームズ・バロウが1863年にチェルシー蒸溜所を買い取ったのが始まりです。ロンドン・ドライの代表格になります。",""],
["1920〜1933年","アメリカの禁酒法","密造酒の時代に、質の悪い酒を飲みやすくするためカクテルが発展した、と言われます。",""],
["1987年","ボンベイ・サファイア","青い瓶と、10種のボタニカルを前面に出して再出発。プレミアムジンの流れをつくりました。",""],
["1993年","ネイビーストレングスの名称","高アルコール（約57%）のジンを売り出すため、プリマスが使い始めた言葉です。法的な定義はありません。",""],
["1999年","ヘンドリックス登場","キュウリとバラの香りを加えた個性派。ジュニパー以外を主役にする流れを広げました。",""],
["2000年代〜","クラフトジンの時代","小さな蒸溜所が、地域のボタニカルで個性を出すようになります。日本でも、柚子、山椒、煎茶、桜などを使ったジンが増えています。",""]
];
const GS=[
["ロンドン・ドライ","蒸溜時にボタニカルを加え、蒸溜後は水と微量の糖だけ。ジュニパー主体で辛口です。ビーフィーター、タンカレー、ゴードンズなど。"],
["プリマス","プリマスの蒸溜所で造られるスタイル。ジュニパーは控えめで、根のボタニカルによるまろやかで土っぽい味わいです。"],
["オールド・トム","ロンドン・ドライより甘みのあるスタイル。ジュネヴァとの橋渡し役で、トム・コリンズに使われていたジンです。"],
["ジュネヴァ","オランダ・ベルギーの伝統酒。モルトワイン由来の、麦芽の風味があります。"],
["ネイビーストレングス","約57%以上の高アルコール。名称は1990年代にプリマスが広めたもので、法的な定義はありません。"],
["クラフト／コンテンポラリー","ジュニパー以外（柑橘、花、和のハーブなど）を主役にした個性派です。"],
["スロージン","スロー（リンボク）の実をジンに漬けたリキュール。度数は低めで甘く、ジンとは別のカテゴリーです。"]
];
const GL=[
["EUの定義","ジュニパーの風味が主体であること、農作物由来のアルコールであること、最低37.5%で瓶詰めすること（米国は40%以上）。香料を後から混ぜただけのものは、蒸溜ジンとは区別されます。"],
["ロンドン・ドライ（ロンドン・ジン）","天然素材のみを使い、蒸溜後に加えてよいのは水と少量の糖（1Lあたり0.1g以下）だけ。着色もできません。『ロンドン産』という意味ではなく、製法の名前です。"]
];
const GP=[
["蒸溜","ベースは中性スピリッツ。ボタニカルを加えて蒸溜し、香りを移します。単式蒸溜器は個性が出やすく、連続式はクリアな原酒になります。"],
["浸漬（マセレーション）","ボタニカルをアルコールに漬けてから蒸溜します。ビーフィーターは、約24時間漬け込むことで知られます。"],
["蒸気浸透","バスケットに入れたボタニカルに蒸気を通して、軽やかな香りを移す方法。ボンベイ・サファイアで知られます。"],
["香料を加えただけのジン","スピリッツに香料を混ぜて造るジンもあり、蒸溜ジンとは区別されます。"]
];
const GB=[
["ジュニパーベリー","ジンの主役。松やハーブのようなすっきりした香りで、必ず使われます。"],
["コリアンダーシード","柑橘のような爽やかさと、ほのかなスパイス感。"],
["アンジェリカルート","土っぽい香り。香りをまとめて持続させる役も担います。"],
["オリスルート","花のような香り。こちらも香りを定着させる役です。"],
["柑橘ピール","レモンやオレンジの爽やかさ。"],
["リコリス","ほのかな甘みと、まろやかな奥行き。"],
["シナモン・カシア","温かみのあるスパイスの香り。"],
["和のボタニカル","柚子、山椒、煎茶、桜など。たとえばROKU（サントリー）は、桜や煎茶、玉露、山椒、柚子などを使っています。"]
];
// [名前, 材料, 作り方, グラス, 飾り, 豆知識, つくる画面用の材料]
const GCK=[
["ジントニック","ジン45ml／トニックウォーター90〜120ml","氷を入れたグラスにジンを注ぎ、トニックで満たして軽く混ぜる（ビルド）","ハイボールグラス","ライム","炭酸が抜けないよう、混ぜすぎないのがコツ。",[["ジン",45],["トニックウォーター",105]]],
["マティーニ","ジン60ml／ドライベルモット10ml","氷と一緒に静かにかき混ぜて冷やし、グラスに注ぐ（ステア）","カクテルグラス","オリーブまたはレモンピール","ベルモットの量で辛さが変わります。お客様の好みを聞いて調整します。",[["ジン",60],["ドライベルモット",10]]],
["ネグローニ","ジン30ml／カンパリ30ml／スイートベルモット30ml","氷を入れたグラスで混ぜる（ビルドまたはステア）","ロックグラス","オレンジ","1919年ごろ、フィレンツェでカミッロ・ネグローニ伯爵が考案したと伝わります（諸説）。",[["ジン",30],["カンパリ",30],["スイートベルモット",30]]],
["ギムレット","ジン45ml／ライムジュース15〜20ml","シェイカーで十分に冷やして注ぐ（シェイク）","カクテルグラス","なし、またはライム","ライムのシロップ（ライムコーディアル）を使うのが伝統的とされます。",[["ジン",45],["ライムジュース",15],["シュガーシロップ",5]]],
["ジン・フィズ","ジン45ml／レモンジュース20ml／シロップ10ml／ソーダ","シェイクしてグラスに注ぎ、ソーダで満たす","タンブラー","レモン","名前は、ソーダの泡立つ音に由来すると言われます。",[["ジン",45],["レモンジュース",20],["シュガーシロップ",10],["ソーダ",60]]],
["トム・コリンズ","ジン45ml／レモンジュース20ml／シロップ10ml／ソーダ","氷を入れた背の高いグラスで材料を合わせ、ソーダで満たす","コリンズグラス","レモン、チェリー","もともとはオールド・トムで作られたカクテルです。",[["ジン",45],["レモンジュース",20],["シュガーシロップ",10],["ソーダ",90]]],
["フレンチ75","ジン30ml／レモンジュース15ml／シロップ10ml／シャンパン","シェイクしてグラスに注ぎ、シャンパンで満たす","シャンパンフルート","レモンピール","第一次世界大戦で使われた、フランスの75mm野砲にちなむ名前です。",null],
["ホワイトレディ","ジン30ml／コアントロー15ml／レモンジュース15ml","シェイカーで冷やして注ぐ（シェイク）","カクテルグラス","なし","きりっとした酸味。ジンの香りがよく分かる一杯です。",[["ジン",30],["コアントロー",15],["レモンジュース",15]]]
];
// [ジャンル, 問題, [正解, 不正解...], 解説]
const QS=[
["歴史","ジンの前身とされる、オランダの蒸溜酒は？",["ジュネヴァ","アクアビット","カルヴァドス","グラッパ"],"ジュニパーで風味づけしたオランダのジュネヴァが、ジンのルーツです。"],
["歴史","ジュネヴァのベースになる原料酒は？",["モルトワイン（麦芽の酒）","ぶどうの蒸溜酒","サトウキビの糖蜜","じゃがいもの蒸溜酒"],"麦芽を使ったモルトワインがベースなので、ウイスキーのような麦芽の風味があります。"],
["歴史","安いジンが社会問題になった、18世紀ロンドンの現象は？",["ジン・クレイズ","ジン・ラッシュ","ジン・ブーム","ジン・フィーバー"],"1720年ごろから1751年にかけての、ジン・クレイズ（ジン狂乱）です。"],
["歴史","ジン・クレイズを収める決め手になったとされる法律は？",["1751年のジン法","1736年のジン法","1830年のビアハウス法","1920年の禁酒法"],"1736年のジン法は守られず廃止され、1751年の新しいジン法（と穀物の値上がり）で収まりました。"],
["歴史","連続式蒸溜機を改良し、特許を取った人物は？",["イーニアス・コフィー","ジェームズ・バロウ","アレクサンダー・ゴードン","チャールズ・タンカレー"],"アイルランド出身のイーニアス・コフィー。クリーンな原酒を大量に造れるようになり、ロンドン・ドライの土台になりました。"],
["歴史","「ネイビーストレングス」という呼び名を広めたのは？",["1990年代のプリマス","18世紀の英国海軍","1830年のタンカレー","1987年のボンベイ・サファイア"],"約57%のジンを売り出すため、1993年にプリマスが使った言葉で、法的な定義はありません。"],
["種類・製法","ジンを名乗るうえで、風味の主体でなければならないものは？",["ジュニパー","柑橘","コリアンダー","アンジェリカ"],"EUの定義では、ジュニパーの風味が主体であることが必要です。"],
["種類・製法","EUでジンとして瓶詰めできる最低アルコール度数は？",["37.5%","30%","40%","45%"],"EUは37.5%、米国は40%以上です。"],
["種類・製法","「ロンドン・ドライ」の正しい説明は？",["製法の名前で、ロンドン産とは限らない","ロンドンで造られたジンだけを指す","甘口のジンを指す","蒸溜せずに香料を混ぜたジン"],"蒸溜時に天然のボタニカルを加え、蒸溜後は水と微量の糖（1Lあたり0.1g以下）だけを加える製法の名前です。"],
["種類・製法","やや甘みのあるスタイルで、トム・コリンズにもともと使われたジンは？",["オールド・トム","プリマス","ジュネヴァ","ネイビーストレングス"],"オールド・トムは、ロンドン・ドライより甘いスタイルのジンです。"],
["種類・製法","ジントニックの苦みのもとになる成分は？",["キニーネ","カフェイン","タンニン","ホップ"],"トニックウォーターの苦みはキニーネ。もともとは薬として飲まれていました。"],
["種類・製法","香りを定着させる役もある、土っぽい香りの根のボタニカルは？",["アンジェリカルート","ライムピール","カルダモン","ミント"],"アンジェリカやオリスの根は、香りをまとめて長持ちさせる役としても使われます。"],
["種類・製法","ボタニカルに蒸気を通して香りづけする製法の名前は？",["蒸気浸透","冷却濾過","樽熟成","加糖"],"バスケットに入れたボタニカルに蒸気を通して、香りを移す方法です。"],
["カクテル","ネグローニの材料の組み合わせは？",["ジン・カンパリ・スイートベルモット","ジン・ドライベルモット・オリーブ","ジン・ライム・ソーダ","ジン・トニック・ライム"],"各30mlが基本。氷を入れたグラスで混ぜ、オレンジを添えます。"],
["カクテル","マティーニの基本の材料は？",["ジンとドライベルモット","ジンとスイートベルモット","ウォッカとカンパリ","ジンとトニック"],"ジンとドライベルモットを、氷と一緒にステアして作ります。"],
["カクテル","フレンチ75に使うお酒は？",["シャンパン（スパークリングワイン）","トニックウォーター","コーラ","日本酒"],"ジン、レモン、シロップにシャンパンを注ぎます。"],
["カクテル","トム・コリンズの材料は？",["ジン・レモン・シロップ・ソーダ","ジン・ライム・トニック","ジン・オレンジ・コーラ","ラム・ミント・ソーダ"],"ジンにレモンジュースとシロップを合わせ、ソーダで満たします。"],
["カクテル","ギムレットの基本の材料は？",["ジンとライム","ジンとレモンとシャンパン","ジンとカンパリ","ジンとトニック"],"ジンとライムジュース（またはライムコーディアル）をシェイクして作ります。"]
];
let gsub="hist",GQ={mode:"quiz",cat:"すべて",wrongOnly:false,list:[],i:0,sc:0,pick:-1,done:false,fl:false,started:false};
const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
function qWrong(){try{return JSON.parse(localStorage.getItem("gin-wrong"))||[]}catch(e){return[]}}
function qSaveWrong(a){try{localStorage.setItem("gin-wrong",JSON.stringify(a))}catch(e){}}
function qStart(){
  const w=qWrong();
  const p=QS.map((q,k)=>({q,k})).filter(o=>(GQ.cat==="すべて"||o.q[0]===GQ.cat)&&(!GQ.wrongOnly||w.includes(o.k)));
  GQ.list=shuf(p).slice(0,10).map(o=>({...o,o:shuf(o.q[2])}));
  GQ.i=0;GQ.sc=0;GQ.pick=-1;GQ.done=false;GQ.fl=false;
}
function gHist(){return `<p class="note" style="margin:0 0 10px">年号や由来には諸説あるものがあります。お店のやり方に合わせて、自分の言葉で話せるようにしましょう。</p>`+SUBJ[gsubj].H.map(h=>`<div class="box"><div class="yr">${h[0]}</div><h3 style="margin:0 0 4px;font-size:17px">${h[1]}</h3><p style="margin:0;font-size:14px">${h[2]}</p>${h[3]?`<div class="tip">${h[3]}</div>`:""}</div>`).join("")}
const gSec=(t,a)=>`<h2 style="margin-top:16px">${t}</h2>`+a.map(x=>`<div class="box"><h3 style="margin:0 0 4px;font-size:16px">${x[0]}</h3><p style="margin:0;font-size:14px">${x[1]}</p></div>`).join("");
function gTypes(){return SUBJ[gsubj].T.map(s=>gSec(s[0],s[1])).join("")}
function gCock(){return `<p class="note" style="margin:0 0 10px">分量は目安です。お店ごとのレシピに合わせて覚えてください。</p>`+SUBJ[gsubj].C.map((c,k)=>`<div class="box"><h3 style="margin:0">${c[0]}</h3><div class="sub">${c[1]}</div><p style="margin:6px 0;font-size:14px">${c[2]}</p><div class="sub">グラス：${c[3]}・飾り：${c[4]}</div><div class="tip">${c[5]}</div>${c[6]?`<button class="btn ghost" style="margin-top:8px" data-mk="${k}">つくる画面で試す</button>`:""}</div>`).join("")}
function gQuiz(){
  if(!GQ.started){qStart();GQ.started=true}
  const cats=["すべて","歴史","種類・製法","カクテル"],nw=qWrong().length;
  const top=`<div class="row">${cats.map(c=>`<button class="chip" aria-pressed="${GQ.cat===c&&!GQ.wrongOnly}" data-qc="${c}">${c}</button>`).join("")}<button class="chip" aria-pressed="${GQ.wrongOnly}" data-qw="1">間違えた問題（${nw}）</button></div>
  <div class="row">${[["quiz","4択クイズ"],["card","暗記カード"]].map(m=>`<button class="chip" aria-pressed="${GQ.mode===m[0]}" data-qm="${m[0]}">${m[1]}</button>`).join("")}</div>`;
  const n=GQ.list.length;
  if(!n)return top+`<p class="empty">この条件の問題はありません。${GQ.wrongOnly?"間違えた問題がたまると、ここで復習できます。":""}</p>`;
  const cur=GQ.list[GQ.i],q=cur.q;
  if(GQ.mode==="card")return top+`<div class="sub" style="text-align:right;margin-bottom:6px">${GQ.i+1} / ${n}</div>
  <button class="box" id="qcard" style="width:100%;min-height:210px;text-align:center;display:flex;flex-direction:column;justify-content:center">${GQ.fl?`<div class="serif" style="font-size:24px;color:var(--accent);margin-bottom:8px">${q[2][0]}</div><div style="font-size:14px">${q[3]}</div>`:`<div class="sub">${q[0]}</div><div class="serif" style="font-size:19px;margin:6px 0">${q[1]}</div><div class="sub">タップして答えを見る</div>`}</button>
  <div class="row" style="justify-content:space-between"><button class="btn ghost" id="qp">前へ</button><button class="btn" id="qx">次へ</button></div>`;
  if(GQ.done)return top+`<div class="box" style="text-align:center"><div class="sub">結果</div><div class="big" style="font-size:44px">${GQ.sc} / ${n}</div><button class="btn" style="margin-top:12px" id="qa">もう一度挑戦する</button></div>`;
  const ans=q[2][0],ok=GQ.pick>=0&&cur.o[GQ.pick]===ans;
  return top+`<div class="box"><div class="sub" style="display:flex;justify-content:space-between"><span>${q[0]}</span><span>${GQ.i+1} / ${n}</span></div>
  <p class="serif" style="font-size:19px;margin:10px 0 14px">${q[1]}</p>
  ${cur.o.map((t,k)=>`<button class="opt ${GQ.pick>=0?(t===ans?"ok":k===GQ.pick?"ng":""):""}" data-qo="${k}" ${GQ.pick>=0?"disabled":""}>${t}</button>`).join("")}
  ${GQ.pick>=0?`<div class="tip"><b>${ok?"正解です。":"正解は「"+ans+"」です。"}</b><br>${q[3]}</div><button class="btn" style="margin-top:12px" id="qn">${GQ.i+1<n?"次の問題へ":"結果を見る"}</button>`:""}</div>`;
}
function qBind(){
  document.querySelectorAll("[data-qc]").forEach(b=>b.onclick=()=>{GQ.cat=b.dataset.qc;GQ.wrongOnly=false;qStart();qRender()});
  document.querySelectorAll("[data-qw]").forEach(b=>b.onclick=()=>{GQ.wrongOnly=true;qStart();qRender()});
  document.querySelectorAll("[data-qm]").forEach(b=>b.onclick=()=>{GQ.mode=b.dataset.qm;GQ.i=0;GQ.fl=false;GQ.pick=-1;GQ.done=false;GQ.sc=0;qRender()});
  document.querySelectorAll("[data-qo]").forEach(b=>b.onclick=()=>{const c=GQ.list[GQ.i];GQ.pick=+b.dataset.qo;const ok=c.o[GQ.pick]===c.q[2][0];if(ok)GQ.sc++;let w=qWrong();w=ok?w.filter(x=>x!==c.k):(w.includes(c.k)?w:w.concat(c.k));qSaveWrong(w);qRender()});
  const g=id=>document.querySelector(id);
  if(g("#qn"))g("#qn").onclick=()=>{GQ.pick=-1;if(GQ.i+1<GQ.list.length)GQ.i++;else GQ.done=true;qRender()};
  if(g("#qa"))g("#qa").onclick=()=>{qStart();qRender()};
  if(g("#qcard"))g("#qcard").onclick=()=>{GQ.fl=!GQ.fl;qRender()};
  if(g("#qp"))g("#qp").onclick=()=>{GQ.i=(GQ.i-1+GQ.list.length)%GQ.list.length;GQ.fl=false;qRender()};
  if(g("#qx"))g("#qx").onclick=()=>{GQ.i=(GQ.i+1)%GQ.list.length;GQ.fl=false;qRender()};
}
function qRender(){if(tab==="quiz")quizPage();else gin()}
// 下のタブの「クイズ」ページ
function quizPage(){
  view.innerHTML=`<h2>クイズ</h2><p class="sub" style="margin:0 0 10px">ジンの歴史・種類と製法・カクテルを、4択クイズと暗記カードで練習できます。</p>`+gQuiz();
  qBind();
}
function gin(){
  const subs=[["hist","歴史"],["types","種類と製法"],["cock","カクテル"]];
  const head=`<div class="row"><button class="btn ghost" id="gback">← お酒図鑑にもどる</button></div><h2 style="margin:0 0 10px">${SUBJ[gsubj].n}を学ぶ</h2><div class="row">${subs.map(s=>`<button class="chip" aria-pressed="${s[0]===gsub}" data-g="${s[0]}">${s[1]}</button>`).join("")}</div>`;
  view.innerHTML=head+(gsub==="hist"?gHist():gsub==="types"?gTypes():gCock());
  document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{gsub=b.dataset.g;gin()});
  document.querySelectorAll("[data-mk]").forEach(b=>b.onclick=()=>{const c=SUBJ[gsubj].C[+b.dataset.mk];M=c[6].map(r=>({i:idx(r[0]),ml:r[1]}));name=c[0];tab="make";msg="レシピを読み込みました。量を変えて試せます。";render()});
  document.querySelector("#gback").onclick=()=>{tab="lib";render()};
}
// ===== グラスと作り方ガイド =====
const GLS={
  cocktail:{n:"カクテルグラス",cap:120,t:"脚付き。氷を入れず、冷たいまま飲むとき（アップ）に使う"},
  rocks:{n:"ロックグラス",cap:250,t:"氷を入れて飲む、背の低いグラス"},
  highball:{n:"ハイボールグラス（タンブラー）",cap:330,t:"背が高く、炭酸を使うロングカクテル向き"}
};
const MTD={
  build:{n:"ビルド",t:"グラスの中で直接作る"},
  stir:{n:"ステア",t:"ミキシンググラスで静かに混ぜて冷やす"},
  shake:{n:"シェイク",t:"シェイカーで振って、冷やしながら混ぜる"},
  top:{n:"シェイク＋炭酸で満たす",t:"振ったあと、グラスで炭酸を足す"}
};
const STEPS={
  build:["グラスに氷を入れる","お酒を入れ、あとから割り材を注ぐ","炭酸は氷に当てず、そっと注ぐ","バースプーンで下から軽く1回混ぜる"],
  stir:["ミキシンググラスに氷と材料を入れる","バースプーンで静かに混ぜる（20〜30秒が目安）","ストレーナーを当てて、グラスに注ぐ"],
  shake:["シェイカーに材料と氷を入れる","ふたをして、強く10〜15秒ほど振る（目安）","ストレーナーで氷を除いて、グラスに注ぐ"],
  top:["シェイカーに炭酸以外の材料と氷を入れ、強く振る","氷を入れたグラスに注ぐ","炭酸で満たし、軽く混ぜる"]
};
const FIZZ=["ソーダ","トニックウォーター","ジンジャーエール"];
const CLOUD=["ライムジュース","レモンジュース","オレンジジュース","シュガーシロップ","牛乳"];
// 材料から、作り方とグラスを決める
function advise(m){
  const c=calc(m);
  const fz=m.filter(r=>FIZZ.includes(I[r.i][0])).reduce((s,r)=>s+r.ml,0);
  const cl=m.some(r=>CLOUD.includes(I[r.i][0])||(I[r.i][8]&&I[r.i][1]==="割り材"));
  let me,gl,ice,why;
  if(fz/c.t>=0.5){me="build";gl=c.t>=120?"highball":"rocks";ice=true;why="炭酸が多いので、振ると抜けてしまいます。グラスの中で直接作ります。"}
  else if(fz>0){me="top";gl=c.t>=120?"highball":"rocks";ice=true;why="ジュースやシロップを含むので、先に振って混ぜ、最後に炭酸で満たします。"}
  else if(cl&&c.t<120){me="shake";gl="cocktail";ice=false;why="ジュースやシロップなど混ざりにくいものを含むので、振って混ぜて冷やします。"}
  else if(cl){me="build";gl="highball";ice=true;why="量が多く、混ざりやすいので、グラスの中で直接作れます。"}
  else if(c.abv>=25&&c.t<=100){me="stir";gl="cocktail";ice=false;why="お酒だけで度数が高めなので、濁らせず静かに混ぜて冷やします。"}
  else{me="stir";gl="rocks";ice=true;why="お酒だけなので、静かに混ぜて、氷を入れたグラスに注ぎます。"}
  return{me,gl,ice,why,c};
}
function advLabel(rows){if(!rows.length)return"—";const a=advise(rows);return MTD[a.me].n+"・"+GLS[a.gl].n}
// 材料の色を、量に応じて混ぜる
function mixColor(m){let r=0,g=0,b=0,t=0;m.forEach(x=>{const v=[1,3,5].map(k=>parseInt(I[x.i][3].slice(k,k+2),16));r+=v[0]*x.ml;g+=v[1]*x.ml;b+=v[2]*x.ml;t+=x.ml});return"rgb("+[r,g,b].map(v=>Math.round(v/t)).join(",")+")"}
// グラスの図（f = 入っている量の割合）
function glassSvg(t,f,col,ice){
  f=Math.max(.25,Math.min(.92,f));
  let d,liq,ic="",stem="";
  if(t==="cocktail"){
    const y=54-f*40,hw=32*f;
    d="M8 14H72L40 54Z";
    liq=`<path d="M${40-hw} ${y}H${40+hw}L40 54Z" fill="${col}"/>`;
    stem=`<path class="sg" d="M40 54V88M24 90H56"/>`;
  }else{
    const hi=t==="rocks",x1=hi?20:26,x2=hi?60:54,y1=hi?36:10,y2=hi?90:92,k=hi?3:2,h=y2-y1,y=y2-f*h;
    d=`M${x1} ${y1}H${x2}L${x2-k} ${y2}H${x1+k}Z`;
    liq=`<path d="M${x1+k*(y-y1)/h} ${y}H${x2-k*(y-y1)/h}L${x2-k} ${y2}H${x1+k}Z" fill="${col}"/>`;
    if(ice){const s=hi?14:11,cx=hi?[24,38,31]:[28,40,34],cy=[y-4,y-2,y+s-1].map(v=>Math.min(v,y2-s-2));
      ic=cx.map((x,i)=>`<rect class="ice" x="${x}" y="${cy[i]}" width="${s}" height="${s}" rx="3"/>`).join("")}
  }
  return`<svg viewBox="0 0 80 100" width="96" height="120" role="img" aria-label="${GLS[t].n}"><path class="sgf" d="${d}"/>${liq}${ic}<path class="sg" d="${d}"/>${stem}</svg>`;
}
// 作り方の図
function methodSvg(me){
  const S={
    build:`<path class="sg" d="M42 26H66L64 72H44Z"/><rect class="ice" x="46" y="44" width="10" height="10" rx="2"/><rect class="ice" x="55" y="52" width="9" height="9" rx="2"/><g transform="rotate(-40 20 22)"><rect class="sg" x="12" y="14" width="12" height="24" rx="2"/><path class="sg" d="M16 14V6H20V14"/></g><path class="sg" d="M30 26Q38 18 48 30"/><path class="sg" d="M45 25L48 30L42 31"/>`,
    stir:`<path class="sg" d="M24 22H56L54 72H26Z"/><rect class="ice" x="30" y="46" width="10" height="10" rx="2"/><rect class="ice" x="42" y="52" width="10" height="10" rx="2"/><path class="sg" d="M52 8L38 58"/><circle class="sg" cx="38" cy="59" r="3"/><path class="sg" d="M28 36Q40 28 52 36"/><path class="sg" d="M49 31L52 36L46 37"/>`,
    shake:`<g transform="rotate(25 40 44)"><path class="sg" d="M30 28H50L47 68H33Z"/><path class="sg" d="M32 18H48V28H32Z"/><path class="sg" d="M36 11H44V18H36Z"/></g><path class="sg" d="M14 30Q8 42 14 54M66 30Q72 42 66 54M6 36Q2 44 6 52"/>`
  };
  return`<svg viewBox="0 0 80 80" width="96" height="96" role="img" aria-label="${MTD[me].n}">${S[me==="top"?"shake":me]}</svg>`;
}
// 「つくる」画面に出す、おすすめの表示
function adv(m){
  const a=advise(m),g=GLS[a.gl],st=STEPS[a.me].slice();
  if(a.me==="stir"&&a.gl==="rocks")st[2]="氷を入れたグラスに注ぐ";
  const fig=(svg,cap)=>`<figure style="margin:0;text-align:center">${svg}<figcaption class="sub">${cap}</figcaption></figure>`;
  return`<div class="tip" style="margin-top:12px"><b>おすすめ：${MTD[a.me].n}・${g.n}</b><div class="sub" style="margin:2px 0 8px">${a.why}</div>
  <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end">${fig(glassSvg(a.gl,a.c.t/g.cap,mixColor(m),a.ice),g.n)}${fig(methodSvg(a.me),MTD[a.me].n)}</div>
  <ol class="steps">${st.map(s=>`<li>${s}</li>`).join("")}</ol></div>`;
}
// 「つくる」画面の下の、グラスと作り方の早見
function guide(){
  const col="#e0b45a";
  const ms=[["build","炭酸入りや、混ざりやすいものに。例：ジントニック、ハイボール","炭酸は最後に、氷に当てずそっと注ぐ。混ぜすぎない。"],
    ["stir","お酒だけで、濁らせたくないものに。例：マティーニ、ネグローニ","静かに回して、香りと透明感を保つ。"],
    ["shake","ジュースやシロップなど、混ざりにくいものに。例：ダイキリ、ギムレット","炭酸入りは振らない（抜けて吹きこぼれる）。"]];
  const gs=["cocktail","rocks","highball"];
  const card=(svg,t,p,q)=>`<div class="box" style="display:flex;gap:14px;align-items:center">${svg}<div><h3 style="margin:0 0 4px;font-size:16px">${t}</h3><p style="margin:0;font-size:14px">${p}</p>${q?`<div class="sub" style="margin-top:4px">${q}</div>`:""}</div></div>`;
  return`<h2 style="margin-top:20px">グラスと作り方ガイド</h2><p class="note" style="margin:0 0 10px">容量や手順は一般的な目安です。お店のやり方に合わせてください。</p>
  ${ms.map(x=>card(methodSvg(x[0]),MTD[x[0]].n+"："+MTD[x[0]].t,x[1],x[2])).join("")}
  ${gs.map(t=>card(glassSvg(t,.6,col,t!=="cocktail"),GLS[t].n,GLS[t].t,"容量の目安：約"+GLS[t].cap+"ml")).join("")}`;
}
// ===== レシピ再現ゲーム =====
const GPOOL=PRE.concat(["ホワイトレディ","ジン・フィズ","トム・コリンズ"].map(n=>{const c=GCK.find(x=>x[0]===n);return{name:c[0],desc:c[5],rows:c[6].map(r=>({i:idx(r[0]),ml:r[1]}))}}));
let GM={on:false,stage:"pick",lv:"easy",t:null,rows:[],me:null,gl:null,res:null};
function gBest(){try{return JSON.parse(localStorage.getItem("game-best"))||{}}catch(e){return{}}}
function gSetBest(n,v){try{const b=gBest();if(!(b[n]>=v)){b[n]=v;localStorage.setItem("game-best",JSON.stringify(b))}}catch(e){}}
// 採点：材料と分量（80点）＋作り方（10点）＋グラス（10点）
function gmScore(t,rows,me,gl){
  const tt=t.rows.reduce((s,r)=>s+r.ml,0);
  let w=0,got=0;const det=[];
  t.rows.forEach(r=>{
    const n=I[r.i][0],T=r.ml,p=(rows.find(x=>x.i===r.i)||{ml:0}).ml,fz=FIZZ.includes(n);
    const full=Math.max(fz?T*0.2:T*0.1,5),zero=Math.max(fz?T:T*0.6,20),d=Math.abs(p-T);
    const sc=d<=full?1:Math.max(0,1-(d-full)/(zero-full)),wt=fz?20:Math.max(T,20);
    w+=wt;got+=wt*sc;det.push({n,T,p,sc});
  });
  const extra=rows.filter(x=>x.ml>0&&!t.rows.some(r=>r.i===x.i));
  const pen=extra.reduce((s,x)=>s+Math.min(15,x.ml/tt*40),0);
  const base=Math.max(0,got/w*80-pen),ta=advise(t.rows),meOK=me===ta.me,glOK=gl===ta.gl;
  return{total:Math.round(base+(meOK?10:0)+(glOK?10:0)),det,extra,ta,meOK,glOK};
}
function modeBar(){return`<div class="row"><button class="chip" aria-pressed="${!GM.on}" data-md="free">自由に作る</button><button class="chip" aria-pressed="${GM.on}" data-md="game">レシピ再現ゲーム</button></div>`}
function bindMode(){document.querySelectorAll("[data-md]").forEach(b=>b.onclick=()=>{GM.on=b.dataset.md==="game";if(GM.on&&GM.stage==="result")GM.stage="pick";msg="";make()})}
function make(){GM.on?gmView():makeFree()}
function gmStart(k){GM.t=k;GM.stage="play";GM.rows=[];GM.me=null;GM.gl=null;GM.res=null;gmView();window.scrollTo(0,0)}
function gmView(){
  const best=gBest();
  if(GM.stage==="pick"){
    view.innerHTML=modeBar()+`<div class="box"><h2>レシピ再現ゲーム</h2><p class="sub" style="margin:0 0 10px">お題のカクテルを、材料と分量を思い出して作ります。お手本にどれだけ近いかを、100点満点で判定します。</p>
    <div class="row">${[["easy","かんたん（材料名がヒント）"],["normal","ふつう（ヒントなし）"]].map(l=>`<button class="chip" aria-pressed="${GM.lv===l[0]}" data-lv="${l[0]}">${l[1]}</button>`).join("")}</div>
    <button class="btn" id="grand" style="margin-bottom:14px">ランダムで出題</button>
    <div class="sub" style="margin-bottom:6px">お題を選ぶ（ベスト点）</div>
    <div class="row">${GPOOL.map((p,k)=>`<button class="chip" data-gt="${k}">${p.name}${best[p.name]!=null?"　"+best[p.name]+"点":""}</button>`).join("")}</div></div>`;
  }else if(GM.stage==="play"){
    const t=GPOOL[GM.t],rows=GM.rows,c=calc(rows),g=GM.gl?GLS[GM.gl]:null;
    const fig=rows.length&&g?`<figure style="margin:0 0 8px;text-align:center">${glassSvg(GM.gl,c.t/g.cap,mixColor(rows),GM.gl!=="cocktail")}<figcaption class="sub">${g.n}（合計 ${c.t}ml）</figcaption></figure>`:"";
    const opts=["ベース酒","リキュール","割り材"].map(k=>`<optgroup label="${k}">${I.map((x,i)=>x[1]===k?`<option value="${i}">${x[0]}</option>`:"").join("")}</optgroup>`).join("");
    view.innerHTML=modeBar()+`<div class="box"><div class="sub">お題</div><h2 style="margin:0">${t.name}</h2><p class="sub" style="margin:4px 0 0">${t.desc}</p>
    ${GM.lv==="easy"?`<p style="margin:8px 0 0;font-size:14px">ヒント：材料は「${t.rows.map(r=>I[r.i][0]).join("」「")}」です（分量はヒントなし）。</p>`:""}</div>
    <div class="box"><h2>材料と分量</h2>${fig}
    ${rows.map((r,k)=>`<div class="r"><span class="sw" style="background:${I[r.i][3]}"></span><span class="n">${I[r.i][0]}</span><button class="st" data-gm="${k}" aria-label="減らす">−</button><input class="mlin" type="number" inputmode="numeric" min="0" max="500" step="5" value="${r.ml}" data-gi="${k}" aria-label="ml"><button class="st" data-gp2="${k}" aria-label="増やす">＋</button><button class="x" data-gd="${k}" aria-label="削除">×</button></div>`).join("")||`<p class="empty">材料を追加してください。</p>`}
    <div class="row" style="margin-top:10px"><select id="gsel" aria-label="材料">${opts}</select><button class="btn ghost" id="gadd">材料を追加</button></div></div>
    <div class="box"><h2>作り方</h2><div class="row">${["build","stir","shake","top"].map(k=>`<button class="chip" aria-pressed="${GM.me===k}" data-gme="${k}">${MTD[k].n}</button>`).join("")}</div>
    <h2>グラス</h2><div class="row">${Object.keys(GLS).map(k=>`<button class="chip" aria-pressed="${GM.gl===k}" data-ggl="${k}">${GLS[k].n}</button>`).join("")}</div></div>
    <div class="row"><button class="btn" id="gsubmit" ${rows.length&&GM.me&&GM.gl?"":"disabled"}>提出して採点する</button><button class="btn ghost" id="gquit">やめる</button></div>`;
  }else{
    const t=GPOOL[GM.t],r=GM.res,bs=gBest()[t.name];
    const rk=r.total>=95?["S","パーフェクト！お手本どおりです。"]:r.total>=85?["A","とても近いです。"]:r.total>=70?["B","惜しい！分量を見直してみましょう。"]:r.total>=50?["C","もう少し。材料や分量を確認しましょう。"]:["D","もう一度、レシピを復習して挑戦しましょう。"];
    const mk=s=>s>=1?"◎":s>=0.6?"○":s>0?"△":"×";
    view.innerHTML=modeBar()+`<div class="box" style="text-align:center"><div class="sub">${t.name}</div><div class="serif" style="font-size:56px;font-weight:800;color:var(--accent);line-height:1.2">${r.total}<span style="font-size:20px">点</span></div><div><b>ランク ${rk[0]}</b>　${rk[1]}</div><div class="sub">ベスト：${bs}点</div></div>
    <div class="box"><h2>採点の内訳</h2><table class="gt"><tr><th>材料</th><th>お手本</th><th>あなた</th><th></th></tr>${r.det.map(d=>`<tr><td>${d.n}</td><td>${d.T}ml</td><td>${d.p}ml</td><td>${mk(d.sc)}</td></tr>`).join("")}</table>
    ${r.extra.length?`<p class="sub" style="margin:8px 0 0">お手本にない材料：${r.extra.map(x=>I[x.i][0]).join("、")}（減点）</p>`:""}
    <p style="margin:10px 0 0;font-size:14px">作り方：あなた「${MTD[GM.me].n}」／お手本「${MTD[r.ta.me].n}」 ${r.meOK?"◎":"×"}<br>グラス：あなた「${GLS[GM.gl].n}」／お手本「${GLS[r.ta.gl].n}」 ${r.glOK?"◎":"×"}</p>
    <p class="sub" style="margin:6px 0 0">度数：あなた ${calc(GM.rows).abv.toFixed(1)}%／お手本 ${calc(t.rows).abv.toFixed(1)}%</p></div>
    <div class="box"><h2>お手本の作り方</h2>${adv(t.rows)}</div>
    <div class="row"><button class="btn" id="gretry">もう一度</button><button class="btn ghost" id="gnext">別のお題</button><button class="btn ghost" id="gback2">お題を選ぶ</button></div>`;
  }
  bindMode();gmBind();
}
function gmBind(){
  const q=s=>document.querySelector(s),all=(s,f)=>document.querySelectorAll(s).forEach(f);
  all("[data-lv]",b=>b.onclick=()=>{GM.lv=b.dataset.lv;gmView()});
  all("[data-gt]",b=>b.onclick=()=>gmStart(+b.dataset.gt));
  if(q("#grand"))q("#grand").onclick=()=>gmStart(Math.floor(Math.random()*GPOOL.length));
  all("[data-gm]",b=>b.onclick=()=>{const r=GM.rows[+b.dataset.gm];r.ml=Math.max(0,r.ml-5);gmView()});
  all("[data-gp2]",b=>b.onclick=()=>{GM.rows[+b.dataset.gp2].ml+=5;gmView()});
  all("[data-gd]",b=>b.onclick=()=>{GM.rows.splice(+b.dataset.gd,1);gmView()});
  all("[data-gi]",e=>e.onchange=()=>{GM.rows[+e.dataset.gi].ml=Math.max(0,Math.min(500,+e.value||0));gmView()});
  all("[data-gme]",b=>b.onclick=()=>{GM.me=b.dataset.gme;gmView()});
  all("[data-ggl]",b=>b.onclick=()=>{GM.gl=b.dataset.ggl;gmView()});
  if(q("#gadd"))q("#gadd").onclick=()=>{const i=+q("#gsel").value,ex=GM.rows.find(r=>r.i===i);if(ex)ex.ml+=15;else GM.rows.push({i,ml:I[i][1]==="割り材"?60:30});gmView()};
  if(q("#gsubmit"))q("#gsubmit").onclick=()=>{const t=GPOOL[GM.t];GM.res=gmScore(t,GM.rows.filter(r=>r.ml>0),GM.me,GM.gl);gSetBest(t.name,GM.res.total);GM.stage="result";gmView();window.scrollTo(0,0)};
  if(q("#gquit"))q("#gquit").onclick=()=>{GM.stage="pick";gmView()};
  if(q("#gretry"))q("#gretry").onclick=()=>gmStart(GM.t);
  if(q("#gnext"))q("#gnext").onclick=()=>{let k;do{k=Math.floor(Math.random()*GPOOL.length)}while(k===GM.t);gmStart(k)};
  if(q("#gback2"))q("#gback2").onclick=()=>{GM.stage="pick";gmView()};
}
// ===== ウイスキー学習 =====
const WHH=[
["1494年","スコットランドに、蒸溜の記録が残る","財務記録に、修道士ジョン・コーアが王の命令で「アクア・ヴィテ（命の水）」を造るため、麦芽8ボルを受け取ったと記されています。ウイスキーの語源は、ゲール語で「命の水」を意味する言葉です。","「ウイスキーは、『命の水』という意味の言葉が語源なんですよ」"],
["1644年","最初の酒税","スコットランドで、蒸溜酒に初めて税がかけられました。",""],
["1700年代","重税と密造","税や規制が重くなり、無免許の密造が盛んになりました。いまの蒸溜所の多くが、かつての密造の場所に建っていると言われます。",""],
["1790年代","アメリカのウイスキー反乱","連邦政府のウイスキー税に農民が反発しました（1794年に鎮圧）。農民や蒸溜業者が西へ移り、のちのバーボンの土台になったとされます。",""],
["1823年","酒税法で、合法の蒸溜所が増える","免許を取れば合法的に蒸溜できるようになり、現代のスコッチの産業の土台ができました。",""],
["1830〜31年","連続式蒸溜機","イーニアス・コフィーが改良した連続式蒸溜機で、軽やかなグレーンウイスキーを大量に造れるようになりました。年は、資料により1830年とも1831年とも書かれます。",""],
["1860年","ブレンデッドの誕生","アンドリュー・アッシャー社が、モルトとグレーンを混ぜて、軽くて飲みやすいウイスキーを造りました。スコッチが世界に広がるきっかけになります。","「ブレンデッドは、飲みやすさを求めて生まれたんですよ」"],
["1918年","竹鶴政孝がスコットランドへ","摂津酒造の社員だった竹鶴政孝が、本格的なウイスキー造りを学ぶためにスコットランドへ渡りました。「日本のウイスキーの父」と呼ばれます。",""],
["1920〜1933年","アメリカの禁酒法","酒の製造・販売が禁じられた時代で、バーボンの蒸溜所の多くが操業を止めました。",""],
["1923年","山崎蒸溜所の建設が始まる","鳥井信治郎が、日本初のモルトウイスキー蒸溜所を京都の山崎に建て始めました（操業は1924年とされます）。",""],
["1929年","日本初のウイスキー発売","サントリー白札が発売されました。日本で造られた最初のウイスキーです。",""],
["1934年","余市蒸溜所","竹鶴政孝がサントリーを離れ、北海道の余市に蒸溜所をつくりました（のちのニッカウヰスキー）。",""],
["1964年","バーボンが法律で定義される","アメリカ議会が、バーボンを「アメリカ固有の製品」と宣言し、原料や熟成のルールが決まりました。","「バーボンは、ケンタッキー産に限らないんですよ」"],
["2021年","ジャパニーズウイスキーの表示基準","日本の洋酒メーカーの団体が、「ジャパニーズウイスキー」と名乗れる条件を定め、4月から施行しました（3年の移行期間つき）。",""]
];
const WS=[
["シングルモルト","ひとつの蒸溜所で、大麦麦芽だけから単式蒸溜器で造ったモルトウイスキー。蒸溜所の個性がはっきり出ます。"],
["ブレンデッド","モルトとグレーンを混ぜて、バランスよく仕上げたもの。軽やかで飲みやすく、広く飲まれています。"],
["グレーンウイスキー","トウモロコシや小麦などを原料に、連続式蒸溜機で造ります。すっきりと軽い味わいです。"],
["バーボン","アメリカ産。トウモロコシが51%以上で、甘くバニラのような香りが特徴です。"],
["ライ","ライ麦が51%以上のアメリカのウイスキー。スパイシーで、カクテルに向きます。"],
["テネシー","テネシー州産。熟成の前に、サトウカエデの炭でろ過する工程が特徴です（ジャックダニエルが代表）。"],
["アイリッシュ","アイルランド産。穏やかで軽い味わいの銘柄が多く、3回蒸溜のものもあります。"],
["カナディアン","カナダ産。軽やかで飲みやすい傾向があります。"],
["ジャパニーズ","日本産。繊細でバランスのとれた味わい。日本のミズナラ樽を使うこともあります。"]
];
const WR=[
["スペイサイド","蒸溜所が最も多く集まる地域。フルーティで華やか、甘みのあるものが多い。"],
["ハイランド","広い地域で、味わいは幅広い。"],
["ローランド","軽やかで、やわらかい味わいの傾向。"],
["アイラ","アイラ島。ピート（泥炭）の煙の香りが強く、スモーキー。ラフロイグなどが有名。"],
["キャンベルタウン","かつて多くの蒸溜所があった港町。塩気のある、力強い味わいと言われます。"]
];
const WL=[
["スコッチ","スコットランドで蒸溜・熟成し、オーク樽で3年以上寝かせ、瓶詰めは40%以上。"],
["バーボン","アメリカ産。トウモロコシ51%以上、内側を焦がした新品のオーク樽で熟成。蒸溜は80%以下、樽に入れるときは62.5%以下、瓶詰めは40%以上。2年以上熟成したものは「ストレート」と呼べます。ケンタッキー産とは限りません。"],
["ジャパニーズ（業界の自主基準）","日本国内で糖化・発酵・蒸溜し、700L以下の木樽で日本国内で3年以上熟成。日本で瓶詰めし、40%以上。2021年4月から施行（3年の移行期間つき）です。"]
];
const WP=[
["麦芽づくり","大麦に水を含ませて発芽させ、乾燥させます。ピート（泥炭）を焚いて乾燥させると、スモーキーな香りが付きます。"],
["糖化・発酵","麦芽を砕いてお湯と混ぜ、糖を取り出します（糖化）。酵母で発酵させ、ビールのようなもろみにします。"],
["蒸溜","スコッチのモルトは、単式蒸溜器で2回蒸溜するのが基本。グレーンは連続式蒸溜機を使います。"],
["熟成","樽の中で寝かせます。年数と、樽の種類（バーボン樽、シェリー樽、ミズナラ樽など）が味を決めます。熟成中に蒸発する分は「天使の分け前」です。"],
["ブレンド・瓶詰め","複数の原酒を混ぜて味をそろえ、加水して度数を調整し、瓶に詰めます。"]
];
const WD=[
["ストレート","そのまま常温で。香りと味をそのまま味わいます。"],
["ロック","大きめの氷を入れます。冷えながら、少しずつ味わいが変わります。"],
["水割り","ウイスキーと水を、1対2〜2.5が目安。食事に合わせやすい飲み方です。"],
["ハーフロック","ウイスキーと水を1対1にして、氷を入れます。"],
["トワイスアップ","ウイスキーと常温の水を1対1で。香りが開くので、テイスティングに向きます。"],
["ハイボール","ウイスキー1に対して、炭酸水3〜4が目安。氷とグラスをよく冷やすのがコツです。"]
];
const WCK=[
["ハイボール","ウイスキー45ml／ソーダ135〜150ml","氷を入れたグラスにウイスキーを注ぎ、冷えたソーダを氷に当てずそっと注いで、縦に1回だけ混ぜる（ビルド）","ハイボールグラス","レモンピール（好みで）","氷とグラスをしっかり冷やすと、炭酸が長持ちします。",[["ウイスキー",45],["ソーダ",135]]],
["オールド・ファッションド","ウイスキー45ml／砂糖1つ／ビターズ2ダッシュ／水少々","グラスの中で砂糖にビターズと水を加えてつぶし、氷とウイスキーを入れて混ぜる（ビルド）","ロックグラス","オレンジピール","名前は「昔ながらの」という意味。古くからあるカクテルのひとつです。",null],
["マンハッタン","ウイスキー（ライかバーボン）50ml／スイートベルモット20ml／ビターズ1ダッシュ","氷と一緒に静かに混ぜて冷やし、グラスに注ぐ（ステア）","カクテルグラス","チェリー","ニューヨークのマンハッタンに由来すると言われます（諸説）。「つくる」画面では、ビターズなしで試せます。",[["ウイスキー",50],["スイートベルモット",20]]],
["ロブ・ロイ","スコッチ45ml／スイートベルモット25ml／ビターズ2ダッシュ","氷と一緒に静かに混ぜて冷やし、グラスに注ぐ（ステア）","カクテルグラス","チェリーまたはレモンピール","マンハッタンのウイスキーを、スコッチに替えた形です。",[["ウイスキー",45],["スイートベルモット",25]]],
["ウイスキー・サワー","ウイスキー45ml／レモンジュース20ml／シロップ10ml","シェイカーで十分に冷やして注ぐ（シェイク）","カクテルグラスまたはロックグラス","レモン、チェリー","「サワー」は、お酒に酸味と甘みを合わせるカクテルの型です。",[["ウイスキー",45],["レモンジュース",20],["シュガーシロップ",10]]],
["ミント・ジュレップ","バーボン60ml／ミントの葉／シロップ10ml前後","グラスでミントを軽くつぶし、バーボンとシロップを加え、クラッシュドアイスを詰めて混ぜる（ビルド）","ジュレップカップまたはロックグラス","ミント","アメリカのケンタッキー・ダービーの定番として知られます。",null]
];
const SUBJ={
  gin:{n:"ジン",H:GH,T:[["スタイル",GS],["法律上の定義",GL],["製法",GP],["ボタニカル",GB]],C:GCK},
  whisky:{n:"ウイスキー",H:WHH,T:[["種類",WS],["スコッチの産地",WR],["法律上の定義",WL],["造り方",WP],["飲み方",WD]],C:WCK}
};
const SUBJ_OF={"ジン":"gin","ウイスキー":"whisky"};
let gsubj="gin";
// ===== レシピ画面に出す、ジン・ウイスキーのカクテル =====
const GX=GCK.filter(c=>!PRE.some(p=>p.name===c[0]));
const WX=WCK.filter(c=>!PRE.some(p=>p.name===c[0]));
const recMore=c=>`<div class="sub" style="margin-top:6px">作り方：${c[2]}</div><div class="sub">グラス：${c[3]}・飾り：${c[4]}</div><div class="tip">${c[5]}</div>`;
const moreFor=n=>{const c=GCK.concat(WCK).find(x=>x[0]===n);return c?recMore(c):""};
const xcard=(c,t,k)=>`<div class="box item"><div><h3>${c[0]}</h3><div class="sub">${c[1]}</div>${recMore(c)}</div>${c[6]?`<div style="display:flex;flex-direction:column;gap:6px"><button class="btn" data-l="${t}${k}">この味を試す</button></div>`:""}</div>`;
function lib(){
  const ks=["すべて","ベース酒","リキュール","割り材"];
  view.innerHTML=gForm()+`<div class="row">${ks.map(k=>`<button class="chip" aria-pressed="${k===kind}" data-k="${k}">${k}</button>`).join("")}</div>`+
  I.map((x,i)=>({x,i})).filter(o=>kind==="すべて"||o.x[1]===kind).map(({x,i})=>`<div class="box item">${pic(i,"thumb")}<div><h3>${x[0]}</h3><div class="sub">${x[1]}・${x[2]?"度数 "+x[2]+"%":"ノンアルコール"}</div><p>${x[7]}</p>${B.some(b=>b.cat===x[0])?`<div class="sub" style="margin-bottom:6px">マイボトル ${B.filter(b=>b.cat===x[0]).length}本</div>`:""}<div class="meters">${meter("甘さ",x[4])}${meter("酸味",x[5])}${meter("苦味",x[6])}</div></div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn" data-a="${i}">入れてみる</button><button class="btn ghost" data-bt="${i}">ボトル登録</button>${SUBJ_OF[x[0]]?`<button class="learn" data-gin="${SUBJ_OF[x[0]]}">${x[0]}を学ぶ →<span>歴史・種類と製法・カクテル</span></button>`:""}${x[8]?`<button class="btn ghost" data-le="${i}">編集</button><button class="btn ghost" data-ld="${i}">${delLid===x[8]?"もう一度押して削除":"削除"}</button>`:""}</div></div>`).join("");
  document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{kind=b.dataset.k;msg="";lib()});
  document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{add(+b.dataset.a);tab="make";msg="材料に追加しました。";render()});
  document.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{F={...blank(),cat:I[+b.dataset.bt][0]};tab="bot";msg="";render()});
  document.querySelectorAll("[data-gin]").forEach(b=>b.onclick=()=>{gsubj=b.dataset.gin;tab="gin";gsub="hist";msg="";render();window.scrollTo(0,0)});
  gBind();
}
function reco(){
  const sc=PRE.map(p=>{const c=calc(p.rows);const d=Math.sqrt(c.tp.reduce((s,v,k)=>s+(v-T[k])**2,0));return{p,m:Math.max(0,Math.round(100-d*20))}}).sort((a,b)=>b.m-a.m).slice(0,3);
  $("#reco").innerHTML=sc.map((o,k)=>`<button data-p="${PRE.indexOf(o.p)}"><b>${o.p.name}</b> <span class="sub">一致度 ${o.m}%・${o.p.desc}</span></button>`).join("");
  document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{M=PRE[+b.dataset.p].rows.map(r=>({...r}));name=PRE[+b.dataset.p].name;msg="レシピを読み込みました。量を変えて自分好みに。";make()});
}
function makeFree(){
  const c=calc(M),ref=Math.max(c.t,150);
  view.innerHTML=modeBar()+`<div class="box"><h2>好みから探す</h2>
  ${AX.map((a,k)=>`<label class="sl">${a}<input type="range" min="0" max="5" step="0.5" value="${T[k]}" data-s="${k}" aria-label="${a}"><span id="sv${k}">${T[k]}</span></label>`).join("")}
  <div class="reco" id="reco"></div></div>
  <div class="box"><h2>あなたのカクテル</h2>
  ${M.length?`<div class="build"><div class="glass" aria-label="グラスの中身">${M.map(r=>`<div title="${I[r.i][0]}" style="height:${r.ml/ref*100}%;background:${I[r.i][3]}"></div>`).join("")}</div>
  <div class="rows">${M.map((r,k)=>`<div class="r">${pic(r.i,"thumb-s")}<span class="n">${I[r.i][0]}</span><button class="st" data-m="${k}" aria-label="減らす">−</button><span class="ml">${r.ml}ml</span><button class="st" data-p="${k}" aria-label="増やす">＋</button><button class="x" data-d="${k}" aria-label="削除">×</button></div>`).join("")}</div></div>
  <div class="stats"><div><div class="big">${c.abv.toFixed(1)}%</div><div class="sub">度数の目安（氷で約20%薄まる想定）</div></div>
  <div><div class="big">${c.g.toFixed(0)}g</div><div class="sub">純アルコール量・合計 ${c.t}ml</div></div></div>
  <div class="meters" style="margin-top:12px;gap:16px;font-size:14px">${AX.map((a,k)=>meter(a,c.tp[k])).join("")}</div>
  ${adv(M)}<p class="note">厚生労働省が示す節度ある飲酒量は、1日あたり純アルコール約20gです。</p>`:`<p class="empty">まだ材料がありません。下から追加するか、「好みから探す」を使ってみましょう。</p>`}
  <div class="row" style="margin-top:14px"><select id="sel" aria-label="材料">${["ベース酒","リキュール","割り材"].map(k=>`<optgroup label="${k}">${I.map((x,i)=>x[1]===k?`<option value="${i}">${x[0]}</option>`:"").join("")}</optgroup>`).join("")}</select><button class="btn ghost" id="addb">材料を追加</button></div>
  ${M.length?`<div class="row"><input type="text" id="nm" placeholder="カクテルの名前" value="${name}" maxlength="20" aria-label="名前"><button class="btn" id="sv">レシピに保存</button><button class="btn ghost" id="clr">空にする</button></div>`:""}
  <p class="msg" role="status">${msg}</p></div>${guide()}`;
  reco();
  bindMode();
  document.querySelectorAll("[data-s]").forEach(s=>s.oninput=()=>{T[+s.dataset.s]=+s.value;$("#sv"+s.dataset.s).textContent=s.value;reco()});
  document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const r=M[+b.dataset.m];r.ml=Math.max(5,r.ml-5);msg="";make()});
  document.querySelectorAll(".st[data-p]").forEach(b=>b.onclick=()=>{M[+b.dataset.p].ml+=5;msg="";make()});
  document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{M.splice(+b.dataset.d,1);msg="";make()});
  $("#addb").onclick=()=>{add(+$("#sel").value);msg="";make()};
  const nm=$("#nm");if(nm){nm.oninput=()=>name=nm.value;
    $("#sv").onclick=()=>{const n=name.trim()||"名前のないカクテル",a=load();a.push({name:n,rows:M.map(r=>[I[r.i][0],r.ml])});msg=save(a)?"「"+n+"」を保存しました。レシピタブで見られます。":"この環境では保存できませんでした。";make()};
    $("#clr").onclick=()=>{M=[];name="";msg="";make()}}
}
function rec(){
  const mine=load();
  const card=(n,d,rows,extra,k,more)=>{const c=calc(rows);return`<div class="box item"><div><h3>${n}</h3><div class="sub">${d||""}${d?"・":""}度数 ${c.abv.toFixed(1)}%・${rows.map(r=>I[r.i][0]+" "+r.ml+"ml").join("、")}</div><div class="sub">作り方：${advLabel(rows)}</div><div class="meters" style="margin-top:6px">${AX.map((a,j)=>meter(a,c.tp[j])).join("")}</div>${more||""}</div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn" data-l="${extra}${k}">この味を試す</button>${extra==="u"?`<button class="btn ghost" data-x="${k}">削除</button>`:""}</div></div>`};
  view.innerHTML=`<h2>マイレシピ</h2>${mine.length?mine.map((m,k)=>card(m.name,"",m.rows.map(r=>({i:idx(r[0]),ml:r[1]})).filter(r=>r.i>=0),"u",k)).join(""):`<p class="empty">保存したカクテルはまだありません。「つくる」で作って保存しましょう。</p>`}
  <h2 style="margin-top:20px">定番レシピ</h2>${PRE.map((p,k)=>card(p.name,p.desc,p.rows,"p",k,moreFor(p.name))).join("")}
  <h2 style="margin-top:20px">ジンのカクテル</h2>${GX.map((c,k)=>xcard(c,"g",k)).join("")}
  <h2 style="margin-top:20px">ウイスキーのカクテル</h2>${WX.map((c,k)=>xcard(c,"w",k)).join("")}`;
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const t=b.dataset.l[0],k=+b.dataset.l.slice(1);
    if(t==="p"){M=PRE[k].rows.map(r=>({...r}));name=PRE[k].name}else if(t==="g"||t==="w"){const c=(t==="g"?GX:WX)[k];M=c[6].map(r=>({i:idx(r[0]),ml:r[1]}));name=c[0]}else{const m=mine[k];M=m.rows.map(r=>({i:idx(r[0]),ml:r[1]})).filter(r=>r.i>=0);name=m.name}
    tab="make";msg="読み込みました。量を変えて自分好みに。";render()});
  document.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{mine.splice(+b.dataset.x,1);save(mine);rec()});
}
render();
