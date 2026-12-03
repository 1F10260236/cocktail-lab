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
function tabs(){
  $("#tabs").innerHTML=[["lib","お酒図鑑"],["bot","マイボトル"],["make","つくる"],["rec","レシピ"]].map(t=>`<button class="tab" role="tab" aria-selected="${tab===t[0]}" data-t="${t[0]}">${t[1]}</button>`).join("");
  document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{tab=b.dataset.t;msg="";render()});
}
function render(){tabs();tab==="lib"?lib():tab==="bot"?bot():tab==="make"?make():rec()}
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
function lib(){
  const ks=["すべて","ベース酒","リキュール","割り材"];
  view.innerHTML=gForm()+`<div class="row">${ks.map(k=>`<button class="chip" aria-pressed="${k===kind}" data-k="${k}">${k}</button>`).join("")}</div>`+
  I.map((x,i)=>({x,i})).filter(o=>kind==="すべて"||o.x[1]===kind).map(({x,i})=>`<div class="box item">${pic(i,"thumb")}<div><h3>${x[0]}</h3><div class="sub">${x[1]}・${x[2]?"度数 "+x[2]+"%":"ノンアルコール"}</div><p>${x[7]}</p>${B.some(b=>b.cat===x[0])?`<div class="sub" style="margin-bottom:6px">マイボトル ${B.filter(b=>b.cat===x[0]).length}本</div>`:""}<div class="meters">${meter("甘",x[4])}${meter("酸",x[5])}${meter("苦",x[6])}</div></div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn" data-a="${i}">入れてみる</button><button class="btn ghost" data-bt="${i}">ボトル登録</button>${x[8]?`<button class="btn ghost" data-le="${i}">編集</button><button class="btn ghost" data-ld="${i}">${delLid===x[8]?"もう一度押して削除":"削除"}</button>`:""}</div></div>`).join("");
  document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{kind=b.dataset.k;msg="";lib()});
  document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{add(+b.dataset.a);tab="make";msg="材料に追加しました。";render()});
  document.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{F={...blank(),cat:I[+b.dataset.bt][0]};tab="bot";msg="";render()});
  gBind();
}
function reco(){
  const sc=PRE.map(p=>{const c=calc(p.rows);const d=Math.sqrt(c.tp.reduce((s,v,k)=>s+(v-T[k])**2,0));return{p,m:Math.max(0,Math.round(100-d*20))}}).sort((a,b)=>b.m-a.m).slice(0,3);
  $("#reco").innerHTML=sc.map((o,k)=>`<button data-p="${PRE.indexOf(o.p)}"><b>${o.p.name}</b> <span class="sub">一致度 ${o.m}%・${o.p.desc}</span></button>`).join("");
  document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{M=PRE[+b.dataset.p].rows.map(r=>({...r}));name=PRE[+b.dataset.p].name;msg="レシピを読み込みました。量を変えて自分好みに。";make()});
}
function make(){
  const c=calc(M),ref=Math.max(c.t,150);
  view.innerHTML=`<div class="box"><h2>好みから探す</h2>
  ${AX.map((a,k)=>`<label class="sl">${a}<input type="range" min="0" max="5" step="0.5" value="${T[k]}" data-s="${k}" aria-label="${a}"><span id="sv${k}">${T[k]}</span></label>`).join("")}
  <div class="reco" id="reco"></div></div>
  <div class="box"><h2>あなたのカクテル</h2>
  ${M.length?`<div class="build"><div class="glass" aria-label="グラスの中身">${M.map(r=>`<div title="${I[r.i][0]}" style="height:${r.ml/ref*100}%;background:${I[r.i][3]}"></div>`).join("")}</div>
  <div class="rows">${M.map((r,k)=>`<div class="r">${pic(r.i,"thumb-s")}<span class="n">${I[r.i][0]}</span><button class="st" data-m="${k}" aria-label="減らす">−</button><span class="ml">${r.ml}ml</span><button class="st" data-p="${k}" aria-label="増やす">＋</button><button class="x" data-d="${k}" aria-label="削除">×</button></div>`).join("")}</div></div>
  <div class="stats"><div><div class="big">${c.abv.toFixed(1)}%</div><div class="sub">度数の目安（氷で約20%薄まる想定）</div></div>
  <div><div class="big">${c.g.toFixed(0)}g</div><div class="sub">純アルコール量・合計 ${c.t}ml</div></div></div>
  <div class="meters" style="margin-top:12px;gap:16px;font-size:14px">${AX.map((a,k)=>meter(a,c.tp[k])).join("")}</div>
  <p class="note">厚生労働省が示す節度ある飲酒量は、1日あたり純アルコール約20gです。</p>`:`<p class="empty">まだ材料がありません。下から追加するか、「好みから探す」を使ってみましょう。</p>`}
  <div class="row" style="margin-top:14px"><select id="sel" aria-label="材料">${["ベース酒","リキュール","割り材"].map(k=>`<optgroup label="${k}">${I.map((x,i)=>x[1]===k?`<option value="${i}">${x[0]}</option>`:"").join("")}</optgroup>`).join("")}</select><button class="btn ghost" id="addb">材料を追加</button></div>
  ${M.length?`<div class="row"><input type="text" id="nm" placeholder="カクテルの名前" value="${name}" maxlength="20" aria-label="名前"><button class="btn" id="sv">レシピに保存</button><button class="btn ghost" id="clr">空にする</button></div>`:""}
  <p class="msg" role="status">${msg}</p></div>`;
  reco();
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
  const card=(n,d,rows,extra,k)=>{const c=calc(rows);return`<div class="box item"><div><h3>${n}</h3><div class="sub">${d||""}${d?"・":""}度数 ${c.abv.toFixed(1)}%・${rows.map(r=>I[r.i][0]+" "+r.ml+"ml").join("、")}</div><div class="meters" style="margin-top:6px">${AX.map((a,j)=>meter(a,c.tp[j])).join("")}</div></div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn" data-l="${extra}${k}">この味を試す</button>${extra==="u"?`<button class="btn ghost" data-x="${k}">削除</button>`:""}</div></div>`};
  view.innerHTML=`<h2>マイレシピ</h2>${mine.length?mine.map((m,k)=>card(m.name,"",m.rows.map(r=>({i:idx(r[0]),ml:r[1]})).filter(r=>r.i>=0),"u",k)).join(""):`<p class="empty">保存したカクテルはまだありません。「つくる」で作って保存しましょう。</p>`}
  <h2 style="margin-top:20px">定番レシピ</h2>${PRE.map((p,k)=>card(p.name,p.desc,p.rows,"p",k)).join("")}`;
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const t=b.dataset.l[0],k=+b.dataset.l.slice(1);
    if(t==="p"){M=PRE[k].rows.map(r=>({...r}));name=PRE[k].name}else{const m=mine[k];M=m.rows.map(r=>({i:idx(r[0]),ml:r[1]})).filter(r=>r.i>=0);name=m.name}
    tab="make";msg="読み込みました。量を変えて自分好みに。";render()});
  document.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{mine.splice(+b.dataset.x,1);save(mine);rec()});
}
render();
