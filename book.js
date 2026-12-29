// ======== The Daily Hebrew Book: explanations + exercises, chapter by chapter ========
// Uses the app's own data (verbs, word lists), dictionary (hw), vowels, transliteration and audio clips.
// Each student's work is kept per exercise: done, right on the first try, the wrong answers picked, and a flag.

/* ---------- styles ---------- */
(function(){
const css=`
body.bkm main{max-width:1260px}
.bk{font-family:"Calibri Light",Calibri,"Segoe UI",system-ui,sans-serif;font-weight:300;font-size:1rem;line-height:1.55;
 --bkend:#b8481f;--bkgold:#b8873b;--bkgs:#f6ecd9;--bkrb:linear-gradient(135deg,#fff8ea,#fdf2dc);--bkrl:#ecd7ad;--bkrf:#3a3223;--bkhero:radial-gradient(1200px 420px at 82% -10%,#7d9479 0%,#56684f 55%,#3f4d3a 100%);--bkwhy:#eef1ea;--bkwf:#34402f}
:root[data-theme="dark"] .bk{--bkend:#ff9d6e;--bkgold:#d9b06a;--bkgs:#3a321f;--bkrb:linear-gradient(135deg,#332b18,#2c2616);--bkrl:#5a4a26;--bkrf:#f0e6cf;--bkhero:radial-gradient(1200px 420px at 82% -10%,#4d5f49 0%,#33402f 55%,#262f23 100%);--bkwhy:#2a302a;--bkwf:#d7e0d2}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .bk{--bkend:#ff9d6e;--bkgold:#d9b06a;--bkgs:#3a321f;--bkrb:linear-gradient(135deg,#332b18,#2c2616);--bkrl:#5a4a26;--bkrf:#f0e6cf;--bkhero:radial-gradient(1200px 420px at 82% -10%,#4d5f49 0%,#33402f 55%,#262f23 100%);--bkwhy:#2a302a;--bkwf:#d7e0d2}}
.bk b,.bk strong{font-weight:600}
.bk p,.bk li,.bk .bqw,.bk .bklead{text-wrap:pretty}
.bk h2,.bk h3,.bk h4{text-wrap:balance;font-weight:400;margin:0;letter-spacing:0;color:var(--fg)}
.bkw{display:grid;grid-template-columns:270px minmax(0,1fr);gap:26px;align-items:start}
.bkw.noside{grid-template-columns:minmax(0,1fr)}
.bkw.noside .bks{display:none}
.bks{position:sticky;top:70px;max-height:calc(100vh - 86px);overflow:auto;background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:10px;box-shadow:var(--sh);scrollbar-width:thin}
.bks button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left;width:100%;border-radius:10px}
.bksh{display:flex;align-items:center;justify-content:space-between;padding:4px 6px 8px}
.bksh b{font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:600}
.bks .bkhide{width:auto;font-size:.78rem;color:var(--mut);padding:4px 8px;border:1px solid var(--bd)}
.bks .bktop{display:flex;align-items:center;gap:8px;padding:8px 10px;font-weight:400}
.bks .bktop.on,.bks .bkci.on{background:var(--ac);color:var(--acfg)}
.bks .bktop:hover,.bks .bkci:hover,.bks .bkgh:hover{background:var(--chip)}
.bks .bktop.on:hover,.bks .bkci.on:hover{background:var(--ac)}
.bks .bktop i{font-style:normal;margin-left:auto;font-size:.78rem;background:var(--nobg);color:var(--no);border-radius:99px;padding:0 8px;font-weight:600}
.bks .bkgh{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;margin-top:12px;font-size:.84rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ac);font-weight:700;background:color-mix(in srgb,var(--ac) 10%,var(--card));border:1px solid color-mix(in srgb,var(--ac) 38%,var(--bd))!important;border-radius:12px!important;font-weight:700}
.bkgh::after{content:"▾";font-size:.8rem;transition:transform .15s}
.bkgh[aria-expanded=false]::after{transform:rotate(-90deg)}
.bkgh[aria-expanded=false]+.bkgl{display:none}
.bkci{display:flex;align-items:baseline;gap:8px;padding:7px 10px;font-size:.93rem;line-height:1.3;border:1px solid var(--bd)!important;border-radius:10px!important;background:var(--card);margin:5px 0}
.bkgl{padding:2px 0 4px 10px}
.bkci{flex-wrap:wrap}.bkci>span{flex:1;min-width:0;display:flex;gap:8px;align-items:baseline}.bkci .bksm{flex:0 0 100%;display:block;height:4px;border-radius:9px;background:var(--bd);overflow:hidden;margin:5px 0 1px}.bkci .bksm i{display:block;height:100%;background:linear-gradient(90deg,var(--bkgold),var(--ok))}.bkci.on .bksm{background:rgba(255,255,255,.25)}.bkci.on .bksm i{background:#fff}
.bkci small{font-size:.72rem;color:var(--mut);white-space:nowrap}
.bkci.on small{color:inherit;opacity:.85}
.bkci.full small{color:var(--ok);font-weight:600}
.bkci.on.full small{color:inherit}
.bkdelta{color:var(--bkend);font-weight:700}.bkdeltal{margin:6px 0 4px;font-size:.85rem;color:var(--mut)}
.bkcr{position:relative}
.bks.bkst{background:none;border:0;box-shadow:none;padding:0 10px 12px 26px;margin-left:-26px;margin-right:-10px}
.bks.bkst .bksin{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:10px;box-shadow:var(--sh)}
@media (max-width:900px){.bks.bkst{margin:0;padding:10px 10px 10px 36px;background:var(--card);box-shadow:0 0 60px rgba(0,0,0,.35)}.bks.bkst .bksin{border:0;box-shadow:none;padding:0;background:none}}
.bks .bkdn{position:absolute;left:-33px;top:50%;transform:translateY(-50%);width:16px;height:16px;padding:0;border-radius:50%;border:1.5px solid var(--bd);background:var(--card);display:grid;place-items:center;font-size:.6rem;line-height:1;color:#fff}
.bks .bkdn:hover{border-color:var(--ok)}.bks .bkdn.on{background:var(--ok);border-color:var(--ok)}.bks .bkdn.nostu{border-color:var(--no);color:var(--no)}
.bkm2{min-width:0}
.bkbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 14px}
.bkbar .bkgrow{flex:1}
.bkbtn{font:inherit;font-size:.86rem;font-weight:400;border-radius:999px;padding:6px 15px;cursor:pointer;border:1px solid var(--ac);background:var(--ac);color:var(--acfg);line-height:1.3}
.bkbtn.gh{background:transparent;color:var(--ac)}
.bkbtn.sm{font-size:.78rem;padding:4px 11px}
.bkbtn:disabled{opacity:.4;cursor:default}
.bkhero{background:var(--bkhero);color:#fff;border-radius:22px;padding:34px 30px 36px;position:relative;overflow:hidden;margin-bottom:8px}
.bkhero .bkdeco{position:absolute;right:-20px;bottom:-70px;font:400 250px/1 "Frank Ruhl Libre",serif;color:rgba(255,255,255,.06);direction:rtl;pointer-events:none;white-space:nowrap}
.bkhero .bkbig{font:500 clamp(38px,7vw,70px)/1.05 "Frank Ruhl Libre","Noto Sans Hebrew",serif;direction:rtl;color:#f3e6c9;margin-bottom:12px;position:relative}
.bkhero h2{font-size:clamp(1.35rem,3.2vw,1.8rem);color:#fff;position:relative}
.bkhero p{max-width:600px;color:#e2e9dd;margin:8px 0 0;position:relative}
.bkhero .bktip{display:inline-flex;gap:8px;align-items:center;margin-top:16px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);padding:6px 14px;border-radius:999px;font-size:.82rem;color:#f2f6ef;position:relative}
.bkhero .bkkick{font-size:.76rem;letter-spacing:.1em;text-transform:uppercase;color:#d5e0cf;margin-bottom:10px;position:relative}
.bksec{margin-top:40px}
.bksh2{display:flex;align-items:baseline;gap:14px;margin-bottom:4px}
.bknum{font:400 2.2rem/1 "Frank Ruhl Libre",serif;color:var(--bkgold)}
.bksh2 h3{font-size:1.45rem}
.bklead{color:var(--mut);margin:2px 0 16px}
.bkcard{background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:20px;box-shadow:var(--sh)}
.bk .bkp{margin:0 0 12px}
.bk .bkp:last-child{margin-bottom:0}
.bkgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin:0 0 16px}
.bktbl h4{font-size:1.02rem;margin-bottom:8px;color:var(--ac);font-weight:600}
.bktbl table{width:100%;border-collapse:collapse}
.bktbl td{padding:5px 8px;border-bottom:1px solid var(--bd);vertical-align:middle}
.bktbl tr:last-child td{border-bottom:0}
.bktbl td.h{direction:rtl;text-align:right;font:600 1.18rem/1.5 Assistant,Heebo,"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif;white-space:nowrap}
.bktbl td.h.wr{white-space:normal}
@media(max-width:640px){.bktbl td.h{white-space:normal}}
.bktbl table.bknmt{table-layout:fixed}.bktbl .bknmt td{padding-left:3px;padding-right:3px}.bktbl .bknmt td:first-child{width:2.4em}
.bqt>div,.bkabh span,.bkql,.bklt{text-wrap:balance}
.bktbl td.pr{direction:rtl;text-align:right;color:var(--mut);font:400 1rem Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;white-space:nowrap}
.bktbl td.t{color:var(--mut);font-size:.85rem;font-style:italic}
.bktbl td.e{font-size:.9rem}.bktbl td.e small{display:block;font-size:.78rem;color:var(--mut)}
body.notr .bktbl td.t{display:none}
.bkrule{margin:0 0 16px;background:var(--bkrb);border:1px solid var(--bkrl);border-radius:18px;padding:20px;color:var(--bkrf)}
.bkrule h4{font-size:1.25rem;margin:2px 0 10px;color:var(--bkrf)}
.bktag{display:inline-block;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bkgold);font-weight:600}
.bkpills{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin:0 0 14px;max-width:620px}
.bk .hw.bkhw>span,.bk b.bkhl{color:var(--bkgold)}.bk .hw.bkhw{background:var(--bkgs)}
.bk .bku{cursor:default;margin:0 2px}.bk .bku:hover{background:none}.bksep{color:var(--bkgold);margin:0 8px;font-weight:400;vertical-align:top}
.bkmore{margin:0 0 16px;border:1px dashed var(--bd);border-radius:16px;padding:0 18px;background:color-mix(in srgb,var(--card) 60%,transparent)}
.bkmore summary{cursor:pointer;padding:13px 0;list-style:none;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.bkmore summary::-webkit-details-marker{display:none}
.bkmore summary::after{content:"▾";margin-left:auto;color:var(--mut)}
.bkmore[open] summary::after{transform:rotate(180deg)}
.bkmore summary b{font-weight:400;font-size:1.05rem}
.bkmb{padding:2px 0 14px}
.bkrule .bkpt{padding:14px 0 4px;border-top:1px dashed var(--bkrl)}.bkrule .bkpt:first-of-type{border-top:0;padding-top:4px}
.bkaen{margin:12px 0 4px;display:flex;flex-direction:column;gap:2px}.bkaent{font-size:1.15rem;color:var(--fg)}
.bkgoals{padding:16px 18px}.bkgoals.pre{background:var(--bkrb,var(--card))}.bkgoh{display:flex;align-items:center;gap:10px}.bkgoh small{margin-left:auto;color:var(--mut);font-weight:600}.bkgon{margin:6px 0 10px;color:var(--mut)}
.bkgol{display:grid;gap:8px}.bkgo{display:flex;align-items:flex-start;gap:12px;text-align:left;font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--bkrl,var(--bd));border-radius:12px;padding:10px 14px}button.bkgo{cursor:pointer}.bkgo i{flex:none;display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;border:2px solid var(--bkrl,var(--bd));font-style:normal;font-weight:700;color:#fff;font-size:.85rem}.bkgoals.pre .bkgo i{border:0;color:var(--bkgold,var(--ac));font-size:1.2rem;width:14px}.bkgo.on{border-color:var(--ac);background:rgba(90,120,90,.08)}.bkgo.on i{background:var(--ac);border-color:var(--ac)}
.bkgoalsh{padding:14px 16px;margin:0 0 16px}.bkgrs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}.bkgr{display:flex;flex-direction:column;align-items:flex-start;gap:4px;font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--bkrl,var(--bd));border-radius:12px;padding:8px 12px;cursor:pointer;text-align:left}.bkgr span:first-child{font-weight:700}.bkgr small{color:var(--mut)}.bkgrd{display:flex;gap:4px}.bkgrd i{width:10px;height:10px;border-radius:50%;background:var(--bkrl,var(--bd))}.bkgrd i.on{background:var(--ac)}.bkgr.full{border-color:var(--ac)}
.bkreal{padding:14px 16px}.bkreal .bkrle{display:none;color:var(--mut);font-style:italic}.bkreal.en .bkrle{display:block}.bkrlchat{display:flex;flex-direction:column;gap:8px;background:linear-gradient(180deg,rgba(120,150,110,.10),rgba(120,150,110,.04));border-radius:16px;padding:14px 12px;margin-top:10px}
.bkrlm{align-self:flex-end;max-width:82%;background:var(--card);border:1px solid var(--bkrl,var(--bd));border-radius:16px 16px 4px 16px;padding:6px 12px 7px;box-shadow:0 1px 1px rgba(0,0,0,.05)}.bkrlm.b{align-self:flex-start;background:#e3f3d6;border-color:#cfe6bd;border-radius:16px 16px 16px 4px}:root[data-theme=dark] .bkrlm.b{background:#2f4128;border-color:#3d5434}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .bkrlm.b{background:#2f4128;border-color:#3d5434}}
.bknw{white-space:nowrap}.bkreal .bkrow,.bkwuhe .bkrow{display:flex;align-items:center;gap:8px;direction:rtl}.bkrlchat .bkrow{justify-content:flex-start}.bkreal .bkrow .bkhe{min-width:0}.bkrlchat .bkrow .bkhe,.bkrlpaper.note .bkrow .bkhe{flex:1;text-align:start}
.bkrlw{display:block;font-size:.75rem;font-weight:700;color:var(--bkgold,var(--ac));text-align:right}.bkrlpaper{margin:10px auto 0;max-width:460px;text-align:center;border-radius:6px;padding:20px 18px 16px;background:#fffdf4;border:1px solid #e9dfc2;box-shadow:0 2px 8px rgba(80,60,20,.10);color:#2b2a26}.bkrlpaper .bkrow{justify-content:center}.bkrlpaper.sign{border-top:6px solid var(--bkgold,#c58a12)}.bkrlpaper.note{background:#fff7c2;border-color:#efe08a;transform:rotate(-.6deg);text-align:right}.bkrlpaper.note .bkrow{justify-content:flex-end}.bkrlpaper.menu{background:#2e3b30;color:#f3efe2;border:0}.bkrlpaper.menu .hwt,.bkrlpaper.menu .bkrle{color:#cfd8c8}
.bkrlhd{font-size:1.25rem;font-weight:700;border-bottom:1px dashed rgba(0,0,0,.18);padding-bottom:8px;margin-bottom:8px}.bkrlpaper.menu .bkrlhd{border-color:rgba(255,255,255,.25)}.bkrll{padding:5px 0}
#bkwu{position:fixed;inset:0;z-index:70;background:rgba(20,22,18,.55);display:grid;place-items:center;padding:16px}.bkwub{width:min(520px,100%);background:var(--card,#fff);color:var(--fg);border-radius:20px;box-shadow:0 20px 50px rgba(0,0,0,.3);overflow:hidden}.bkwuh{display:flex;align-items:center;gap:12px;padding:14px 18px 10px}.bkwuh span{margin-left:auto;color:var(--mut);font-weight:600}.bkwux{border:0;background:none;font-size:1.1rem;cursor:pointer;color:var(--mut)}
.bkwubar{height:5px;background:var(--bd);margin:0 18px;border-radius:9px;overflow:hidden}.bkwubar i{display:block;height:100%;background:var(--ac);transition:width .3s}.bkwuc{padding:26px 22px 14px;text-align:center;min-height:200px;display:flex;flex-direction:column;align-items:center;gap:12px}.bkwul{color:var(--mut);text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;font-weight:700}.bkwuen{font-size:1.45rem;font-weight:600;line-height:1.3}.bkwuhe .bkhe{font-size:1.6rem}.bkwuhe .bkrow{justify-content:center}.bkwutr{display:block;color:var(--mut);margin-top:4px}
.bkles{margin-top:30px;padding-top:22px;border-top:1px solid var(--bd)}.bkles.new{border-top:0;padding-top:4px}.bklesh{display:flex;gap:12px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap}.bklesh h3{margin:4px 0 0;font-size:1.3rem}
.bkwug{background:none;border:0;padding:0;color:inherit;text-decoration:underline dotted;cursor:pointer;font:inherit}.bkwuok{width:54px;height:54px;border-radius:50%;background:var(--ac);color:#fff;display:grid;place-items:center;font-size:1.6rem}.bkwunav{display:flex;justify-content:space-between;padding:6px 18px 18px}
.wroot{margin-top:10px;padding-top:10px;border-top:1px solid var(--bd)}.wrh b{font-size:1.1rem}.wrh span{color:var(--mut)}.wrs{font-size:.8rem;color:var(--mut);margin:4px 0}.wrf{display:flex;flex-wrap:wrap;gap:6px}.wrw{display:inline-flex;flex-direction:column;align-items:center;background:var(--bg);border-radius:10px;padding:4px 10px}.wrw small{font-size:.75rem;color:var(--mut)}
.bkfxn{display:flex;align-items:center;gap:8px;color:var(--mut);font-size:.85rem;margin:0 0 14px}.bkfxn i{width:9px;height:9px;border-radius:50%;background:#d9534f}.bkfx{position:absolute;top:6px;left:-20px;width:13px;height:13px;padding:0;border-radius:50%;border:1.5px solid rgba(120,110,90,.35);background:transparent;cursor:pointer;opacity:.55;z-index:2}.bkfx:hover{opacity:1;border-color:#c0392b}.bkfx.on{opacity:1;background:#d9534f;border-color:#d9534f;box-shadow:0 0 0 3px rgba(217,83,79,.18)}@media (max-width:700px){.bkfx{left:auto;right:-6px;top:-6px}}
.bkpg{max-width:540px;margin:4px 0 18px;display:grid;gap:10px}.bkpgk{display:grid;grid-template-columns:1fr 1fr;direction:rtl;font-size:.7rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--mut);text-align:center;padding:0 12px}
.bkpgb{border:1px solid var(--bkrl,var(--bd));border-radius:16px;background:var(--card);padding:8px 12px 12px}.bkpgl{text-align:center;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--bkgold,var(--ac));margin:0 0 6px}
.bkpgg{display:grid;grid-template-columns:1fr 1fr;gap:8px;direction:rtl}.bkpgc{direction:ltr;display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;border-radius:12px;padding:6px 8px 7px;background:var(--bg);min-width:0}.bkpgc.one{grid-column:1/-1;justify-self:center;width:calc(50% - 4px)}
.bkpgh .hwt{display:none}.bktblp .bkpg{margin:6px auto 4px}.sh-b .bkpg{margin:4px auto 10px}.bkpgp{font-size:.78rem;color:var(--mut);font-weight:600}.bkpgh{font-size:1.3rem;font-weight:600;line-height:1.3}.bkpgh .hw{font-size:inherit}.bkpgt{color:var(--mut);font-size:.86rem}.bkpgm{font-style:italic;font-size:.86rem;color:var(--fg)}
.bkchips{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 14px}.bkchip{display:inline-flex;flex-direction:column;align-items:center;gap:1px;background:var(--card);border:1px solid var(--bkrl);border-radius:14px;padding:8px 14px 7px;min-width:84px}.bkchh{font-size:1.35rem;font-weight:600;line-height:1.2}.bkchh .hw.hwi>span{font-size:1em}.bkcht{color:var(--mut);font-size:.82rem;font-weight:400;font-family:inherit}.bkchg{color:var(--fg);font-size:.82rem;font-weight:400;font-family:inherit;font-style:italic;opacity:.85;text-align:center;max-width:180px}
.bkmean{font-weight:700;background:rgba(197,138,18,.17);border-radius:5px;padding:0 4px;color:var(--fg);font-style:normal}.bknwr{white-space:nowrap}.bkinl{white-space:nowrap}.bkinh{font-size:1.12em;font-weight:600}.bkinh .hw.hwi>span{font-size:1em}.bkint{color:var(--mut);font-size:.82em}
.bkabln{margin:0 0 6px;line-height:1.55}.bkabln:last-child{margin:0}
.bkpt .bkp{line-height:1.65;margin:0 0 12px;max-width:640px}
.bk .hw.hwi{display:inline-flex;flex-direction:row;direction:ltr;align-items:baseline;gap:.3em;vertical-align:baseline;padding:0 2px;margin:0}
.bk .hw.hwi>span{font-size:1.12em;font-weight:600}.bk .hw.hwi .hwt{font-size:.8em;color:var(--mut);margin:0}
.bk .hw.hwi.nw .hwt{margin-top:0}
.bkexs{margin:2px 0 14px}.bkexs .bkhe{font-size:1.3rem}.bkexs .bkpill{padding:10px 14px}.bkexs .bkpill small{font-size:.92rem;margin-top:2px}
.bkpill{background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:8px 14px;color:var(--fg)}
.bkrule .bkpill{border-color:var(--bkrl)}
.bkpill small{display:block;font-size:.82rem;color:var(--mut)}
.bkpill .bkrow{display:flex;align-items:center;justify-content:space-between;gap:8px;direction:rtl}
.bkhe{direction:rtl;unicode-bidi:isolate;font:600 1.25rem/1.6 Assistant,Heebo,"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif}
.bkin{font:600 1.08em/1.3 Assistant,Heebo,"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif;unicode-bidi:isolate}
.bkin .hw{border-radius:6px 6px 0 0}
.bk .hw .hwt{font-family:"Calibri Light",Calibri,system-ui,sans-serif;font-weight:400}
.bkbig{font:600 2.3rem/1.3 Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;direction:rtl;text-align:center;margin:2px 0 8px}
.bkex{display:grid;gap:14px}
.bq{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:14px 16px 13px;position:relative;transition:border-color .3s;scroll-margin-top:90px}
.bq.done{border-color:color-mix(in srgb,var(--ok) 45%,var(--bd))}
.bq.miss{border-color:color-mix(in srgb,var(--no) 45%,var(--bd))}
.bq.flag{box-shadow:inset 4px 0 0 var(--bkgold)}
.bq.here{outline:2px solid var(--bkgold);outline-offset:2px}
.bqt{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.bqe{font-size:.98rem;color:var(--mut)}
.bqe.big{color:var(--fg);font-size:1.06rem}
.bqn{font-size:.78rem;color:var(--mut);opacity:.75;margin-right:4px}
.bqtools{display:flex;gap:4px;align-items:center;flex:0 0 auto}
.bqtools .aub{width:32px;height:32px}.bqtools .aub svg{width:16px;height:16px}
.bqi{border:0;background:none;cursor:pointer;color:var(--mut);font-size:.95rem;width:30px;height:30px;border-radius:50%;line-height:1;opacity:.55}
.bqi:hover{background:var(--chip);opacity:1}
.bqi.on{color:var(--bkgold);opacity:1}
.bql{margin:4px 0 6px}
.bql.full{background:var(--okbg);border-radius:10px;padding:2px 10px}
.bkblank{display:inline-block;min-width:78px;border-bottom:2px solid var(--ac);margin:0 5px;height:1.3em;vertical-align:baseline}
.bqc{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.bqc[dir=rtl]{justify-content:flex-start}
.bk .bkchip{display:inline-flex;flex-direction:column;align-items:center;font:600 1.12rem/1.3 Assistant,Heebo,"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif;border:1px solid var(--bd);background:var(--card);color:var(--fg);padding:5px 15px;border-radius:12px;cursor:pointer;transition:background .15s,border-color .15s;margin:0;vertical-align:top}
.bk .bkchip.en{font:400 .95rem/1.35 "Calibri Light",Calibri,system-ui,sans-serif;text-align:left;align-items:flex-start}
.bk .bkchip:hover{border-color:var(--ac);background:var(--chip)}
.bk .bkchip.bad{background:var(--nobg);border-color:color-mix(in srgb,var(--no) 50%,var(--bd));color:var(--no)}
.bk .bkchip.shake{animation:bkshake .35s}
.bk .bkchip.good{background:var(--okbg);border-color:color-mix(in srgb,var(--ok) 55%,var(--bd));color:var(--ok)}
.bk .bkchip:disabled{cursor:default;opacity:.5}
.bk .bkchip.good:disabled,.bk .bkchip.bad:disabled{opacity:1}
@keyframes bkshake{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}
.bqw{margin-top:10px;font-size:.9rem;padding:9px 13px;border-radius:12px;background:var(--bkwhy);color:var(--bkwf)}
.bqw.bad{background:var(--nobg);color:var(--no)}
.bqw .bkin{font-size:1.02em}
.bqf{margin-top:8px;font-size:.92rem;color:var(--mut)}
.bkline{min-height:54px;direction:rtl;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px;border:2px dashed var(--bd);border-radius:14px;margin:10px 0;background:color-mix(in srgb,var(--bg) 60%,var(--card))}
.bkline.ok{border-style:solid;border-color:color-mix(in srgb,var(--ok) 50%,var(--bd));background:var(--okbg);display:block;padding:4px 12px}
.bkline.bad{border-color:color-mix(in srgb,var(--no) 50%,var(--bd));background:var(--nobg)}
.bkline:empty::before{content:"tap the words below ↓";direction:ltr;color:var(--mut);font-size:.85rem;margin:auto;opacity:.8}
.bktiles{display:flex;flex-wrap:wrap;gap:8px;direction:rtl}
.bk .bktile{display:inline-flex;flex-direction:column;align-items:center;font:600 1.1rem/1.25 Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;border:1px solid var(--bd);background:var(--card);color:var(--fg);border-radius:12px;padding:6px 12px 4px;margin:0;cursor:pointer;text-align:center;transition:transform .12s,box-shadow .12s}
.bktile small.bkg{display:block;font:300 .68rem/1.3 "Calibri Light",Calibri,system-ui,sans-serif;color:var(--mut);direction:ltr;max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bktile:hover{transform:translateY(-2px);box-shadow:0 6px 14px -8px rgba(0,0,0,.3)}
.bktile.used{visibility:hidden}
.bkbtns{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.bkflip .bkans{margin-top:8px;padding-top:8px;border-top:1px dashed var(--bd);animation:bkfade .35s}
@keyframes bkfade{from{opacity:0;transform:translateY(4px)}to{opacity:1}}
.bklab{font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bkgold);font-weight:600}
.bkend{margin-top:44px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.bkend .bkbtn{font-size:.92rem;padding:9px 18px}
.bkprog{display:flex;align-items:center;gap:10px;font-size:.86rem;color:var(--ac);font-weight:400}
.bkmeter{width:120px;height:7px;border-radius:9px;background:var(--bd);overflow:hidden;display:inline-block}
.bkmeter i{display:block;height:100%;background:linear-gradient(90deg,var(--bkgold),var(--ok));transition:width .5s}
.bkleft{background:var(--card);border:1px solid var(--bd);border-radius:20px;padding:22px 24px;box-shadow:var(--sh);margin:16px 0}
.bkleft h3{font-size:1.3rem;margin:4px 0 6px}
.bkleft .bkwhere{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.bkleft .bkbtn{font-size:.95rem;padding:10px 22px}
.bkdays{margin:14px 0 0;padding:12px 0 0;border-top:1px solid var(--bd);display:grid;gap:8px}
.bkbw{border:1px solid var(--bd);border-radius:12px;padding:10px 12px;background:var(--card,#fff)}.bkbw summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}.bkbw summary span{color:var(--mut);font-size:.9rem}.bkbw ul{margin:4px 0 8px;padding-left:20px}.bkbw li{margin:2px 0}.bkbw li small{color:var(--mut)}.bkbwd{display:grid;gap:4px;margin:8px 0}
.bkday{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;font-size:.92rem}
.bkday b{min-width:92px}
.bkday .bkmi{color:var(--no)}
.bkday .bkles{font-size:.68rem;letter-spacing:.06em;text-transform:uppercase;background:var(--bkgs);color:var(--bkgold);border-radius:99px;padding:1px 9px;font-weight:600}
.bklast h3 small{font-size:.9rem;color:var(--mut);font-weight:400}
.bklcs{display:grid;gap:10px;margin:12px 0 4px}
.bklc{border:1px solid var(--bd);border-radius:14px;padding:12px 14px;background:var(--bkgs)}
.bklct{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
.bklct span{font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;color:var(--bkgold);font-weight:600}
.bklct b{font-size:1.02rem}
.bklc ul{margin:6px 0 0;padding-left:20px;font-size:.93rem;line-height:1.6}
.bklx{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0 0;font-size:.92rem;color:var(--mut)}
.bklstop{margin:14px 0 0;font-size:.92rem;color:var(--mut)}
.bklstop b{color:var(--fg);font-weight:600}
.bklxh{color:var(--mut);font-size:.72rem;letter-spacing:.08em;text-transform:uppercase}
.bkmsl{display:grid;gap:8px;margin-top:12px}
.bkmsr{display:grid;grid-template-columns:minmax(110px,150px) 1fr auto;gap:2px 14px;align-items:center;text-align:left;width:100%;font:inherit;color:inherit;background:var(--bkgs);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;cursor:pointer}
.bkmsr:hover{border-color:var(--bkgold)}
.bkmsn{display:flex;flex-direction:column;grid-row:1/span 2}
.bkmsn small{color:var(--mut);font-size:.85rem}
.bkmsc{grid-column:2;font-size:.93rem;line-height:1.5}
.bkmsc small{color:var(--mut);white-space:nowrap}
.bkmsw{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:12px 0 0;font-size:.9rem;color:var(--mut)}
.bkmsm{grid-column:2;font-size:.85rem;color:var(--mut)}
.bkmsg{grid-column:3;grid-row:1/span 2;color:var(--bkgold);font-size:1.2rem}
@media(max-width:560px){.bkmsr{grid-template-columns:1fr auto}.bkmsn{grid-row:auto}.bkmsn,.bkmsc,.bkmsm{grid-column:1}.bkmsg{grid-column:2;grid-row:1/span 3}}
.bkstu{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--bkgs);border:1px solid var(--bkrl,#ecd7ad);border-radius:14px;padding:10px 14px;margin:0 0 14px;font-size:.92rem}
.bkstu select{font:inherit;padding:6px 10px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--fg);max-width:100%}
.bkstu small{color:var(--mut);flex:1 1 220px}
.bktoc{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin:10px 0 26px}
.bktc{font:inherit;text-align:left;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:14px 16px;cursor:pointer;color:var(--fg);display:flex;flex-direction:column;gap:4px;transition:transform .12s,box-shadow .12s,border-color .12s}
.bktc:hover{transform:translateY(-2px);border-color:var(--ac);box-shadow:0 10px 22px -14px rgba(0,0,0,.35)}
.bktc .bkth{font:600 1.3rem/1.3 Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;direction:rtl;text-align:right;color:var(--bkgold)}
.bktc b{font-weight:600}
.bktc small{color:var(--mut);font-size:.8rem;line-height:1.35}
.bktc .bkmeter{width:100%;height:5px;margin-top:6px}
.bkgt{font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:600;margin:26px 0 0}
.bkrev{display:grid;gap:12px;margin-top:14px}
.bkri{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 16px}
.bkri.fx{opacity:.75}
.bkri .bkrm{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:.78rem;color:var(--mut);margin-bottom:4px}
.bkri .bkrx{color:var(--no)}.bkri .bkrv{color:var(--ok)}
.bkri .bkra{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:.95rem;margin-top:4px}
.bkri .bkra span[dir=rtl]{font:600 1.05rem Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif}
.bkvs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0;max-height:210px;overflow:auto;padding:2px}
.bkvs.all{max-height:none}
.bkv{font:inherit;border:1px solid var(--bd);background:var(--card);color:var(--fg);border-radius:10px;padding:4px 10px;cursor:pointer;display:inline-flex;gap:8px;align-items:baseline;font-size:.82rem}
.bkv b{font:600 1rem Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif}
.bkv.on{background:var(--ac);color:var(--acfg);border-color:var(--ac)}
.bkv.has{border-color:var(--bkgold)}
.bkvf{font:inherit;width:100%;max-width:340px;padding:8px 12px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:var(--fg)}
.bktabs{display:flex;gap:6px;flex-wrap:wrap;margin:18px 0 12px;position:sticky;top:62px;z-index:5;background:var(--bg);padding:8px 0}
.bktab{font:inherit;border:1px solid var(--bd);background:var(--card);color:var(--fg);border-radius:999px;padding:7px 16px;cursor:pointer;font-size:.92rem;display:inline-flex;gap:8px;align-items:baseline}
.bktab span{font:600 .9rem Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;opacity:.8}
.bktab.on{background:var(--ac);color:var(--acfg);border-color:var(--ac)}
.bktab small{font-size:.7rem;opacity:.8}
.bkvh{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:20px 0 0}
.bkvh .bkhe{font-size:1.9rem;color:var(--bkgold);line-height:1.2}
.bknote{font-size:.8rem;color:var(--mut);margin:10px 0 0}
.bkmob{display:none}
.bkstory{max-width:720px;display:grid;gap:12px}
.bkstb{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-bottom:10px;border-bottom:1px dashed var(--bd)}
.bkstp{display:flex;align-items:center;gap:10px;color:var(--mut);font-size:.9rem}.bkstp .auw{margin:0}
.bkstl .bkrow{display:flex;align-items:center;justify-content:space-between;gap:8px;direction:rtl}
.bkstl small{display:none;color:var(--mut);font-size:.86rem}.bkstory.en .bkstl small{display:block}
.bkstl .bkhe{font-size:1.35rem}
.bkmx{display:grid;gap:10px;max-width:720px;margin:0 0 16px}
.bkmxr{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:10px 14px}
.bkmxw{font:600 1.05rem Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;color:var(--no);opacity:.8}.bkmxw s{text-decoration-thickness:1.5px}.bkmxw .bkno{margin-left:8px;text-decoration:none;display:inline-block}
.bkmxc .bkrow{display:flex;align-items:center;justify-content:space-between;gap:8px;direction:rtl}.bkmxc .bkok{color:var(--ok);font-weight:700;margin-left:6px}
.bkmxc small{display:block;font-size:.86rem;color:var(--mut)}.bkmxc small b{color:var(--fg);font-weight:600}
.bkhws{font-size:.82rem;color:var(--mut)}
.bkhwp{background:var(--card);border:1px solid var(--bkrl,#ecd7ad);border-radius:16px;padding:16px 18px;margin:-6px 0 16px}
.bkhwl{display:grid;gap:6px;margin:0 0 12px}.bkhwl label{display:flex;gap:8px;align-items:center;cursor:pointer}
.bkhwp textarea{width:100%;font:inherit;border:1px solid var(--bd);border-radius:12px;padding:8px 12px;background:var(--bg);color:var(--fg)}
.bkgd{margin-top:10px;background:none;border:0;color:inherit;opacity:.9;font:500 .9rem system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}#tourov .gsub{margin:-4px 0 12px;color:var(--mut);font-size:.95rem}
.bkles{margin:0 0 16px}.bkexp{margin:0 0 18px;border:1px solid var(--bd);border-radius:18px;background:var(--card);padding:0}.bkexp>summary{cursor:pointer;list-style:none;padding:14px 20px;font:600 1rem system-ui,sans-serif;display:block}.bkexp>summary::-webkit-details-marker{display:none}.bkexp>summary:before{content:"＋ ";font-weight:400}.bkexp[open]>summary:before{content:"− "}.bkexp>summary small{display:block;margin:2px 0 0 1.25em;font:400 .85rem system-ui,sans-serif;color:var(--mut)}.bkexp>.today,.bkexp>.tdy2{margin:0 14px 14px}
.bkgate{max-width:560px;margin:40px auto;text-align:center;background:var(--card,#fff);border:1px solid var(--line,#e5e2d8);border-radius:20px;padding:30px 26px;box-shadow:var(--sh);font-family:"Calibri Light",Calibri,system-ui,sans-serif}.bkgate h2{margin:10px 0 8px;font-weight:400}.bkgate p{color:var(--mut);margin:0 0 18px;line-height:1.55}.bkhw{background:linear-gradient(135deg,#fff8ea,#fdf2dc);border:1px solid #ecd7ad;border-radius:20px;padding:20px 22px;margin:0 0 18px;color:#3a3223;box-shadow:var(--sh);font-family:"Calibri Light",Calibri,system-ui,sans-serif}
:root[data-theme="dark"] .bkhw{background:linear-gradient(135deg,#332b18,#2c2616);border-color:#5a4a26;color:#f0e6cf}
.bkhw .bktag{color:#b8873b;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;font-weight:600}
.bkhw h3{font-size:1.35rem;font-weight:400;margin:4px 0 10px}
.bkhwq{font-style:italic;margin:0 0 12px}
.bkhws2{display:flex;gap:12px;align-items:flex-start;margin:10px 0}.bkhws2 b{font-weight:600}
.bkhwn{flex:0 0 26px;height:26px;border-radius:50%;background:#b8873b;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:.85rem}
.bkhw .bkbtn{font:inherit;font-size:.86rem;border-radius:999px;padding:6px 15px;cursor:pointer;border:1px solid var(--ac);background:var(--ac);color:var(--acfg)}
.bkhw .bkbtn.gh{background:transparent;color:var(--ac)}.bkhw .bkbtns{display:flex;gap:8px;flex-wrap:wrap}
.bks .bkgh{font-family:Assistant,"Segoe UI",system-ui,sans-serif;font-weight:700;color:color-mix(in srgb,var(--ac) 80%,#000);letter-spacing:.05em}
.bks .bkgh:hover{background:color-mix(in srgb,var(--ac) 18%,var(--card))}
.bks .bkall{margin-top:18px}
.bks .bkci:hover{border-color:color-mix(in srgb,var(--ac) 40%,var(--bd))!important}
.bks .bkci.on{border-color:var(--ac)!important}
.bkab{display:grid;gap:10px;margin:4px 0 18px;max-width:760px}
.bkabc{background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:12px 16px}
.bkabh{display:flex;align-items:center;gap:14px}
.bkabn{font-size:.75rem;color:var(--mut);min-width:1.4em}
.bkabL{font:600 2.4rem/1 Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;color:var(--bkgold);min-width:1.3em;text-align:center;direction:rtl}
.bkabL i{font-style:normal;font-size:.62em;margin-right:8px;opacity:.85}
.bkabi{flex:1;display:flex;flex-direction:column;line-height:1.3}.bkabi b{font-size:1.05rem}.bkabi small{color:var(--mut);font-size:.84rem}
.bkabw{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px;padding-top:10px;border-top:1px dashed var(--bd)}
.bkabx{display:inline-flex;flex-direction:column;align-items:center;font:600 1.3rem/1.4 Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif}
.bkabx>small{font:300 .74rem/1.2 "Calibri Light",Calibri,system-ui,sans-serif;color:var(--mut);direction:ltr;max-width:120px;text-align:center}
.bkab .bkabw{justify-content:center;gap:14px 28px;padding:16px 4px 6px}
.bkab .bkabx{font-size:2.05rem;line-height:1.25}.bkab .bkabx .hw .hwt{font-size:.95rem;margin-top:4px}.bkab .bkabx>small{font-size:.9rem;max-width:150px;margin-top:2px}
.bkabh{flex-wrap:wrap}.bkabnote{flex:1 1 260px;font-size:.92rem;line-height:1.55;background:var(--bkgs);border-radius:12px;padding:8px 12px;color:var(--fg)}
.bkabnote .bkin .hw{font-size:1.05rem}.bkl{font:600 1.15em/1 Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;color:var(--bkgold);padding:0 2px}
.bkabtk{display:flex;justify-content:flex-start;margin:0 0 8px}
.bkabtop{display:flex;align-items:center;gap:10px 14px;flex:1 1 220px;flex-wrap:wrap}
.bkbrk{background:var(--bkrb);border:1px solid var(--bkrl);border-radius:16px;padding:14px 16px}
.bkbrk h4{margin:0 0 2px;font-size:1.05rem}.bkbrk>p{margin:0 0 10px;color:var(--mut);font-size:.9rem}
.bkbrs{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}.bkbr{display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--card);border-radius:12px;padding:10px 12px}
.bkbr .bkhe{font-size:1.55rem;text-align:center}.bkbr .bkbre{font-size:.9rem;color:var(--mut);display:none}.bkbr.en .bkbre{display:block}
.bkbr button.bkbrb{font:inherit;font-size:.8rem;color:var(--ac);background:none;border:0;cursor:pointer;padding:2px 6px}
.bkcov{display:inline-flex;align-items:center;gap:5px;font:600 .74rem/1 inherit;border:1.5px solid var(--bd);background:var(--card);color:var(--mut);border-radius:99px;padding:4px 9px;cursor:pointer;white-space:nowrap}
.bkcov i{font-style:normal;display:inline-grid;place-items:center;width:15px;height:15px;border-radius:50%;border:1.5px solid currentColor;font-size:.62rem}
.bkcov.on{background:var(--ok,#4f7a4a);border-color:var(--ok,#4f7a4a);color:#fff}.bkcov.on i{border-color:#fff}
span.bkcov{cursor:default}.bkcovro{display:inline-flex;align-items:center;gap:4px;font:600 .72rem/1 inherit;color:var(--ok,#4f7a4a);white-space:nowrap}
.bkstop{display:flex;align-items:center;gap:10px;margin:14px 0;color:var(--bkgold);font-weight:600;font-size:.88rem}.bkstop:before,.bkstop:after{content:"";flex:1;border-top:2px dashed var(--bkrl)}
.bknqb{font:600 .78rem/1 inherit;border:1.5px solid var(--bkrl);background:var(--bkgs);color:var(--fg);border-radius:99px;padding:5px 10px;cursor:pointer;white-space:nowrap}.bknqb span{font:600 1.05rem/1 Assistant,Heebo,"Noto Sans Hebrew",sans-serif;color:var(--bkgold)}
.bknqo{position:fixed;inset:0;z-index:200;background:rgba(20,24,18,.45);display:flex;align-items:center;justify-content:center;padding:14px}
.bknqd{position:relative;background:var(--card,#fff);color:var(--fg);border-radius:18px;padding:18px 16px 16px;max-width:620px;width:100%;max-height:92vh;overflow:auto}
.bknqd h4{margin:0 0 2px;font-size:1.15rem}.bknqd>p{margin:0 0 14px;color:var(--mut);font-size:.9rem}.bknqc{position:absolute;top:10px;right:12px;border:0;background:none;font-size:1.1rem;cursor:pointer;color:var(--mut)}
.bknqg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.bknqcol{display:flex;flex-direction:column;align-items:center;gap:6px}
.bknqv{width:46px;height:46px;border-radius:50%;color:#fff;display:grid;place-items:center;font:700 1.35rem/1 system-ui,sans-serif}
.bknqm{display:flex;flex-direction:column;align-items:center;background:var(--bkgs);border:1.5px solid transparent;border-radius:12px;padding:6px 2px;width:100%}.bknqm small span{font:600 1.05rem/1 Assistant,Heebo,"Noto Sans Hebrew",sans-serif}.bknqm b{font:600 2rem/1.25 Assistant,Heebo,"Noto Sans Hebrew",sans-serif}.bknqm small{font-size:.85rem}.bknqm i{font-style:normal;font-size:.68rem;color:var(--mut);text-align:center}
.bknqr{font-size:.72rem;font-weight:600;text-align:center;line-height:1.25;min-height:2.6em;display:flex;align-items:center}.bknqi{font-size:1.25rem!important;min-width:0!important}
.bknqn{margin-top:12px;display:grid;gap:6px;font-size:.88rem}.bknqn>div{display:flex;gap:10px;align-items:center}.bknqn b[dir]{font:600 1.5rem/1 Assistant,Heebo,"Noto Sans Hebrew",sans-serif;min-width:70px;text-align:center}
.bkpgk.k2{display:none}.bkvt:has(.bkpg),.bktblp{grid-column:1/-1}.bkvt .bkpg,.bktblp .bkpg{max-width:620px}@media(min-width:1100px){.bkvt .bkpg,.bktblp .bkpg{max-width:1000px;grid-template-columns:1fr 1fr;column-gap:18px}.bkvt .bkpgk.k2,.bktblp .bkpgk.k2{display:grid}}.bkvtg{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));margin-top:14px}.bkvt{padding:12px 14px}
.bkvth{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-bottom:1px solid var(--bd);padding-bottom:6px;margin-bottom:4px}.bkvth small{color:var(--bkgold);font:600 .95rem/1 Assistant,Heebo,"Noto Sans Hebrew",sans-serif}
.bkvt table{width:100%;border-collapse:collapse}.bkvt td{padding:6px 0;border-bottom:1px dashed var(--bd);vertical-align:middle}.bkvt tr:last-child td{border-bottom:0}
.bkvtp{white-space:nowrap;font:400 .95rem/1.2 Assistant,Heebo,"Noto Sans Hebrew",sans-serif;color:var(--mut)}.bkvtp small{display:block;font:300 .72rem/1.2 "Calibri Light",Calibri,system-ui,sans-serif}.bkvtf{text-align:left;font-size:1.3rem}
.bkhwlink{width:100%;font:inherit;font-size:.85rem;padding:8px 10px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--fg);margin:8px 0}
.bkpart{border-top:2px solid var(--bkgold);padding-top:22px;margin-bottom:14px}.bkpart h3{font-size:1.5rem;margin-top:4px}
.bklrow{display:flex;align-items:center;gap:10px;direction:rtl;margin:2px 0}
.bklrow .bql{margin:0}.bklrow .bklt{direction:ltr;color:var(--mut);font-size:.74rem;margin-inline-start:auto;white-space:nowrap}
.bklrow .aub{width:34px;height:34px}.bklrow .aub svg{width:17px;height:17px}
.bkln{font-style:normal;display:inline-block;min-width:1.5em;color:var(--bkgold);font-weight:600;font-size:.82em}
.bkci.on .bkln{color:inherit}.bkci.cp{color:var(--mut);font-size:.86rem}.bkci.cp.on{color:var(--acfg)}
.bkall{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:600;margin:14px 10px 0;padding-top:10px;border-top:1px solid var(--bd)}
.bktn{font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bkgold);font-weight:600}
.bkpath{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}
.bktc.cp{background:var(--bkgs);border-style:dashed}
.bklisten{display:flex;align-items:center;gap:14px;margin:6px 0 8px}
.bklisten .auw{margin:0}.bklisten .bkhe{display:none}
.bklisten .aub[hidden]~.bkhe,.bklisten .auw:has(.aub[hidden])~.bkhe{display:inline}
.bktalk{display:grid;gap:12px;max-width:680px}
.bktl{display:grid;grid-template-columns:54px minmax(0,1fr);gap:10px;align-items:start}
.bktw{font:600 .95rem Assistant,Heebo,"Noto Sans Hebrew",Arial,sans-serif;color:var(--bkgold);direction:rtl;text-align:right;padding-top:9px}
.bktb small{display:block;color:var(--mut);font-size:.84rem}
.bktb .bkrow{display:flex;align-items:center;justify-content:space-between;gap:8px;direction:rtl}
.bkprac{margin-top:40px;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--card);border:1px solid var(--bd);border-radius:18px;padding:18px 22px;box-shadow:var(--sh)}
.bkprac b{display:block;font-size:1.1rem;font-weight:400}.bkprac small{color:var(--mut);font-size:.88rem}
.bkprac .bkbtn{font-size:.95rem;padding:10px 20px}
@media (max-width:900px){
 .bkw{grid-template-columns:minmax(0,1fr)}
 .bks{position:fixed;inset:0 auto 0 0;top:0;width:min(86vw,320px);max-height:none;z-index:70;border-radius:0 18px 18px 0;transform:translateX(-105%);transition:transform .2s;box-shadow:0 0 60px rgba(0,0,0,.35)}
 .bkw.mopen .bks{transform:none;display:block}
 .bkw.noside .bks{display:block}
 .bkw.mopen::before{content:"";position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:69}
 .bkhero{padding:24px 18px 26px;border-radius:18px}
 .bkcard,.bkrule{padding:15px}
 .bkhe{font-size:1.15rem}
 .bkmeter{width:70px}
 .bktabs{top:58px}
 .bkleft{padding:16px}
}
/* new words */
.bk .hw.nw>span:first-of-type{border-bottom:2px dotted var(--bkgold);padding-bottom:1px}
.bk .hw.nw .hwt{margin-top:3px}
.bknwl{font-size:.8rem;color:var(--mut);margin-inline-start:auto}
.bknwx{color:var(--fg);text-decoration:underline dotted var(--bkgold) 2px;text-underline-offset:5px}
/* listening bar and player */
.bklb{display:flex;gap:10px 12px;align-items:center;flex-wrap:wrap;margin:16px 0 0}
.bklbp{display:flex;gap:8px 12px;align-items:center;flex-wrap:wrap}
.bklbp:empty{display:none}
.bklbp small{color:var(--mut);font-size:.82rem}
.bk .bkplay{display:inline-flex;gap:8px;align-items:center;font-size:.92rem;padding:8px 18px}
.bk .bklb .tglt{flex:0 0 auto}
.bk .bkcur{box-shadow:0 0 0 2px var(--bkgold)!important;border-radius:12px;background:color-mix(in srgb,var(--bkgold) 9%,var(--card))!important;transition:box-shadow .2s,background .2s}
.bkpl{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));z-index:90;display:flex;gap:12px;align-items:center;background:var(--card);color:var(--fg);border:1px solid var(--bd);border-radius:20px;box-shadow:0 14px 36px -12px rgba(0,0,0,.4);padding:7px 8px 7px 16px;max-width:calc(100vw - 20px);font-family:"Calibri Light",Calibri,"Segoe UI",system-ui,sans-serif}
.bkplt{display:flex;flex-direction:column;min-width:0;line-height:1.25}
.bkplt b{font-weight:600;font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:210px}
.bkplt span{font-size:.76rem;color:var(--mut)}
.bkplb{display:flex;gap:2px;align-items:center}
.bkplb button{font:inherit;border:0;background:none;color:var(--fg);width:38px;height:38px;border-radius:50%;cursor:pointer;font-size:.9rem;display:inline-flex;align-items:center;justify-content:center;padding:0}
.bkplb button:hover{background:var(--chip)}
.bkplb .bkplm{background:var(--ac);color:var(--acfg);width:42px;height:42px}
.bkplb .bkplm:hover{background:var(--ac)}
.bkplb .tglt{width:auto;height:auto;border-radius:999px;margin:0 4px}
@media (max-width:560px){.bkpl{left:10px;right:10px;transform:none;justify-content:space-between;padding-left:12px}.bkplt b{max-width:110px}}
/* remember */
.bkrem .bkex{max-width:760px}
.bksrc{font-size:.7rem;letter-spacing:.07em;text-transform:uppercase;color:var(--bkgold);font-weight:600;margin:2px 0 4px}
/* real life */
.bkreal{max-width:540px;margin:6px 0 4px}
.bkreal .hwt{display:none}
.bkreal .bkre{display:none;color:var(--mut);font-size:.84rem;line-height:1.35}
.bkreal.en .bkre{display:block}
.bkreal .bkre{direction:ltr;unicode-bidi:isolate}
.bkrb .bkre{text-align:right}.bkrb.me .bkre{text-align:left}
.bkrs.notice .bkre,.bkrs.ad .bkre{text-align:right}
.bkrh{font:500 1.17rem/1.55 Assistant,Heebo,"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif}
.bkreal .hw{background:none;border:0;padding:0 1px;margin:0;color:inherit;font:inherit}
.bkreal .aub{width:28px;height:28px}.bkreal .aub svg{width:14px;height:14px}
.bkphone{border-radius:22px;overflow:hidden;border:1px solid var(--bd);box-shadow:var(--sh);background:#efe7dc}
.bkph{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#5e6e58;color:#fff}
.bkph b{font:600 1.05rem Assistant,Heebo,Arial,sans-serif}.bkph small{font-size:.78rem;opacity:.85;font-family:Assistant,Heebo,Arial,sans-serif}
.bkphi{width:34px;height:34px;border-radius:50%;background:#dfe7d9;color:#3f4d3a;display:inline-flex;align-items:center;justify-content:center;font:700 1rem Assistant,Heebo,Arial,sans-serif;flex:0 0 auto}
.bkchat{display:flex;flex-direction:column;gap:8px;padding:14px 12px 16px;background:linear-gradient(#efe7dc,#e9e0d3)}
.bkrb{align-self:flex-start;max-width:86%}
.bkrb.me{align-self:flex-end}
.bkrbt{background:#fff;color:#1c1f1b;border-radius:14px;border-start-start-radius:4px;padding:6px 10px 3px;box-shadow:0 1px 0 rgba(0,0,0,.08)}
.bkrb.me .bkrbt{background:#dcf4cf;border-start-start-radius:14px;border-start-end-radius:4px}
.bkrw{display:block;font:700 .8rem Assistant,Heebo,Arial,sans-serif;color:#7a5a1e}
.bkrm{display:flex;align-items:center;gap:6px;justify-content:flex-end;font:400 .7rem system-ui,sans-serif;color:#6b7068;direction:ltr;margin-top:1px}
.bkrb small.bkre{padding:3px 8px 0}
.bkrs{border-radius:18px;padding:20px 22px 16px;text-align:center;box-shadow:var(--sh);position:relative}
.bkrsh .bkrh{font:700 1.6rem/1.3 "Secular One",Assistant,Heebo,Arial,sans-serif}
.bkrsl{margin:8px 0 0}
.bkrsl>.bkrh,.bkrsh>.bkrh{display:block;text-wrap:balance}
.bkrs.invite .bkrsh::before{content:"🎉";display:block;font-size:1.7rem;line-height:1.2;margin-bottom:2px}
.bkrsa:has(.aub[hidden]){display:none}
.bkrsa{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;font-size:.82rem;color:var(--mut)}
.bkrs.sign{background:#fbf8f1;color:#22261f;border:4px solid #3f4d3a;outline:1px solid #3f4d3a;outline-offset:-10px}
.bkrs.notice{background:#fffdf6;color:#22261f;border:1px solid #e3dccb;transform:rotate(-.6deg);text-align:start;padding-top:26px}
.bkrs.notice::before{content:"";position:absolute;top:8px;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#b8873b;box-shadow:0 2px 3px rgba(0,0,0,.3)}
.bkrs.notice .bkrsh,.bkrs.notice .bkrsl,.bkrs.ad .bkrsh,.bkrs.ad .bkrsl{text-align:right}
.bkrs.invite{background:linear-gradient(135deg,#fdf2dc,#f6e6f0);color:#2c2430;border:1px solid #ecd7ad}
.bkrs.invite .bkrsh .bkrh{color:#8a4b6e}
.bkrs.ad{background:#fffef8;color:#22261f;border:1px dashed #c9bfa8;text-align:start}
.bkrs.ad .bkrsh .bkrh{color:#5e6e58}
.bkrs .bkre{margin-top:1px}
.bkrs .aub{width:34px;height:34px}.bkrs .aub svg{width:17px;height:17px}
:root[data-theme="dark"] .bkphone{background:#0b141a}:root[data-theme="dark"] .bkchat{background:#0b141a}
:root[data-theme="dark"] .bkrbt{background:#202c33;color:#e9edef}:root[data-theme="dark"] .bkrb.me .bkrbt{background:#005c4b}
:root[data-theme="dark"] .bkrw{color:#e6b866}:root[data-theme="dark"] .bkrm{color:#9aa39c}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .bkphone,:root:not([data-theme="light"]) .bkchat{background:#0b141a}:root:not([data-theme="light"]) .bkrbt{background:#202c33;color:#e9edef}:root:not([data-theme="light"]) .bkrb.me .bkrbt{background:#005c4b}:root:not([data-theme="light"]) .bkrw{color:#e6b866}:root:not([data-theme="light"]) .bkrm{color:#9aa39c}}
`;
const s=document.createElement("style");s.id="bkcss";s.textContent=css;document.head.appendChild(s);
const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500&family=Secular+One&display=swap";document.head.appendChild(l);
})();

/* ---------- state ---------- */
const BK={view:"home",ch:"",stu:"",st:{},ui:{side:1,open:{}},items:new Map(),built:new Map(),vs:{},fb:null,user:null,studs:null,cerr:"",dirty:{},pt:0,lastPos:[],pulled:"",here:"",vall:{}};
const bkGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},bkSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* ---------- who may open the Book: Mor, and his students once they are signed in ----------
   A student is someone Mor has chosen in his teacher view, ticked Covered for, or sent homework to. */
function bkStuSt(){try{if(BK._init&&!BK.stu&&BK.st)return BK.st;return JSON.parse(bkGet("hvbk")||"{}")||{}}catch(e){return{}}}
function bkHasLes(st){return !!(st._stu||st._hw||Object.keys(st).some(k=>k.indexOf("|cov:")>0&&st[k]&&st[k].d))}
function bkAllowed(){
 if(typeof TCH!="undefined"&&TCH)return true;
 const u=typeof AC!="undefined"&&AC.user;
 if(u&&typeof TEACHER_EMAIL!="undefined"&&u.email==TEACHER_EMAIL)return true;
 if(!u&&bkGet("hvacct:on")!=="1")return false;
 return bkHasLes(bkStuSt())}
// show or hide the Book button when sign-in or the student's lessons arrive, without redrawing the page
function bkNavFix(){try{const nav=document.querySelector(".tnav");if(!nav)return;const b=nav.querySelector("[data-tab=book]"),ok=bkAllowed();
 if(!ok&&tab=="book"){book();return}
 if(ok&&!b)nav.insertAdjacentHTML("afterbegin",`<button data-tab=book aria-pressed=false><i>📘</i>Book</button>`);else if(!ok&&b)b.remove()}catch(e){}}

const bkKey=()=>"hvbk"+(BK.stu?"@"+BK.stu:"");
// Mor's own students: anyone Mor did a lesson with in the Book (a record he made), or who got his homework link
function bkMine(){try{if(localStorage.getItem("hvp_mine")=="1")return 1;if(Object.values(BK.st||{}).some(r=>r&&r.by=="t")){localStorage.setItem("hvp_mine","1");return 1}}catch(e){}return 0}
function bkLoad(){try{BK.st=JSON.parse(bkGet(bkKey())||"{}")||{}}catch(e){BK.st={}}}
function bkSave(){bkSet(bkKey(),JSON.stringify(BK.st))}
function bkUiSave(){bkSet("hvbk_ui",JSON.stringify({side:BK.ui.side,open:BK.ui.open,stu:BK.stu,ch:BK.ch,view:BK.view,vs:BK.vs}))}
const bkNow=()=>Math.floor(Date.now()/1000);
const bkForStu=()=>typeof TCH!="undefined"&&TCH&&BK.stu!=="";
function bkRec(k,p,pos){const r=Object.assign({},BK.st[k]||{},p);r.l=bkNow();if(bkForStu())r.by="t";else delete r.by;BK.st[k]=r;
 if(pos!==false){BK.st._pos={c:BK.ch,k,x:BK.ch&&BK.vs[BK.ch]?BK.vs[BK.ch].v+":"+BK.vs[BK.ch].t:"",l:r.l};BK.dirty._pos=1}
 bkSave();BK.dirty[k]=1;bkPushSoon();if(bkForStu())try{bkSyncSoon()}catch(e){}if(String(k).indexOf("|cov:")>0)setTimeout(()=>{try{if(tab=="book"&&BK.view=="ch")bkProgDraw()}catch(e){}},0);return r}
const bkDone=k=>!!(BK.st[k]&&BK.st[k].d);

/* ---------- Hebrew helpers ---------- */
let BKHV=0;const BKHM=new Map();
const bkAttr=s=>esc(s).replace(/"/g,"&quot;");
// a tappable word with its own transliteration and meaning
function bkW(he,tr,g){const mk=he+"|"+tr+"|"+g;let id=BKHM.get(mk);if(!id){id="bk:"+(BKHV++);BKHM.set(mk,id);HOMV[id]=[tr||"",g||""]}const k=he.replace(/[\u0591-\u05C7\[\]]/g,"");
 if(/\[/.test(he)){const sh=(typeof NKD=="undefined"||NKD)?he:he.replace(/[\u0591-\u05C7]/g,"");return `<button type=button class=hw data-hw="${bkAttr(k)}" data-hv="${id}"><span data-nonk=1>${esc(sh).replace(/\[/g,"<b class=bkhl>").replace(/\]/g,"</b>")}</span>${tr?`<small class=hwt>${esc(tr)}</small>`:""}</button>`}
 return `<button type=button class=hw data-hw="${bkAttr(k)}" data-hv="${id}"><span>${esc(k)}</span>${tr?`<small class=hwt>${esc(tr)}</small>`:""}</button>`}
// a sentence: every known word is tappable (the app's dictionary decides the reading)
function bkS(he,tr,en){let hl=null;if(he.indexOf("*")>=0){hl=[];let n=0;he.split(/\s+/).forEach(w=>{const k=hwKey(w);if(k&&hwKnown(k)){if(w[0]=="*")hl.push(n);n++}});he=he.replace(/\*/g,"")}
 tr=tr||(typeof BKTR!="undefined"&&BKTR[bkPlain(he)])||"";let h=hw(he,tr,en||"");
 if(tr){const toks=tr.split(/\s+/).filter(x=>/[a-z]/i.test(x)),d=document.createElement("div");d.innerHTML=h;const bs=[...d.querySelectorAll("button.hw")],nw=he.split(/\s+/).filter(w=>hwKey(w)).length;
  if(bs.length==toks.length&&nw==toks.length){let ch=0;bs.forEach((b,i)=>{const s=b.querySelector(".hwt");if(s&&hwN(s.textContent)!=hwN(toks[i])){const e=LEX.get(b.dataset.hw),g=e?(e.alts?e.alts[0].g:e.g):"";const x=document.createElement("span");x.innerHTML=bkW(b.querySelector("span").textContent,toks[i],g.replace(/\(m\.\)/,"").trim());b.replaceWith(x.firstChild);ch=1}});if(ch)h=d.innerHTML}}
 if(hl&&hl.length){const d=document.createElement("div");d.innerHTML=h;d.querySelectorAll("button.hw").forEach((b,i)=>{if(hl.includes(i))b.classList.add("bkhw")});h=d.innerHTML}
 return h.replace(/_{3,}/g,'<span class=bkblank></span>')}
// explanation text: {עברית|translit|meaning} and {עברית}
const bkT=s=>String(s).replace(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g,(m,h,t,g)=>`<span class=bkin dir=rtl>${bkW(h,t,g)}</span>`).replace(/\{([^{}|]+)\}/g,(m,h)=>`<span class=bkin dir=rtl>${bkS(h)}</span>`);
const bkTrOf=he=>{const ws=he.replace(/[.,?!…"]/g,"").split(/\s+/).filter(Boolean),t=ws.map(w=>{try{return hwTr(hwKey(w))||""}catch(e){return""}});return t.length&&t.every(x=>x)?t.join(" "):""};
function bkTrMap(he,en){const fx=typeof BKTR!="undefined"&&BKTR[bkPlain(he)];if(fx){const a=fx.split(/\s+/);if(a.length==he.trim().split(/\s+/).length)return a}const text=he.replace(/[\u0591-\u05C7]/g,""),parts=text.split(/(\s+)/),out=[];parts.forEach((p,i)=>{if(!p.trim())return;const k=hwKey(p);let tr="";if(k&&hwKnown(k)){try{tr=hwPick(k,i,parts,"",{en:en||""}).tr||""}catch(e){}}out.push(tr)});return out}
const bkPlain=s=>String(s).replace(/[\u0591-\u05C7]/g,"").replace(/[.,?!…"*]/g,"").replace(/\s+/g," ").trim();
function bkShuf(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
// shuffle the choices so the right one does not keep landing in the same place
function bkOrder(opts){let best=bkShuf(opts);if(opts.length<3)return (BK.lastPos.push(best.findIndex(o=>o.ok)),best);
 const p=BK.lastPos,l1=p[p.length-1],l2=p[p.length-2];
 for(let n=0;n<12;n++){const i=best.findIndex(o=>o.ok);if(i!==l1&&!(opts.length>3&&i===l2))break;best=bkShuf(opts)}
 p.push(best.findIndex(o=>o.ok));if(p.length>6)p.shift();return best}

/* ---------- learn blocks ---------- */
function bkBlocks(bs){let out="",grid=[];const flush=()=>{if(grid.length){out+=`<div class=bkgrid>${grid.join("")}</div>`;grid=[]}};
 bs.forEach(b=>{const k=b[0];
  if(k=="tbl"){grid.push(bkTbl(b[1],b[2],b[3]));return}
  if(k=="tbl2"){grid.push(bkTblV(b[1],b[2]));grid.push(bkTblV(b[3],b[4]));return}
  flush();
  if(k=="p")out+=`<p class=bkp>${bkT(b[1])}</p>`;
  else if(k=="ex")out+=`<div class=bkpills>${b[1].split("\n").map(r=>{const[h,e,t]=r.split("|");return `<div class=bkpill><div class=bkrow><span class=bkhe>${bkS(h,t,e)}</span>${auBtn(h.replace(/\*/g,""))}</div><small>${esc(e)}</small></div>`}).join("")}</div>`;
  else if(k=="pills")out+=`<div class=bkpills>${b[1].split("\n").map(r=>{const[h,e]=r.split("|");return `<div class=bkpill><div class=bkhe>${/[=←+·]/.test(h)?bkParts(h):bkS(h,"",e)}</div><small>${esc(e)}</small></div>`}).join("")}</div>`;
  else if(k=="rule")out+=`<div class=bkrule><span class=bktag>${esc(b[1])}</span><h4>${bkT(b[2])}</h4>${bkBlocks(b[3])}</div>`;
  else if(k=="more")out+=`<details class=bkmore><summary><span class=bktag>When you're ready</span><b>${bkT(b[1])}</b></summary><div class=bkmb>${bkBlocks(b[2])}</div></details>`;
  else if(k=="ab")out+=bkAB(b[1]);
  else if(k=="mx")out+=bkMx(b[1]);
  else if(k=="html")out+=b[1];
 });flush();return out}
// the alphabet, letter by letter, each with words made from the letters learned so far
function bkAB(data,only){let n=0;const CH="alef";const notes=typeof BKABN!="undefined"?BKABN:{},brk=typeof BKABR!="undefined"?BKABR:{};return `<div class=bkab>${data.split("\n").map(r=>{const f=r.split("|"),L=f[0],F=f[1],ws=[];n++;for(let i=4;i+2<f.length+1;i+=3)if(f[i])ws.push([f[i],f[i+1],f[i+2]]);
  const rx=new RegExp("(["+L+(F||"")+"])([\\u0591-\\u05C7]*)","g"),au=ws.map(w=>w[0]).join(", "),nt=notes[n];
  if(only&&!only.has("L"+n)&&!only.has("B"+n))return"";const cb=bkCovBtn(CH+"|cov:L"+n),card=only&&!only.has("L"+n)?"":`<div class=bkabc data-covc="${CH}|cov:L${n}">${cb?`<div class=bkabtk>${cb}</div>`:""}<div class=bkabh><span class=bkabtop><span class=bkabn>${n}</span><span class=bkabL data-nonk=1>${L}${F?`<i>${F}</i>`:""}</span><span class=bkabi><b>${esc(f[2])}</b><small>${esc(f[3])}</small></span>${auBtn(au)}${bkNqBtn(L)}</span>${nt?`<div class=bkabnote>${nt.split(/<br>/).flatMap(x=>x.split(/(?<=[.!])\s+(?=[A-Z<{])/)).filter(x=>x.trim()).map(x=>`<p class=bkabln>${bkInl(x)}</p>`).join("")}</div>`:""}</div><div class=bkabw dir=rtl>${ws.map(w=>`<span class=bkabx>${bkW(w[0].replace(rx,"[$1$2]"),w[1],w[2])}<small>${esc(w[2])}</small></span>`).join("")}</div></div>`;
  const b=brk[n];return card+(b&&(!only||only.has("B"+n))?bkBrk(n,b):"")}).join("")}</div>`}
// a reading break: short sentences with the letters learned so far, the meaning hidden until tapped
const BKNQ={"א":"","ב":"b","ג":"g","ד":"d","ה":"h","ו":"v","ז":"z","ח":"ch","ט":"t","י":"y","כ":"k","ל":"l","מ":"m","נ":"n","ס":"s","ע":"","פ":"p","צ":"ts","ק":"k","ר":"r","ש":"sh","ת":"t"};
function bkNqBtn(L){return `<button type=button class=bknqb data-bk="nq:${L}" title="The vowels (nikud) with this letter"><span data-nonk=1 dir=rtl>${L}ַ</span> Vowels</button>`}
function bkNikud(L){const dg={"ב":"ּ","כ":"ּ","פ":"ּ"}[L]||"",c=L=="ש"?"שׁ":L+dg,q=BKNQ[L]!==undefined?BKNQ[L]:"",sy=v=>(q+v)||v,o="◌";
 const col=[["A","#2f6fd8","With a line",["ַ","ָ","ֲ","ֳ"],"a"],["E","#5fb8ad","Dots only",["ֵ","ֶ","ְ","ֱ"],"e"],["I","#d9a520","One dot below",["ִ","ִי"],"i"],["O","#c0394f","A dot on top",["ֹ","וֹ"],"o"],["U","#8a3fae","Dot in vav, or 3 dots",["וּ","ֻ"],"u"]];
 const big=m=>/^ו/.test(m)?m:o+m,on=m=>/^ו/.test(m)?c+m:c+m;
 return `<div class="bknqo bk" data-bk=nqx><div class=bknqd role=dialog aria-label="The vowels"><button type=button class=bknqc data-bk=nqx aria-label="Close">✕</button><h4>The vowels <span style="color:var(--mut);font-weight:400">· nikud</span></h4><p>Only five vowel sounds. Look at the shape of the mark, and you know the sound.</p>
 <div class=bknqg>${col.map(([V,cl,rule,ms,v])=>`<div class=bknqcol><div class=bknqv style="background:${cl}">${V}</div><div class=bknqr style="color:${cl}">${rule}</div>${ms.map(m=>`<div class=bknqm style="border-color:${cl}"><b data-nonk=1 dir=rtl>${big(m)}</b><small><span data-nonk=1 dir=rtl>${on(m)}</span> ${esc(sy(v))}</small></div>`).join("")}</div>`).join("")}</div>
 <div class=bknqn><div><span>Under <b>E</b>: the two dots one above the other (<b data-nonk=1 dir=rtl class=bknqi>${o}ְ</b>) are sometimes silent, with no vowel at all.</span></div></div></div></div>`}
function bkBrk(n,rows){const ck="alef|cov:B"+n;const cb=bkCovBtn(ck);return `<div class=bkbrk data-covc="${ck}">${cb?`<div class=bkabtk>${cb}</div>`:""}<div class=bkabh><span class=bkabtop><span><h4>📖 Let's read</h4></span></span></div><p>Read each sentence out loud. Then tap to see what it means.</p><div class=bkbrs>${rows.map(([h,e])=>`<div class=bkbr><span class=bkhe dir=rtl>${bkTN(h)}</span><span class=bkbre>${esc(e)}</span><button type=button class=bkbrb data-bk=bren>Show the meaning</button></div>`).join("")}</div></div>`}
// a word with its own vowels, transliteration and meaning: {הַבַּיִת|habayit|the house}
function bkWN(he,tr,g,inl,mark){const mk=he+"|"+tr+"|"+g;let id=BKHM.get(mk);if(!id){id="bk:"+(BKHV++);BKHM.set(mk,id);HOMV[id]=[tr||"",g||""]}const k=he.replace(/[\u0591-\u05C7]/g,""),sh=(typeof NKD=="undefined"||NKD)?he:k;
 return `<button type=button class="hw${inl?" hwi":""}" data-hw="${bkAttr(k)}" data-hv="${id}"><span data-nonk=1 dir=rtl>${mark?mark(sh):esc(sh)}</span>${tr?`<small class=hwt>${esc(tr)}</small>`:""}</button>`}
const bkTN=s=>String(s).replace(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g,(m,h,t,g)=>bkWN(h,t,g)).replace(/<span class=bkl>/g,"<span class=bkl data-nonk=1 dir=rtl>");
const bkTNi=s=>String(s).replace(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g,(m,h,t,g)=>bkWN(h,t,g,1)).replace(/<span class=bkl>/g,"<span class=bkl data-nonk=1 dir=rtl>");
// an explanation made easy to read: words inside the sentence stay small, and every "Hebrew = English" example gets its own line below
function bkProse(s){
 // An explanation, made easy to read:
 //  - the English sentence stays a sentence; a Hebrew word it talks about stays inside it, with its sound in grey
 //  - Hebrew examples (after a colon, or "Hebrew = English", or a whole Hebrew sentence) leave the sentence:
 //    single words become a row of word chips, sentences become cards with their meaning and a listen button
 const P=String(s).split(/(<span class=bkin dir=rtl>[^]*?<\/span>)/),out=[];let ex=[],pre="",colon=false;
 const flushEx=()=>{if(!ex.length)return;let chips=[],cg=[];const fc=()=>{if(chips.length){out.push(cg.length==10&&cg.every((x,i)=>BKPRG[i].test(x.g0))?bkParad(cg):`<div class=bkchips>${chips.join("")}</div>`);chips=[];cg=[]}};
  ex.forEach(([h,e,kind])=>{if(kind=="chip"){const T=[...h.matchAll(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g)];if(T.length){const g=T.length==1?T[0][3].split(" · ")[0]:"";if(T.length==1){const pc=bkPCell(h);pc.g0=g;cg.push(pc)}else cg.push({g0:""});chips.push(`<span class=bkchip><span class=bkchh dir=rtl>${T.map(t=>bkWN(t[1],"",t[3],1)).join(" ")}</span><small class=bkcht>${esc(T.map(t=>t[2]).join(" "))}</small>${g?`<small class=bkchg>${esc(g)}</small>`:""}</span>`);return}}
   fc();out.push(`<div class="bkpills bkexs"><div class=bkpill><div class=bkrow><span class=bkhe dir=rtl>${bkTN(h)}</span>${auBtn(bkPlainN(h))}</div>${e?`<small>${e}</small>`:""}</div></div>`)});fc();ex=[]};
 const emph=t=>t.replace(/\bmeans (?!<)([a-z][a-z' ]{0,24}?)(?=\s*[:.,;)]|$)/g,'means <b>$1</b>');
 const flushPre=()=>{const t=pre.replace(/^[\s,.;]+/,"");if(t.replace(/<[^>]*>/g,"").replace(/\b(and|or)\b/g,"").replace(/[\s,.;:]/g,"")){flushEx();out.push(`<p class=bkp>${bkInl(t)}</p>`)}pre=""};
 const upd=txt=>{const plain=txt.replace(/<[^>]*>/g,"");if(/^[\s.,;!?]*[A-Z]/.test(plain))colon=false;const segs=plain.split(/[.!?](?:\s+|$)(?=[A-Z<"(]|$)/);if(segs.length>1)colon=/:/.test(segs[segs.length-1]);else if(/:/.test(plain))colon=true};
 upd(P[0]||"");pre=P[0]||"";
 for(let i=1;i<P.length;i+=2){const x=P[i];let after=P[i+1]||"";
  const inner=x.replace(/^<span class=bkin dir=rtl>/,"").replace(/<\/span>$/,""),nt=(inner.match(/\{/g)||[]).length,ip=inner.replace(/<[^>]*>/g,"").replace(/\{([^{}|]+)\|[^{}]*\}/g,"$1").trim();
  const m=after.match(/^([.?!…]?)\s*=\s*([^]*)$/),par=after.match(/^\s*\(([^)]*)\)[.,;]?/);
  if(m&&nt){const rest=m[2],rm=rest.match(/^([^]*?)(?:([.!?:])(?=\s|$)|$)/);let mean=(rm[1]+(rm[2]&&!/[.:]/.test(rm[2])?rm[2]:"")).replace(/[\s,;]+$/,"");let rest2=rest.slice(rm[0].length);const p2=rest2.match(/^\s*\(([^)]*)\)\.?/);if(p2){mean+=" ("+p2[1]+")";rest2=rest2.slice(p2[0].length)}
   flushPre();ex.push([inner+m[1],mean,"card"]);after=rest2}
  else if(nt>1&&par){flushPre();ex.push([inner,par[1],"card"]);after=after.slice(par[0].length)}
  else if(nt==2&&colon&&!/[.!?]$/.test(ip)){flushPre();ex.push([inner,"","chip"])}
  else if(nt>1&&(/[.!?]$/.test(ip)||/^[.!?]/.test(after)||colon||nt>2||(ex.length&&!pre.replace(/<[^>]*>/g,"").replace(/\b(and|or)\b/g,"").replace(/[\s,.;]/g,"")))){flushPre();ex.push([inner,"","card"])}
  else if(nt==1&&colon){flushPre();ex.push([inner.replace(/[.?!…]+\s*$/,""),"","chip"])}
  else pre+=`<span class=bkin dir=rtl>${inner.replace(/[.?!…]+\s*$/,"")}</span>`;
  if(ex.length&&ex[ex.length-1][2]=="chip"&&colon){
   // short words right after a chip ("to a man,", "(come),", "/") only repeat its meaning: leave them out
   const mm=after.match(/^([^]*?)([.!?])(\s+|$)/),cap=mm?mm[1]:after,words=cap.replace(/<[^>]*>/g,"").replace(/[()\/,;]/g," ").trim().split(/\s+/).filter(Boolean);
   if(!/:/.test(cap)&&words.length<=6){if(mm){after=after.slice(mm[0].length);colon=false;P[i+1]=after;upd(after);pre+=after;continue}else{P[i+1]="";continue}}
   colon=false}
  P[i+1]=after;upd(after);pre+=after}
 flushPre();flushEx();return out.join("")}
// Hebrew inside an English sentence: the Hebrew words together, then their sound in grey, as one unit
// The English meaning of a Hebrew word stands out, so it reads as "this is what it means", not as part of the sentence
function bkEm(t){return String(t)
 .replace(/\bmeans:?\s+(?:<b>([^<]{1,40})<\/b>|(?!<)([a-zA-Z][a-zA-Z' \-]{0,30}?))(?=\s*[:.,;)!?]|$)/g,(m,a,b)=>`means <b class=bkmean>${a||b}</b>`)
 .replace(/(<\/span>)(\s*=\s*)(?!<)([A-Za-z][^<.,;:!?]{0,40})/g,'$1$2<b class=bkmean>$3</b>')
 .replace(/(<\/span>)\s*\((?!<)([a-z][^)<]{0,30})\)/g,'$1 (<b class=bkmean>$2</b>)')
 .replace(/(\b(?:is|are|means)\s+(?:both\s+|also\s+)?)<b>([^<]{1,30})<\/b>/g,'$1<b class=bkmean>$2</b>')
 .replace(/(<b class=bkmean>[^<]*<\/b>\s+(?:and|or)\s+)<b>([^<]{1,30})<\/b>/g,'$1<b class=bkmean>$2</b>')}
function bkInl(t){t=bkEm(t);t=String(t).replace(/(^|[\s(])([\u05D0-\u05EA][\u0591-\u05C7]*)(?=[\s,.)]|$)/g,'$1<span class=bkinh dir=rtl>$2</span>');return bkTNi(String(t).replace(/<span class=bkin dir=rtl>([^]*?)<\/span>([.,:;!?]*)/g,(m0,inner,p)=>{const toks=[...inner.matchAll(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g)];if(!toks.length)return m0;
  return `<span class=bkinl><span dir=rtl class=bkinh>${toks.map(t=>bkWN(t[1],"",t[3],1)).join(" ")}</span> <small class=bkint>${esc(toks.map(t=>t[2]).join(" "))}</small>${p}</span>`}))}
const bkNwr=t=>String(t).replace(/(<span class=bkin dir=rtl>[^<]*?<\/span>)([.,:;!?]+)/g,'<span class=bknwr>$1$2</span>');
const bkPlainN=s=>String(s).replace(/\{([^{}|]+)\|[^{}]*\}/g,"$1");
const bkTrN=s=>[...String(s).matchAll(/\{[^{}|]+\|([^{}|]*)\|/g)].map(m=>m[1]).join(" ");
// "ב + הבית = בבית": each Hebrew chunk tappable, the signs kept
const bkParts=h=>h.split(/(\s[=←+·]\s)/).map(x=>/^\s[=←+·]\s$/.test(x)?`<span style="color:var(--bkgold);font-weight:400"> ${x.trim()} </span>`:(/^[\u05D0-\u05EA]$/.test(x.trim())||/־/.test(x)||/^no ending$/.test(x.trim())?`<span data-nonk=1>${esc(x)}</span>`:/\[/.test(x)?bkW(x.trim(),"",""):bkS(x))).join("");
function bkTbl(title,rows,mode){
 if(!mode){const pc=bkPersonCells(rows.split("\n").map(r=>{const[h,t,e]=r.split("|");return{p:h,h,t,e}}),r=>({h:bkW(r.h,r.t,r.e),t:r.t,g:(r.e||"").replace(/\s*\(.*\)/,"")}));if(pc)return `<div class="bkcard bktbl bktblp">${title?`<h4>${bkT(title)}</h4>`:""}${bkParad(pc,1)}</div>`}
 return `<div class="bkcard bktbl">${title?`<h4>${bkT(title)}</h4>`:""}<table>${rows.split("\n").map(r=>{const i1=r.indexOf("|"),i2=r.indexOf("|",i1+1),h=r.slice(0,i1),t=r.slice(i1+1,i2),e=r.slice(i2+1);
  const cell=mode=="letters"?`<td class=h data-nonk=1>${esc(h)}</td><td class=e style="color:var(--mut)">${esc(t||"")}</td>`:mode=="pairs"?`<td class="h wr">${(()=>{const hs=h.split(/\s([←·])\s/),ts=t.split(/\s[←·]\s/);return hs.map((x,n)=>n%2?`<span class=bksep>${x}</span>`:`<span class="hw bku"><span>${esc(x)}</span><small class=hwt>${esc(ts[n/2]||"")}</small></span>`).join("")})()}</td>`:`<td class=h>${bkW(h,t,(e||"").replace(/<[^>]+>|\{[^}]*\}/g,"").replace(/:\s*$/,"").trim())}</td>`;
  return `<tr>${cell}<td class=e>${bkT(e||"")}</td></tr>`}).join("")}</table></div>`}
function bkTblV(title,rows){const pc=bkPersonCells(rows.split("\n").map(r=>{const[p,h,t,e]=r.split("|");return{p,h,t,e}}),r=>({h:bkW(r.h,r.t,r.e),t:r.t,g:(r.e||"").replace(/\s*\((to )?(a man|a woman|men, or a group|women|a group|a group of women|women only)\)/g,"")}));if(pc)return `<div class="bkcard bktbl bktblp"><h4>${esc(title)}</h4>${bkParad(pc)}</div>`;
 return `<div class="bkcard bktbl"><h4>${esc(title)}</h4><table>${rows.split("\n").map(r=>{const[p,h,t,e]=r.split("|");return `<tr><td class=e style="color:var(--mut)">${esc(e)}</td><td class=h>${bkW(h,t,e)}</td><td class=pr><span class=hpn>${esc(p)}</span></td></tr>`}).join("")}</table></div>`}

/* ---------- exercise items ---------- */
// hand-written rows → items
function bkMkRow(ch,si,sec,i){const k=ch.id+"|"+si+":"+i,row=sec._rows[i].split("|").map(x=>x.trim());
 if(sec.type=="mc"){const[en,he,a,ds,why]=row,o=[a,...ds.split(";").map(x=>x.trim()).filter(Boolean)];
  const full=a=="—"?he.replace(/_{3,} ?/,""):he.replace(/_{3,}/,a);
  const pre=he.split(/_{3,}/)[0].trim().split(/\s+/).filter(Boolean).length,ctr=x=>{if(sec.nohw||!/[\u05D0-\u05EA]/.test(x))return"";if(sec.otr&&sec.otr[x])return sec.otr[x];const m=bkTrMap(he.replace(/_{3,}/,x),x==a?en:"").slice(pre,pre+x.split(/\s+/).length);return m.length&&m.every(y=>y)?m.join(" "):bkTrOf(x)};
  const ft=typeof BKTR!="undefined"&&BKTR[bkPlain(full)],ptr=ft&&a!="—"?ft.split(/\s+/).filter((_,i)=>i<pre||i>=pre+a.split(/\s+/).length).join(" "):"";
  return{k,type:"mc",en,he,ptr,nohw:sec.nohw,o:bkOrder(o.map(t=>({t,ok:t==a,r:/[\u05D0-\u05EA]/.test(t),tr:ctr(t)}))),a,why,full:sec.nohw?null:{he:full,en}}}
 if(sec.type=="pick"){const[he,a,ds,why]=row,o=[a,...ds.split(";").map(x=>x.trim()).filter(Boolean)];
  return{k,type:"mc",he,plain:sec.plain,o:bkOrder(o.map(t=>({t,ok:t==a,r:/[\u05D0-\u05EA]/.test(t)}))),a,why,rev:1}}
 if(sec.type=="build"){const[en,as,xs]=row;return{k,type:"build",en,a:as.split("//").map(x=>x.trim()),x:(xs||"").split(";").map(x=>x.trim()).filter(Boolean)}}
 if(sec.type=="flip"){const[p,f,en]=row;return{k,type:"flip",p,f,en,labs:sec.labs||["",""]}}
}
// items from the app's word decks (wMake)
function bkMkWord(k,id,want){let m=null;for(let n=0;n<25;n++){m=wMake(id);if(!want||want.includes(m.ins))break}
 const he=(/class=he[^>]*>([^<]*)</.exec(m.l1)||[])[1]||"",ln=(/class=ln>(.*)<\/div>/.exec(m.l1)||[])[1]||"",l2=(/class=en>(.*)<\/div>/.exec(m.l2||"")||[])[1]||"";
 const ok=m.o.find(o=>o.ok),a=m.ans||{};
 let why="";if(a.m&&/=/.test(a.m))why=a.m;else if(a.m)why=(a.h?a.h+" · ":"")+(a.t?a.t+" · ":"")+a.m;
 return{k,type:"mc",ins:m.ins,en:(ln||l2).replace(/<small>/g,'<small style="opacity:.8"> ').trim(),enh:1,he,o:bkOrder(m.o.map(o=>({t:o.t,tr:o.tr||"",r:!!o.r,ok:!!o.ok}))),a:ok?ok.t:"",why,whyhe:1,full:{he:m.full.he,en:m.full.en,tr:a.t&&/\s/.test(m.full.he)&&a.t.split(/\s+/).length==m.full.he.split(/\s+/).length?a.t:""}}}

/* ---------- chapters ---------- */
let BKG=null,BKMAP=null;
const BKTN=[["present","Present","הווה"],["past","Past","עבר"],["future","Future","עתיד"],["imperative","Command","ציווי"],["infinitive","Infinitive","שם הפועל"]];
function bkChapters(){
 if(BKG)return BKG;
 const lx=(h,tr,g)=>{if(!h||/\s/.test(h)||LEX.has(h))return;const e={t:tr,g};if(/ \/ /.test(tr)){const ts=tr.split(" / ");e.alts=ts.map((x,j)=>({t:x,g:g+(ts.length==2?[" (to a man)"," (to a woman)"][j]:"")}))}LEX.set(h,e)};
 try{BKLEX.split("\n").forEach(l=>{const f=l.split("|");if(f.length>=3)lx(f[0],f[1],f[2])});WPR.forEach(p=>p.F.forEach(f=>lx(f.h,f.t,f.m)))}catch(e){}
 const hand=id=>{const c=BKC[id];const ch={id,t:c.t,he:c.he,sub:c.sub,learn:()=>bkBlocks(c.learn)};
  ch.secs=()=>{const S=c.secs.map((s,si)=>{s._rows=s._rows||s.rows.split("\n").filter(x=>x.trim());return{t:s.t,lead:s.lead,keys:s._rows.map((_,i)=>id+"|"+si+":"+i),make:k=>bkMkRow(ch,si,s,+k.split(":").pop())}});
   const L=bkListen(c,id);if(L){let at=S.findIndex(s=>/^For later/.test(s.t));if(at<0)at=S.length;S.splice(at,0,L)}return S};
  const tk=c.talk||(typeof BKTALK!="undefined"&&BKTALK[id]);if(tk)ch.talk=()=>bkTalk(tk);
  ch.hand=1;return ch};
 const wsec=(id,sid,t,lead,ids,want)=>({t,lead,keys:ids.map((_,i)=>id+"|"+sid+":"+i),make:k=>bkMkWord(k,ids[+k.split(":").pop()],want)});
 const extra=(id,sid,t,lead,rows,o)=>{const s=Object.assign({type:"mc",rows},o||{});s._rows=rows.split("\n").filter(x=>x.trim());const ch={id};return{t,lead,keys:s._rows.map((_,i)=>id+"|"+sid+":"+i),make:k=>bkMkRow(ch,sid,s,+k.split(":").pop())}};
 const G=[];
 // speaking-first lessons: a few new words, then questions and answers out loud
 const sp=L=>{const id=L.id,fl=(arr,key,labs,he)=>({keys:arr.map((_,i)=>id+"|"+key+":"+i),make:k=>{const f=arr[+k.split(":").pop()];return he?{k,type:"flip",p:f[2],f:f[1],en:"",labs}:{k,type:"flip",pe:f[0],f:f[1],en:"",fen:f[0],labs}}});
  return{id,sp:L,hand:1,t:L.t,he:L.he,sub:L.sub,
  learn:()=>bkSpLearn(L),learn0:()=>(L.w.length?`<div class=bkab><div class=bkabc><div class=bkabw dir=rtl style="border-top:0;margin-top:0">${L.w.map(w=>`<span class=bkabx>${bkWN(w[0],w[1],w[2])}<small>${esc(w[2].split(" · ")[0])}</small></span>`).join("")}</div></div></div>`:"")+`<div class=bkrule><span class=bktag>${L.w.length?"How to say it":"Where you are now"}</span>${L.p.map(x=>`<p class=bkp>${bkTN(x)}</p>`).join("")}</div>`,
  secs:()=>[...(L.cj&&L.cj.length?[Object.assign({t:"Conjugate it yourself",lead:"Say the right form out loud. Then tap to check."},fl(L.cj.map(x=>["",x[1],x[0]]),"c",["Say the form","Hebrew"],1))]:[]),{t:"I ask, you answer",lead:"Say the answer in Hebrew, out loud, as the English says. Then tap to check.",keys:L.q.map((_,i)=>id+"|q:"+i),make:k=>{const f=L.q[+k.split(":").pop()];return{k,type:"flip",p:f[0],f:f[2],en:f[1]+" → "+f[3],pen:f[1],labs:["Question","Answer"],btn:"Show answer"}}},
   Object.assign({t:"Your turn: ask me",lead:"Now you ask, in Hebrew, out loud. Then tap to check yourself."},fl(L.s,"s",["Ask in Hebrew","Hebrew"])),
   Object.assign({t:"Say it in Hebrew",lead:"Say the whole sentence out loud. Then tap to check yourself."},fl(L.x,"x",["Say in Hebrew","Hebrew"]))],
  talk:()=>bkTalkN(id,L.d)}};
 if(typeof BKSP!="undefined"){const UT={1:"Unit 1 · Start speaking",2:"Unit 2 · We, they, and what I have",3:"Unit 3 · Work, time and the days",4:"Unit 4 · Out in the city",5:"Unit 5 · My day",6:"Unit 6 · People and plans",7:"Unit 7 · The past",8:"Unit 8 · The future",9:"Unit 9 · Advanced · The past, family by family",10:"Unit 10 · Advanced · The past: the other families",11:"Unit 11 · Advanced · The future, family by family",12:"Unit 12 · Advanced · Past and future together",x:"Extra topics · everyday life"};[...new Set(BKSP.map(L=>L.u||1))].forEach(u=>G.push({t:UT[u]||"Unit "+u,ch:BKSP.filter(L=>(L.u||1)==u).map(sp)}))}
 G.push({t:"First steps",ch:["alef","pron","gender","ze","ha"].map(hand)});
 G.push({t:"Building sentences",ch:["yesh","neg","et","inf","conn","smi","haya","was","feel","cmp","kol","time","root"].map(hand)});
 G.push({t:"Everyday life",ch:["fam","ord","date","shop","dir"].map(hand)});
 G.push({t:"Speak like an Israeli",ch:["oops","slang"].map(hand)});
 // ---- verbs ----
 const groups=[...new Set(V.map(v=>v.n))];
 const vch=[{id:"vintro",t:"How Hebrew verbs work",he:"שורש · בניין · זמן",sub:"Roots, patterns, and how to spot the tense and the person.",learn:()=>bkBlocks(BKV.intro),secs:()=>bkVintro()}];
 groups.forEach((g,gi)=>{const vs=V.filter(v=>v.n==g);vch.push({id:"vg"+gi,t:g+" verbs",he:vs.slice(0,3).map(v=>v.infinitive.h).join(" · "),sub:vs.length+" verbs. Choose a verb, then practice it tense by tense.",verbs:vs,grp:g})});
 G.push({t:"Verbs",ch:vch});
 // ---- prepositions with endings ----
 G.push({t:"Prepositions: to me, with me, mine",ch:WPR.map(p=>{const n=BKN.prep[p.k]||[p.en,"",""],id="pr-"+p.k,P1=typeof BKP1!="undefined"&&BKP1[p.k],part2=()=>bkBlocks([...(P1?[]:[["p",n[1]]]),["html",`<div class="bkcard bktbl bktblp"><h4>${esc(p.he)} + ending</h4>${bkWprPar(p)}</div>`],["rule","The tricky part",n[0],[["p",n[2]]]],["html",`<div class=bkpills>${p.s.slice(0,4).map((s,i)=>{const pi=[0,2,4,7][i%4],f=p.F[pi],he=s[0].replace("{X}",f.h),lab=p.o=="pos"?WP[pi][2]:p.o=="sub"?WP[pi][1]:WP[pi][3],en=wcap(s[1].replace("{E}",lab).replace("{have}",[2,3].includes(pi)?"has":"have").replace("{don't}",[2,3].includes(pi)?"doesn't":"don't"));return `<div class=bkpill><div class=bkrow><span class=bkhe>${bkS(he,"",en)}</span>${auBtn(he)}</div><small>${esc(en)}</small></div>`}).join("")}</div>`]]);
  return{id,t:p.he.replace("־","")+" · "+n[0],he:p.F.slice(0,3).map(f=>f.h).join(" · "),sub:"“"+p.en+"” with the endings for me, you, him, her…",
   learn:()=>P1?bkBlocks([["p",n[1]],...(P1.note?[["p",P1.note]]:[]),["ex",P1.ex]]):(p.k=="et"?`<p class=bkp>This is the second part of the lesson <button type=button class="bkbtn gh sm" data-bk="ch:et">The little word את</button>. There you met את by itself. Here it takes endings.</p>`:"")+part2(),
   secs:()=>[...(P1?[extra(id,"p","Part 1 · "+p.he.replace("־","")+" by itself","With a noun or a name. Choose the right word.",P1.rows)]:[]),
    Object.assign(wsec(id,"a",(P1?"Part 2 · ":"")+"Choose the right form","Read the English, look at who it is about, and choose.",WP.map((_,i)=>wkey("prep",p.k,i)),["Choose the right word"]),P1?{pre:()=>`<div class=bkpart><span class=bktag>Part 2</span><h3>${esc(p.he.replace("־",""))} with endings: me, you, him, her…</h3></div>${part2()}`}:{}),
    wsec(id,"b",(P1?"Part 2 · ":"")+"What does it mean?","Read the Hebrew and choose the English.",WP.map((_,i)=>wkey("prep",p.k,i)),["Choose the English"]),
    ...(p.k=="shel"?[wsec(id,"c","My book, your books","The owner comes after the thing.",bkPossIds(),null)]:[])]}})});
 // ---- adjectives ----
 G.push({t:"Adjectives",ch:ADJG.map(([g,t,d])=>{const idx=ADJ.map((a,i)=>a.g==g?i:-1).filter(i=>i>=0),id="aj-"+g;
  return{id,t,he:idx.slice(0,3).map(i=>ADJ[i].F[0].h).join(" · "),sub:d,
   learn:()=>bkBlocks([["p",BKN.adj[0]],["html",`<div class="bkcard bktbl" style="margin-bottom:16px;overflow-x:auto"><table><tr><td></td><td class=t style="font-style:normal">masculine</td><td class=t style="font-style:normal">feminine</td><td class=t style="font-style:normal">masc. plural</td><td class=t style="font-style:normal">fem. plural</td></tr>${idx.map(i=>{const a=ADJ[i];return `<tr><td class=e><b>${esc(a.en)}</b></td>${a.F.map((f,fi)=>`<td class=h>${bkW(f.h,f.t,a.en+" ("+ADL[fi]+")")}</td>`).join("")}</tr>`}).join("")}</table></div>`],["rule","The tricky part","The adjective copies the noun",[["p",BKN.adj[1]]]]]),
   secs:()=>[wsec(id,"a","Choose the right form","Is the noun masculine or feminine? One or many?",idx.map((i,n)=>wkey("adj",i,n%4)),["Choose the right form"]),
    wsec(id,"b","What does it mean?","Read the Hebrew and choose the English.",idx.map((i,n)=>wkey("adj",i,(n+2)%4)),["Choose the English"])]}})});
 // ---- place & time ----
 G.push({t:"Place and time",ch:TPG.map(([g,t,d])=>{const idx=TPL.map((x,i)=>x.g==g?i:-1).filter(i=>i>=0),id="tp-"+g;
  return{id,t:g=="pl"?"Where? Place words":"When? Time words",he:idx.slice(1,4).map(i=>TPL[i].h).join(" · "),sub:d,
   learn:()=>bkBlocks([["p",BKN.tp[g]],["html",`<div class=bkpills>${idx.map(i=>{const x=TPL[i],he=x.x.he.replace("{P}",x.h);return `<div class=bkpill><span class=bktag>${esc(x.h)} · ${esc(x.en)}</span><div class=bkrow><span class=bkhe>${bkS(he,x.x.tr,x.x.en)}</span>${auBtn(he)}</div><small>${esc(x.x.en)}</small></div>`}).join("")}</div>`]]),
   secs:()=>[wsec(id,"a","What does it mean?","Choose the English.",idx.map(i=>wkey("tp",i)),["Choose the English"]),
    wsec(id,"b","Choose the right word","Complete the sentence.",idx.filter(i=>TPL[i].bl).map(i=>wkey("tp",i)),["Choose the right word"])]}})});
 // ---- numbers ----
 G.push({t:"Numbers",ch:NR.map(([r,t,d])=>{const ns=NUM.filter(x=>x.r==r),id="nm-"+r;
  return{id,t:"Numbers "+t,he:ns.slice(1,4).map(x=>x.f.h).join(" · "),sub:d,
   learn:()=>bkBlocks([...(r=="n1"?BKN.num.map(x=>["p",x]):[["p",BKN.num[0]]]),["html",`<div class="bkcard bktbl" style="margin-bottom:16px"><table class=bknmt><tr><td></td><td class=t style="font-style:normal">feminine · for counting</td><td class=t style="font-style:normal">masculine</td></tr>${ns.map(x=>`<tr><td class=e><b>${nfmt(x.n)}</b></td><td class=h>${bkW(x.f.h,x.f.t,nfmt(x.n)+" · "+x.en+(x.same?"":" (f.)"))}</td><td class=h>${x.same?"":bkW(x.m.h,x.m.t,nfmt(x.n)+" · "+x.en+" (m.)")}</td></tr>`).join("")}</table></div>`]]),
   secs:()=>{const pick=(o)=>ns.length>24?ns.filter((_,n)=>n%6==o):ns;return[wsec(id,"a","Choose the Hebrew","Counting uses the feminine form.",pick(1).map(x=>wkey("num",x.n,1)),["Choose the Hebrew"]),
    wsec(id,"b","Which number is it?","Read the Hebrew and choose the number.",pick(4).map(x=>wkey("num",x.n,x.same?1:0)),["Choose the number"]),
    ...(r=="n1"?[extra(id,"c","A number with a noun","Is the noun masculine or feminine?",BKN.numx)]:[])]}}})});
 // ---- questions ----
 G.push({t:"Questions",ch:[{id:"qw",t:"Question words",he:"מה · מי · איפה",sub:"What, who, where, when, why, how.",
   learn:()=>bkBlocks([["p",BKN.q[0]],["p",BKN.q[1]],["tbl","The question words",BKN.qtbl],["rule","The tricky part","Three words for “where”",[["p",BKN.q[2]],["ex","איפה אתה גר?|Where do you live? (to a man)\nלאן אתה הולך?|Where are you going? (to a man)\nמאיפה אתה?|Where are you from? (to a man)"]]]]),
   secs:()=>[wsec("qw","a","Choose the question word","Read the English and complete the question.",QW.flatMap((w,wi)=>w.s.map((_,si)=>wkey("q",wi,si))),["Choose the question word"]),extra("qw","b","More question words","What, who, which, where to, whose.",BKN.qx)]}]});
 // ---- commands + phrases ----
 const ph=[{id:"imp",t:"Everyday commands",he:WI.slice(0,3).map(v=>v.f[0].h).join(" · "),sub:"Come! Sit! Look! Wait!",
   learn:()=>bkBlocks([["p",BKN.imp[0]],["html",`<div class="bkcard bktbl" style="margin-bottom:16px;overflow-x:auto"><table><tr><td></td><td class=t style="font-style:normal">to a man</td><td class=t style="font-style:normal">to a woman</td><td class=t style="font-style:normal">to a group</td></tr>${WI.map(v=>`<tr><td class=e><b>${esc(v.en)}</b></td>${v.f.map((f,i)=>`<td class=h>${bkW(f.h,f.t,wcap(v.en)+"! ("+["to a man","to a woman","to a group"][i]+")")}</td>`).join("")}</tr>`).join("")}</table></div>`],["rule","The tricky part","Command or future?",[["p",BKN.imp[1]]]]]),
   secs:()=>[wsec("imp","a","Complete the sentence","Who are you talking to?",WI.map((_,i)=>i).filter(i=>i%2==0).map(i=>wkey("imp",i,(i/2)%3)),["Complete the sentence"]),wsec("imp","b","Choose the Hebrew","Say it to the right person.",WI.map((_,i)=>i).filter(i=>i%2==1).map(i=>wkey("imp",i,((i-1)/2+1)%3)),["Choose the Hebrew"])]}];
 WCAT.forEach(([c,t])=>{const idx=WPH.map((x,i)=>x.c==c?i:-1).filter(i=>i>=0);if(!idx.length)return;const id="ph-"+c;
  ph.push({id,t,he:WPH[idx[0]].h,sub:idx.length+" useful phrases.",
   learn:()=>`<div class=bkpills>${idx.map(i=>{const x=WPH[i];return `<div class=bkpill><div class=bkrow><span class=bkhe>${bkS(x.h,x.t,x.e)}</span>${auBtn(x.h)}</div><small>${esc(x.e)}</small></div>`}).join("")}</div>`,
   secs:()=>[wsec(id,"a","Choose the Hebrew","Read the English and choose the phrase.",idx.filter((_,n)=>n%2==0).map(i=>wkey("ph",i)),["Choose the Hebrew"]),wsec(id,"b","What does it mean?","Read the Hebrew and choose the English.",idx.filter((_,n)=>n%2==1).map(i=>wkey("ph",i)),["Choose the English"])]})});
 G.push({t:"Useful phrases",ch:ph});
 try{NKFIX["הייתה"]="הָיְתָה";NKV.set("הייתה",["הָיְתָה"])}catch(e){}
 if(typeof BKSTORY!="undefined")G.push({t:"Stories",ch:BKSTORY.map((S,n)=>{const id="st"+(n+1),L=S.lines.split("\n"),Q=S.q.split("\n");
  return{id,t:"Story: "+S.t,he:"📖",sub:"A short story with what you learned so far.",story:1,
   learn:()=>bkStory(L),
   secs:()=>[{t:"Did you understand?",lead:"Choose the right answer. You can read the story again.",keys:Q.map((_,i)=>id+"|q:"+i),make:k=>{const f=Q[+k.split(":").pop()].split("|"),o=[{t:f[1],ok:true},...f[2].split(";").map(x=>({t:x.trim(),ok:false}))];return{k,type:"mc",ins:f[0],o:bkOrder(o),a:f[1],why:""}}}]}})});
 try{bkRealWrap(G)}catch(e){console.error(e)}
 BKG=G;BKMAP=new Map();G.forEach((g,gi)=>g.ch.forEach(c=>{c.g=gi;BKMAP.set(c.id,c)}));
 // chapters built from the app's lists also get a Listen exercise and a conversation
 G.forEach(g=>g.ch.forEach(c=>{if(c.hand)return;const tk=typeof BKTALK!="undefined"&&BKTALK[c.id];if(tk)c.talk=()=>bkTalk(tk);
  if(c.verbs||!c.secs)return;const s0=c.secs;c.secs=()=>{const S=s0(),L=bkListenW(c);if(L)S.push(L);return S}}));
 // Let's talk: conversation starters in five levels
 BKLTC=(typeof BKLT!="undefined"?BKLT:[]).map((L0,n)=>{const L=n==0&&typeof BKLT1!="undefined"?BKLT1:(typeof BKLTX!="undefined"&&BKLTX[n-1])||L0,id="lt"+(n+1),nw=!!L.q,A=nw?L.q:L.ask.split("\n"),Y=nw?L.s:L.you.split("\n"),
   c={id,lq:nw?A:null,ls:nw?Y:null,la:nw?null:A,ly:nw?null:Y,t:L.t,he:["מה נשמע?","מה אתה עושה?","מה עשית?","מה התוכניות?","מה חדש?"][n]||"",sub:L.sub,lt:1,g:-2,
    learn:()=>`<div class=bkcard><p class=bkp><b>How to use it:</b> start the lesson here. First I ask and you answer, then you ask me.</p><p class=bkp style="color:var(--mut)">Say the answer the English shows. Once that is easy, change it and say your own answer.</p></div>`,
    secs:()=>nw?[{t:"I ask, you answer",lead:n==0?"Each question adds one new word. Say the answer in Hebrew, out loud, as the English says. Then tap to check.":"Listen to the question. Say the answer in Hebrew, out loud, as the English says. Then tap to check.",keys:A.map((_,i)=>id+"|q:"+i),make:k=>{const f=A[+k.split(":").pop()];return{k,type:"flip",p:f[0],f:f[2],en:f[1]+" → "+f[3],pen:f[1],labs:["Question","Answer"],btn:"Show answer"}}},
     {t:"Your turn: ask me",lead:"Ask the question in Hebrew, out loud. Then tap to check yourself.",keys:Y.map((_,i)=>id+"|s:"+i),make:k=>{const f=Y[+k.split(":").pop()];return{k,type:"flip",pe:f[0],f:f[1],en:"",fen:f[0],labs:["Ask in Hebrew","Hebrew"]}}}]:[{t:"I ask, you answer",lead:"Listen to the question. Say the answer in Hebrew, out loud, as the English says. Then tap to check.",keys:A.map((_,i)=>id+"|a:"+i),make:k=>{const f=A[+k.split(":").pop()].split("|");return{k,type:"flip",p:f[0],f:f[1],en:f[2]+" → "+f[3],pen:f[2],labs:["Question","Answer"],btn:"Show answer"}}},
     {t:"Your turn: ask me",lead:"Ask the question in Hebrew, out loud. Then tap to check yourself.",keys:Y.map((_,i)=>id+"|y:"+i),make:k=>{const f=Y[+k.split(":").pop()].split("|");return{k,type:"flip",pe:f[0],f:f[1],en:"",fen:f[0],labs:["Ask in Hebrew","Hebrew"]}}}]};
   BKMAP.set(id,c);return c});
 // the path: lessons in order, with a checkpoint after every few
 BKPATH=[];let seg=[],ln=0,cn=0;
 (typeof BKPATHDEF!="undefined"?BKPATHDEF:[]).forEach(id=>{
  if(id=="cp"){cn++;const src=seg.slice(),cid="cp"+cn,c={id:cid,t:"Checkpoint "+cn,he:"✓",sub:"Mixed questions from the last lessons. See what needs another round.",cp:1,g:-1,
    learn:()=>`<div class=bkcard><p class=bkp>This checkpoint mixes questions from these lessons:</p><p class=bkp>${src.map(s=>`<button type=button class="bkbtn gh sm" data-bk="ch:${s.id}" style="margin:0 6px 6px 0">${esc(s.t)}</button>`).join("")}</p><p class=bkp style="color:var(--mut)">If one topic gives you trouble, open that lesson again. Then come back.</p></div>`,
    secs:()=>bkCpSecs(cid,src)};BKMAP.set(cid,c);BKPATH.push(c);seg=[];return}
  const c=BKMAP.get(id);if(!c)return;c.ln=++ln;BKPATH.push(c);seg.push(c)});
 // review cards made from a chapter's own words and sentences
 if(typeof wMake=="function"&&!wMake._bk){const w0=wMake;wMake=function(id){if(id.startsWith("w:bk:")){const p=id.split(":"),x0=bkCards(p[2])[+p[3]],x=x0&&x0.f&&bkCurGen()=="f"?x0.f:x0;return{meta:"From the Book · "+BKMAP.get(p[2]).t,full:{he:x.he,en:x.en,n:x.n||""},ans:{t:x.t},g:x.g||""}}return w0(id)};wMake._bk=1;try{HDECK.bk="From the Book"}catch(e){}}
 {const id="roots",c={id,t:"Roots: the logic of Hebrew",he:"שׁוֹרֶשׁ",sub:"Three letters, a whole family of words. How to guess a word you have never seen.",g:G.length,
   learn:()=>bkRootsCh(),secs:()=>[{t:"Find the root",lead:"Read the word and say its three root letters, and what the family is about. Then tap to check.",keys:BKRQ.map((_,i)=>id+"|r:"+i),make:k=>{const q=BKRQ[+k.split(":").pop()];return{k,type:"flip",p:q[0],f:q[2],en:q[1]+" → "+q[3],pen:q[1],labs:["Word","Root"],btn:"Show answer"}}}]};
  BKMAP.set(id,c);G.push({t:"Library · How Hebrew works",ch:[c]})}
 G.forEach(g=>{if(!/^(Unit |Library|Extra)/.test(g.t))g.t="Library · "+g.t});
 return G}
let BKPATH=[],BKLTC=[];
function bkStory(L){const all=L.map(l=>l.split("|")[0]).join(" ");return `<div class="bkcard bkstory"><div class=bkstb><span class=bkstp>${auBtn(all,1)}<span>Listen to the whole story</span></span><button type=button class="bkbtn gh sm" data-bk=sten>Show the English</button></div>${L.map(l=>{const[h,e]=l.split("|");return `<div class=bkstl><div class=bkrow><span class=bkhe>${bkS(h,"",e)}</span>${auBtn(h)}</div><small>${esc(e)}</small></div>`}).join("")}</div>`}
// common mistakes: wrong → right, with the reason
function bkMx(rows){return `<div class=bkmx>${rows.split("\n").map(r=>{const[w,c,e]=r.split("|"),i=e.indexOf(". ");return `<div class=bkmxr><div class=bkmxw dir=rtl><span class=bkno>✗</span><s>${esc(w)}</s></div><div class=bkmxc><div class=bkrow><span class=bkhe><span class=bkok>✓</span> ${bkS(c,"",e.slice(0,i+1))}</span>${auBtn(c)}</div><small><b>${esc(e.slice(0,i+1))}</b> ${esc(e.slice(i+2))}</small></div></div>`}).join("")}</div>`}
// a Listen exercise from a topic's own sentences (the app's word lists)
function bkListenW(c){const ids=bkPracIds(c);if(ids.length<4)return null;const n=Math.min(5,ids.length),st=ids.length/n,pick=[...Array(n)].map((_,i)=>ids[Math.floor(i*st+st/2)]);
 return{t:"Listen",lead:"Play it and choose what it means. Try it without looking at the Hebrew.",keys:pick.map((_,i)=>c.id+"|L:"+i),make:k=>{const m=wMake(pick[+k.split(":").pop()]),he=m.full.n||m.full.he,en=m.full.en,o=[{t:en,ok:true}],seen=new Set([en]);
   for(const x of bkShuf(ids)){if(o.length>=3)break;let e="";try{e=wMake(x).full.en}catch(z){}if(e&&!seen.has(e)){seen.add(e);o.push({t:e,ok:false})}}
   return{k,type:"mc",listen:he,ins:"What does it mean?",o:bkOrder(o),a:en,why:"",full:{he,en},rev:1}}}}
// one or two versions of a line ("to a man // to a woman"), each with its own audio
function bkLines(txt,en,tags){const a=String(txt).split(" // ");tags=bkVar(a,tags);return a.map((x,i)=>`<div class=bklrow><span class="bql bkhe" dir=rtl>${/\{/.test(x)?bkTN(x):bkS(x,"",en||"")}</span>${a.length>1?`<small class=bklt>${tags[i]||""}</small>`:""}${/…/.test(x)||/^[\u05D0-\u05EA](-[\u05D0-\u05EA])+$/.test(bkPlainN(x).trim())?"":auBtn(bkPlainN(x))}</div>`).join("")}
addEventListener("load",()=>{try{bkChapters()}catch(e){}});
// five sentences of the chapter to listen to
function bkListen(c,id){const all=[];c.secs.forEach(s=>{if(s.nohw||s.plain||/^For later/.test(s.t))return;s._rows.forEach(r=>{const f=r.split("|").map(x=>x.trim());
   if(s.type=="mc"&&f[2]!="—"){const full=f[1].replace(/_{3,}/,f[2]).replace(/[.]$/,"");if(full.split(" ").length>1)all.push([f[1].replace(/_{3,}/,f[2]),f[0]])}
   else if(s.type=="build")all.push([f[1].split("//")[0].trim(),f[0]])})});
 const seen=new Set(),u=all.filter(x=>!seen.has(x[1])&&seen.add(x[1]));if(u.length<4)return null;
 const n=Math.min(5,u.length),st=u.length/n,pick=[...Array(n)].map((_,i)=>u[Math.floor(i*st+st/2)]);
 return{t:"Listen",lead:"Play the sentence and choose what it means. Try it without looking at the Hebrew.",keys:pick.map((_,i)=>id+"|L:"+i),make:k=>{const i=+k.split(":").pop(),[he,en]=pick[i],o=[{t:en,ok:true}];bkShuf(u.filter(x=>x[1]!=en)).slice(0,2).forEach(x=>o.push({t:x[1],ok:false}));
   return{k,type:"mc",listen:he,ins:"What does it mean?",o:bkOrder(o),a:en,why:"",full:{he,en},rev:1}}}}
const BKPRX=[["אֲנִי","I"],["אַתָּה","you (a man)"],["אַתְּ","you (a woman)"],["הוּא","he"],["הִיא","she"],["אֲנַחְנוּ","we"],["אַתֶּם","you (men, or a group)"],["אַתֶּן","you (women)"],["הֵם","they (men, or a group)"],["הֵן","they (women)"]];
// a person table in the First and Foremost layout: singular above, plural below;
// first person in the middle, masculine on the right, feminine on the left
function bkParad(cells,nl){const c=i=>{const x=cells[i]||{};return `<div class="bkpgc${i==0||i==5?" one":""}">${nl?"":`<small class=bkpgp data-nonk=1 dir=rtl>${BKPRX[i][0]}</small>`}<span class=bkpgh dir=rtl>${x.h||"—"}</span>${x.t?`<small class=bkpgt>${esc(x.t)}</small>`:""}${x.g?`<small class=bkpgm>${esc(x.g)}</small>`:""}</div>`};
 const blk=(n,o)=>`<div class=bkpgb><div class=bkpgl>${n}</div><div class=bkpgg>${c(o)}${c(o+1)}${c(o+2)}${c(o+3)}${c(o+4)}</div></div>`;
 return `<div class=bkpg><div class=bkpgk><span>masculine</span><span>feminine</span></div><div class="bkpgk k2"><span>masculine</span><span>feminine</span></div>${blk("Singular",0)}${blk("Plural",5)}</div>`}
// cells from tokens: {he|tr|gloss} … ; the person part of the meaning is shown by the place, so it leaves the gloss
// what changes from form to form: the ending (past), or the front letter and the ending (future). Coloured.
const bkNormL=s=>String(s).replace(/[\u0591-\u05C7]/g,"").replace(/ך/g,"כ").replace(/ם/g,"מ").replace(/ן/g,"נ").replace(/ף/g,"פ").replace(/ץ/g,"צ");
function bkChgMark(base,fut){const B=bkNormL(base);return w=>{const pos=[];for(let i=0;i<w.length;i++)if(/[\u05D0-\u05EA]/.test(w[i]))pos.push(i);
  const L=pos.map(i=>bkNormL(w[i])).join(""),sp=x=>`<span class=bkdelta>${esc(x)}</span>`;if(L.length<2)return esc(w);
  if(fut){const a=L[0]!=B[0]?1:0,last=L.length-1,ch=L[last],suf=last>a&&"יו".includes(ch)&&ch!=B[B.length-1]?pos[last]:-1,e1=a?pos[1]:0;
   return (a?sp(w.slice(0,e1)):"")+(suf<0?esc(w.slice(e1)):esc(w.slice(e1,suf))+sp(w.slice(suf)))}
  let p=0,q=0;while(p<L.length&&q<B.length){if(L[p]==B[q]){p++;q++}else if(B[q]=="י"&&q>0&&q<B.length-1)q++;else break}
  return p>=L.length?esc(w):esc(w.slice(0,pos[p]))+sp(w.slice(pos[p]))}}
function bkPChg(v){const fut=v.root=="future";if(!fut&&v.root!="past")return f=>bkPCell(f);const m=String(v.f[3]).match(/\{([^{}|]+)\|/),mk=m?bkChgMark(m[1],fut):null;return f=>bkPCell(f,mk)}
function bkPCell(f,mark){const T=[...String(f).matchAll(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g)];if(!T.length)return{h:esc(f)};
 const g=T.length==1?T[0][3].split(" · ")[0].replace(/\s*\((to )?(a man|a woman|men, or a group|women|a group)\)/g,"").trim():"";
 return{h:T.map(t=>bkWN(t[1],"",t[3],1,T.length==1?mark:null)).join(" "),t:T.map(t=>t[2]).join(" "),g}}
// vowelled spelling of a plain word, by its sound: from the Book's own words, and a few checked by hand
let BKVOWM=null;const BKVOW2={"איתך|itcha":"אִיתְּךָ","איתך|itach":"אִיתָּךְ","איתה|ita":"אִיתָּהּ","איתנו|itanu":"אִיתָּנוּ","איתכם|itchem":"אִיתְּכֶם","איתכן|itchen":"אִיתְּכֶן","איתם|itam":"אִיתָּם","איתן|itan":"אִיתָּן",
 "בי|bi":"בִּי","בך|becha":"בְּךָ","בך|bach":"בָּךְ","בה|ba":"בָּהּ","בנו|banu":"בָּנוּ","בכם|bachem":"בָּכֶם","בכן|bachen":"בָּכֶן","בהם|bahem":"בָּהֶם","בהן|bahen":"בָּהֶן",
 "עלינו|aleinu":"עָלֵינוּ","עליכם|aleichem":"עֲלֵיכֶם","עליכן|aleichen":"עֲלֵיכֶן","עליהם|aleihem":"עֲלֵיהֶם","עליהן|aleihen":"עֲלֵיהֶן","אלינו|eleinu":"אֵלֵינוּ","אליהם|aleihem":"אֲלֵיהֶם","אליהן|aleihen":"אֲלֵיהֶן",
 "לידך|leyadcha":"לְיָדְךָ","לידך|leyadech":"לְיָדֵךְ","לידה|leyada":"לְיָדָהּ","לידנו|leyadenu":"לְיָדֵנוּ","לידכם|leyadchem":"לְיַדְכֶם","לידכן|leyadchen":"לְיַדְכֶן","לידם|leyadam":"לְיָדָם","לידן|leyadan":"לְיָדָן"};
function bkVow(w,tr){const k=w+"|"+tr;if(BKVOW2[k])return BKVOW2[k];if(!BKVOWM){BKVOWM=new Map();try{const src=JSON.stringify(typeof BKSP!="undefined"?BKSP:[]);for(const x of src.matchAll(/\{([^{}|]+)\|([^{}|]*)\|[^{}]*\}/g))BKVOWM.set(x[1].replace(/[\u0591-\u05C7]/g,"")+"|"+x[2],x[1])}catch(e){}}return BKVOWM.get(k)||null}
// the app's preposition data (9 rows, "you" shared) → ten places, with vowels fitted from the sound
function bkWprPar(p){if(!p||!p.F||p.F.length!=9||typeof WP=="undefined")return "";const W=[0,1,1,2,3,4,5,6,7,8],tp=String(p.F[1].t).split(" / ");
 return bkParad(W.map((wi,i)=>{const f=p.F[wi],tr=wi==1?(tp[i==1?0:1]||tp[0]):f.t,tt=String(tr).split(" "),ws=String(f.h).split(" ");
  const v=ws.map((w,j)=>{const t1=tt[tt.length-ws.length+j]||tr;let r=bkVow(w,t1);if(!r)try{r=typeof nkFit=="function"?nkFit(w,t1):null}catch(e){}return esc(r||w)}).join(" ");
  const lab=(f.m||(p.o=="pos"?WP[wi][2]:p.o=="sub"?WP[wi][1]:WP[wi][3])||"").replace(/\s*\(.*\)/,"");
  return{h:`<span data-nonk=1>${v}</span>`,t:tr,g:p.o=="sub"?"":lab}}))}
// a table whose rows are the persons (אני … הן; "אתם / אתן" may share a row) → ten places
const BKPRP=["אני","אתה","את","הוא","היא","אנחנו","אתם","אתן","הם","הן"];
function bkPersonCells(rows,mk){const cells=Array(10).fill(null);for(const r of rows){const ix=String(r.p).replace(/[\u0591-\u05C7]/g,"").split("/").map(x=>BKPRP.indexOf(x.trim()));if(ix.some(i=>i<0))return null;ix.forEach(i=>cells[i]=mk(r))}return cells.every(Boolean)?cells:null}
const BKPRG=[/\b(me|my|mine|I)\b/,/to a man/,/to a woman/,/\b(him|his|he|it)\b/,/\b(her|hers|she)\b/,/\b(us|our|ours|we)\b/,/men, or a group/,/women/,/men, or a group/,/women/];
const BKPRN=[["אֲנִי / אַתָּה / הוּא","a man"],["אֲנִי / אַתְּ / הִיא","a woman"],["אֲנַחְנוּ / אַתֶּם / הֵם","men, or a group"],["אֲנַחְנוּ / אַתֶּן / הֵן","women"]];
function bkSpLearn(L){const gp=L.u&&BKUFIRST[L.u]==L.n?bkGoals(L.u,0):"";return gp+bkSpLearn0(L)}
function bkSpLearn0(L){const w=L.w.length?`<div class=bkab><div class=bkabc><div class=bkabw dir=rtl style="border-top:0;margin-top:0">${L.w.map(w=>`<span class=bkabx>${bkWN(w[0],w[1],w[2])}<small>${esc(w[2].split(" · ")[0])}</small></span>`).join("")}</div></div></div>`:"";
 const r=`<div class=bkrule><span class=bktag>${L.w.length?"How to say it":"Where you are now"}</span>${L.p.map(x=>`<div class=bkpt>${bkProse(x)}</div>`).join("")}</div>`;
 const t=L.tb&&L.tb.length?`<div class=bkvtg>${L.tb.map(v=>`<div class="bkcard bkvt"><div class=bkvth><span class=bkhe dir=rtl>${bkTN(v.inf)}</span><small data-nonk=1 dir=rtl>${esc(v.root)}</small></div>${v.k=="x"&&v.f.length==10&&(v.root=="past"||v.root=="future")?`<p class=bkleg data-nonk=1>The <span class=bkdelta>coloured</span> part is ${v.root=="past"?"the ending. It is the only part that changes":"what changes: the letter in front, and the ending"}.</p>`:""}${v.k=="x"&&v.f.length==10?bkParad(v.f.map(bkPChg(v))):`<table>${v.f.map((f,i)=>{const P=(v.k=="x"?BKPRX:BKPRN)[i]||["",""];return `<tr><td class=bkvtp><span data-nonk=1 dir=rtl>${P[0]}</span><small>${P[1]}</small></td><td class=bkvtf dir=rtl>${bkTN(f)}</td></tr>`}).join("")}</table>`}</div>`).join("")}</div>`:"";
 return w+r+t}
function bkTalkN(id,d){return `<section class=bksec><div class=bksh2><span class=bknum data-nonk=1>💬</span><h3>Read it together</h3><span style="margin-left:auto">${bkCovBtn(id+"|cov:talk")}</span></div><p class=bklead>A short conversation with the words you know. Read it out loud, one part each. Then swap.</p><div class="bkcard bktalk">${d.map(([w,h,e])=>`<div class=bktl><div class=bktw data-nonk=1>${esc(w)}</div><div class=bktb><div class=bkrow><span class=bkhe dir=rtl>${bkTN(h)}</span>${auBtn(bkPlainN(h))}</div><small>${esc(e)}</small></div></div>`).join("")}</div></section>`}
// whose sentence is it: "f" when the speaker or the one spoken to is a woman, "m" for a man, "" when it doesn't matter
function bkGen(raw,en){const e=String(en||""),h=String(raw||"");
 // the speaker first (אֲנִי + a masculine/feminine form): that is the student
 {const me=h.match(/אֲנִי\|ani\|[^{}]*\}([^.?!]*)/);if(me){const w=me[1].match(/\((a man|a woman|masculine|feminine|m\.|f\.)\)\}/);if(w&&!/(הוּא|הִיא)\|/.test(me[1].slice(0,w.index)))return/^(a man|masculine|m\.)$/.test(w[1])?"m":"f"}}
 // then the one spoken to
 if(/\(to (a )?wom[ae]n\b/.test(e))return"f";if(/\(to (a man|men)\b/.test(e))return"m";
 const F=/אַתְּ(?![א-ת])|\|[^|{}]*\|[^{}]*\(to a woman\)\}/.test(h),M=/אַתָּה|\|[^|{}]*\|[^{}]*\(to a man\)\}/.test(h);
 if(F&&!M)return"f";if(M&&!F)return"m";return""}
// two versions of one sentence: a man's and a woman's, or simply two possible answers
function bkVar(a,tags){if(a.length!=2)return tags;const tk=s=>[...String(s).matchAll(/\{([^{}|]+)\|([^{}|]*)\|([^{}]*)\}/g)],A=tk(a[0]),B=tk(a[1]);if(!A.length)return tags;
 const no=T=>T.some(t=>t[2]=="lo"&&/^no, not|^not/.test(t[3]));if(no(A)!=no(B))return["one answer","another answer"];
 const D=A.filter((t,i)=>!B[i]||B[i][1]!=t[1]).map(t=>t[3].split(" · ")[0]);
 if(/\{אֲנִי\|/.test(a[0])&&D.some(g=>/\((a man|masculine)\)$/.test(g)))return tags;if(D.some(g=>/\(to a man/.test(g)))return["to a man","to a woman"];if(D.some(g=>/^(the |a )?friend/.test(g)))return["a man","a woman"];return tags}
function bkFem(x,vs){if(vs.length==2&&bkVar(vs,["m","f"])[1]=="f"&&/\((a woman|feminine|f\.)\)\}/.test(vs[1])){const n=bkPlainN(vs[1]).trim();x.g="m";x.f={he:n.replace(/[\u0591-\u05C7]/g,"").trim(),n,t:bkTrN(vs[1]),en:x.en,g:"f"}}return x}
// the student's own gender: chosen by the teacher on the warm-up card, or from the name
function bkCurGen(){try{if(typeof TCH!="undefined"&&TCH)return BK.stu?bkStuGen():"";const s=BK.st&&BK.st._gen;if(s&&s.g)return s.g;const nm=(typeof AC!="undefined"&&AC.user?acName():"").trim().split(/\s+/)[0].toLowerCase();return BKGEN[nm]||""}catch(e){return""}}
function bkSpCards(id){const c=BKMAP.get(id);if(!c||!c.sp)return[];if(c._cards)return c._cards;const L=c.sp,out=[],m={},seen=new Set();
 const add=(he,en,key,tr)=>{const vs=he.split(" // ");he=vs[0];if(/…/.test(he)||!en)return;const n=bkPlainN(he).trim(),p=n.replace(/[\u0591-\u05C7]/g,"").trim();if(!p||seen.has(p))return;seen.add(p);(m[key]=m[key]||[]).push(out.length);en=en.split(" → ").pop();out.push(bkFem({he:p,n,t:tr||bkTrN(he),en,g:bkGen(he,en)},vs))};
 const wd=w=>{if(w[0].length>2)add(w[0],w[2].split(" · ")[0],"learn",w[1])};L.w.filter(w=>!w[3]).forEach(wd);
 L.q.forEach((f,i)=>{add(f[0],f[1].split(" / ")[0],"q:"+i);add(f[2],f[3].split(" / ")[0],"q:"+i)});L.s.forEach((f,i)=>add(f[1],f[0],"s:"+i));L.x.forEach((f,i)=>add(f[1],f[0],"x:"+i));L.d.forEach(f=>add(f[1],f[2],"talk"));L.w.filter(w=>w[3]).forEach(wd);
 c._cm=m;return c._cards=out}
function bkTalk(tk){return `<section class=bksec><div class=bksh2><span class=bknum data-nonk=1>💬</span><h3>Read it together</h3><span style="margin-left:auto">${bkCovBtn(BK.ch+"|cov:talk")}</span></div><p class=bklead>A short conversation with what you learned. Read it out loud, one line each.</p><div class="bkcard bktalk">${tk.split("\n").map(l=>{const[w,h,e]=l.split("|");return `<div class=bktl><div class=bktw data-nonk=1>${esc(w)}</div><div class=bktb><div class=bkrow><span class=bkhe>${bkS(h,"",e)}</span>${auBtn(h)}</div><small>${esc(e)}</small></div></div>`}).join("")}</div></section>`}
// words and sentences of a hand-written chapter, as review cards
function bkCards(id){if(/^lt\d/.test(id))return bkLtCards(id);{const c0=BKMAP&&BKMAP.get(id);if(c0&&c0.sp)return bkSpCards(id)}const c=BKC[id];if(!c)return[];if(c._cards)return c._cards;const out=[],seen=new Set(),add=(he,t,en)=>{const n=he.replace(/[*\[\]]/g,"").trim();he=n.replace(/[\u0591-\u05C7]/g,"").trim();en=(en||"").replace(/<[^>]+>|\{[^}]*\}/g,"").replace(/:\s*$/,"").trim();if(!he||!en||/[←·…]/.test(he)||seen.has(he))return;seen.add(he);out.push({he,n:/[\u0591-\u05C7]/.test(n)?n:"",t:t||bkTrMap(he,en).join(" "),en,g:bkGen(n,en)})};
 const walk=bs=>bs.forEach(b=>{if(b[0]=="tbl"&&!b[3])b[2].split("\n").forEach(r=>{const i1=r.indexOf("|"),i2=r.indexOf("|",i1+1);add(r.slice(0,i1),r.slice(i1+1,i2),r.slice(i2+1))});
  else if(b[0]=="ex")b[1].split("\n").forEach(r=>{const[h,e]=r.split("|");add(h,"",e)});else if(b[0]=="rule")walk(b[3]);
  else if(b[0]=="ab"){c._ab={};let n=0;b[1].split("\n").forEach(r=>{const f=r.split("|");n++;const st=out.length;for(let i=4;i+2<f.length+1;i+=3)if(f[i])add(f[i],f[i+1],f[i+2]);c._ab["L"+n]=[...Array(out.length-st)].map((_,j)=>st+j);
   const br=typeof BKABR!="undefined"&&BKABR[n];if(br){const s2=out.length;br.forEach(([h,e])=>add(bkPlainN(h),bkTrN(h),e));c._ab["B"+n]=[...Array(out.length-s2)].map((_,j)=>s2+j)}})}});
 walk(c.learn);return c._cards=out}
function bkLtCards(id){const c=BKMAP.get(id);if(!c)return[];if(c._cards)return c._cards;const out=[],m={};
 const add=(he,t,en,key)=>{const vs=he.split(" // ");he=vs[0];if(/…/.test(he))return;const n=bkPlainN(he).trim(),p=n.replace(/[\u0591-\u05C7]/g,"").trim();if(!p||!en)return;(m[key]=m[key]||[]).push(out.length);out.push(bkFem({he:p,n:/[\u0591-\u05C7]/.test(n)?n:"",t:t||(/\{/.test(he)?bkTrN(he):bkTrMap(p,en).join(" ")),en,g:bkGen(he,en)},vs))};
 if(c.lq){c.lq.forEach((f,i)=>{add(f[0],"",f[1],"q:"+i);add(f[2],"",f[3],"q:"+i)});c.ls.forEach((f,i)=>add(f[1],"",f[0],"s:"+i))}
 else{c.la.forEach((r,i)=>{const f=r.split("|");add(f[0],"",f[2],"a:"+i);add(f[1],"",f[3],"a:"+i)});c.ly.forEach((r,i)=>{const f=r.split("|");add(f[1],"",f[0],"y:"+i)})}
 c._cm=m;return c._cards=out}
function bkPracIds(ch){
 if(ch.verbs){const s=BK.vs[ch.id],v=ch.verbs.find(x=>x.id==(s&&s.v))||ch.verbs[0];return TENSES.flatMap(([t])=>(t=="imperative"&&!v.imp)||(t=="present"&&v.np)?[]:ALLOW(v,t).map(i=>v.id+":"+t+":"+i))}
 const id=ch.id,k=id.slice(3);
 if(id.startsWith("pr-"))return WP.map((_,i)=>wkey("prep",k,i));
 if(id.startsWith("aj-"))return ADJ.flatMap((a,i)=>a.g==k?[0,1,2,3].map(f=>wkey("adj",i,f)):[]);
 if(id.startsWith("tp-"))return TPL.flatMap((x,i)=>x.g==k?[wkey("tp",i)]:[]);
 if(id.startsWith("nm-"))return NALL.filter(([x])=>x.r==k).map(([x,g])=>wkey("num",x.n,g));
 if(id=="qw")return QW.flatMap((w,wi)=>w.s.map((_,si)=>wkey("q",wi,si)));
 if(id=="imp")return WI.flatMap((v,vi)=>[0,1,2].map(f=>wkey("imp",vi,f)));
 if(id.startsWith("ph-"))return WPH.flatMap((x,i)=>x.c==k?[wkey("ph",i)]:[]);
 if(ch.hand||ch.lt)return bkCards(id).map((_,i)=>"w:bk:"+id+":"+i);
 return[]}
function bkCpSecs(cid,src){const picks=[];src.forEach(c=>{if(c.verbs)return;const ss=bkSecs(c).filter(s=>!/^(For later|Listen)/.test(s.t)&&s.keys.length);if(!ss.length)return;
   const a=ss[0],b=ss[1]||ss[0];[[a,1],[b,b==a?4:0],[a,a.keys.length-1]].forEach(([s,i])=>{const k=s.keys[Math.min(i,s.keys.length-1)];if(!picks.some(p=>p.k==k))picks.push({s,k})})});
 const use=picks.length>12?picks.filter((_,i)=>i%Math.ceil(picks.length/12)==0).slice(0,12):picks;
 return[{t:"Mixed questions",lead:"No hurry. Take one at a time.",keys:use.map((_,i)=>cid+"|a:"+i),make:k=>{const p=use[+k.split(":").pop()],o=Object.assign({},p.s.make(p.k));o.k=k;if(o.o)o.o=bkOrder(o.o);return o}}]}
const bkPossIds=()=>WN.slice(0,9).map((_,i)=>wkey("poss",i,i%9));
// chapter helpers
function bkSecs(ch){if(!BK.built.has(ch.id))BK.built.set(ch.id,ch.secs?ch.secs():[]);return BK.built.get(ch.id)}
function bkKeys(ch){return ch.verbs?Object.keys(BK.st).filter(k=>k.startsWith(ch.id+"|")):bkSecs(ch).flatMap(s=>s.keys)}
// lesson progress: a part counts when it was practised or ticked "Covered" in a lesson (the overview and the "Before you start" part count too)
function bkDoneOrCov(k){return bkDone(k)||bkCovOn(bkCovKey(k))}
function bkCount(ch){if(ch.verbs){const ks=bkKeys(ch).filter(bkDone);return{d:ks.length,n:0}}
 if(ch.id=="alef"){const cv=(bkCovAll().alef||[]).length,n=22+Object.keys(typeof BKABR!="undefined"?BKABR:{}).length,ks=bkKeys(ch),dk=ks.filter(bkDone).length;
  return ks.length&&dk/ks.length>cv/n?{d:dk,n:ks.length}:{d:Math.min(cv,n),n}}
 const ks=bkKeys(ch),ex=[];if(ch.learn&&!ch.lt&&!ch.cp)ex.push(ch.id+"|cov:learn");if(ch.talk)ex.push(ch.id+"|cov:talk");
 return{d:ks.filter(bkDoneOrCov).length+ex.filter(bkCovOn).length,n:ks.length+ex.length}}
function bkItem(sec,k){if(!BK.items.has(k))BK.items.set(k,sec.make(k));return BK.items.get(k)}

/* ---------- verbs ---------- */
function bkVintro(){
 const pool=[];[...new Set(V.map(v=>v.n))].forEach(g=>pool.push(...V.filter(v=>v.n==g&&!v.third).slice(0,3)));
 const uniq=(v,t,i)=>{const h=(t=="infinitive"?v.infinitive:v[t][i]).h;let n=0;["present","past","future"].forEach(x=>v[x].forEach(f=>{if(f.h==h)n++}));if(v.infinitive.h==h)n++;(v.imp||[]).forEach(f=>{if(f.h==h)n++});return n==1};
 const pickForm=(v,t,seed)=>{if(t=="infinitive")return 0;const n=v[t].length;for(let j=0;j<n;j++){const i=(seed+j)%n;if(uniq(v,t,i))return i}return -1};
 const A=[],B=[],ts=["past","future","present","infinitive","future","past","present"];
 for(let j=0;j<14;j++){const v=pool[(j*5+1)%pool.length],t=ts[j%ts.length],i=pickForm(v,t,j*2+1);if(i>=0)A.push({v,t,i})}
 for(let j=0;j<12;j++){const v=pool[(j*4+2)%pool.length],t=j%2?"future":"past",i=pickForm(v,t,j*3);if(i>=0)B.push({v,t,i})}
 const TL={present:"Present",past:"Past",future:"Future",infinitive:"Infinitive"};
 return[{t:"Which tense is it?",lead:"Look at the endings and the first letter. Past, present, future or infinitive?",keys:A.map((_,j)=>"vintro|a:"+j),make:k=>{const{v,t,i}=A[+k.split(":").pop()],f=t=="infinitive"?v.infinitive:v[t][i];
   return{k,type:"mc",he:f.h,hetr:f.t,rev:1,o:bkOrder(Object.keys(TL).map(x=>({t:TL[x],ok:x==t}))),a:TL[t],why:f.t+" · "+vgloss({v,t,i})+(t=="past"?" · the ending shows the past":t=="future"?" · the letter at the front shows the future":t=="infinitive"?" · it starts with ל":" · no person ending: the present")}}},
  {t:"Who is doing it?",lead:"The ending, or the letter at the front, tells you who.",keys:B.map((_,j)=>"vintro|b:"+j),make:k=>{const{v,t,i}=B[+k.split(":").pop()],f=v[t][i],lab=x=>vgloss({v,t,i:x});
   const seen=new Set([f.h]),o=[{t:lab(i),ok:true}];bkShuf(v[t].map((_,x)=>x)).forEach(x=>{if(o.length<4&&!seen.has(v[t][x].h)){seen.add(v[t][x].h);o.push({t:lab(x),ok:false})}});
   return{k,type:"mc",he:f.h,hetr:f.t,rev:1,o:bkOrder(o),a:lab(i),why:f.t+" · "+(t=="past"?"past":"future")+" of "+v.infinitive.h+" ("+v.en[0]+")",whyhe:1}}}]}
function bkVerbSecs(ch,v,t){
 const pre=ch.id+"|"+v.id+":"+t+":",al=ALLOW(v,t),forms=t=="infinitive"?[v.infinitive]:t=="imperative"?(v.imp||[]):v[t];
 const sent=(i,lv)=>{const key=pre+"S"+i+lv;if(!BK.items.has(key))BK.items.set(key,S(v,t,i,lv));return BK.items.get(key)};
 const others=()=>{const o=[];["present","past","future"].forEach(x=>{if(x!=t)v[x].forEach(f=>o.push(f))});if(t!="infinitive")o.push(v.infinitive);return o};
 const secs=[];
 secs.push({t:t=="infinitive"?"Use the infinitive":"Choose the right form",lead:t=="infinitive"?"After a helper verb, choose the infinitive.":"Look at who is doing it, and choose the form.",
  keys:(t=="infinitive"?[2,3,4]:al).map(i=>pre+"a"+i),make:k=>{const i=+k.split(":a").pop(),s=t=="infinitive"?sent(0,i):sent(i,2),f=s.f;
   const seen=new Set([f.h]),o=[{t:f.h,tr:f.t,r:1,ok:true}];
   bkShuf(forms).forEach(x=>{if(o.length<4&&!seen.has(x.h)){seen.add(x.h);o.push({t:x.h,tr:x.t,r:1,ok:false})}});
   bkShuf(others()).forEach(x=>{if(o.length<4&&!seen.has(x.h)){seen.add(x.h);o.push({t:x.h,tr:x.t,r:1,ok:false})}});
   const who=s.pro?s.pro[0]+" ("+s.pro[1]+(s.pro[2]?", "+s.pro[2]:"")+")":"";
   return{k,type:"mc",en:s.en,he:(s.hp+" ____"+s.hq).trim(),o:bkOrder(o),a:f.h,why:(who?who+" + ":"")+(BKTN.find(x=>x[0]==t)[1]).toLowerCase()+" → "+f.h+" · "+f.t,whyhe:1,full:{he:s.he,en:s.en}}}});
 const labs=new Set(al.map(i=>vgloss({v,t,i})));
 if(t!="infinitive"&&labs.size>=3)secs.push({t:"Who is it?",lead:"Read the form and choose who it is about.",keys:al.filter((i,n,a)=>a.findIndex(x=>forms[x].h==forms[i].h)==n).map(i=>pre+"w"+i),make:k=>{const i=+k.split(":w").pop(),f=forms[i];
   const same=al.filter(x=>forms[x].h==f.h),lab=same.map(x=>vgloss({v,t,i:x})).join(" / "),seen=new Set([f.h]),o=[{t:lab,ok:true}];
   bkShuf(al).forEach(x=>{if(o.length<4&&!seen.has(forms[x].h)){seen.add(forms[x].h);o.push({t:al.filter(y=>forms[y].h==forms[x].h).map(y=>vgloss({v,t,i:y})).join(" / "),ok:false})}});
   if(o.length<3)bkShuf(["present","past","future"].filter(x=>x!=t)).forEach(x=>{const j=Math.random()*v[x].length|0;if(o.length<4&&!seen.has(v[x][j].h)){seen.add(v[x][j].h);o.push({t:vgloss({v,t:x,i:j}),ok:false})}});
   return{k,type:"mc",he:f.h,hetr:f.t,rev:1,o:bkOrder(o),a:lab,why:f.h+" · "+f.t,whyhe:1}}});
 const say=t=="infinitive"?[3]:al.length>4?[0,3,5,al[al.length-1]].filter(i=>al.includes(i)):al.slice(0,3);
 secs.push({t:"Say it in Hebrew",lead:"Say the sentence out loud. Then tap to check yourself.",keys:say.map(i=>pre+"s"+i),make:k=>{const i=+k.split(":s").pop(),s=t=="infinitive"?sent(0,i):sent(i,3);
   return{k,type:"flip",pe:s.en,f:s.he,en:"",labs:["English","Hebrew"],fen:s.en}}});
 return secs}

/* ---------- rendering: one exercise card ---------- */
const BK_FLAG='<svg width=15 height=15 viewBox="0 0 24 24" fill="currentColor" aria-hidden=true><path d="M5 3v18h2v-7h5l1 2h6V5h-5l-1-2z"/></svg>';
function bkTools(it,r,au){return `<span class=bqtools>${au||""}<button type=button class="bqi${r&&r.f?" on":""}" data-bk=flag data-k="${bkAttr(it.k)}" aria-label="Mark for review" data-tip="${r&&r.f?"Marked for review":"Mark for review"}">${BK_FLAG}</button>${r&&r.d?`<button type=button class=bqi data-bk=redo data-k="${bkAttr(it.k)}" aria-label="Try again" data-tip="Try again">↺</button>`:""}</span>`}
function bkChip(o,i,it,r){const done=r&&r.d,wrong=r&&r.w&&r.w.includes(o.t),tr=o.r?(o.tr||bkTrOf(o.t)):"";
 return `<button type=button class="${o.r?"hw ":""}bkchip${o.r?"":" en"}${done&&o.ok?" good":""}${wrong?" bad":""}" data-bk=opt data-k="${bkAttr(it.k)}" data-i=${i}${done||wrong?" disabled":""}><span${/^[\u05D0-\u05EA]$/.test(o.t)?" data-nonk=1":""}>${esc(o.t)}</span>${tr?`<small class=hwt>${esc(tr)}</small>`:""}</button>`}
function bkCard(it,n){const h=bkCard0(it,n),cb=bkCovBtn(bkCovKey(it.k));if(!cb)return h;const i=h.indexOf(">")+1;return h.slice(0,i)+`<div class=bkabtk>${cb}</div>`+h.slice(i)}
function bkCard0(it,n){const r=BK.st[it.k]||null,done=r&&r.d,cls=`bq${done?" done":""}${r&&r.w&&r.w.length&&!done?" miss":""}${r&&r.f?" flag":""}${BK.here==it.k?" here":""}`;
 const num=`<span class=bqn>${n}.</span>`;
 if(it.type=="mc"){
  const heLine=it.listen&&!done?`<div class=bklisten>${auBtn(it.listen,1)}<span class=bkhe dir=rtl>${bkS(it.listen,"",it.a)}</span></div>`:it.plain?`<div class=bkbig${it.he.length<=2?" data-nonk=1":""}>${esc(it.he)}</div>`:it.hetr?`<div class=bkbig style="font-size:1.9rem">${bkW(it.he,it.hetr,"")}</div>`:it.nohw?`<div class="bql bkhe" dir=rtl>${esc(it.he).replace(/_{3,}/g,'<span class=bkblank></span>')}</div>`:
   done&&it.full?`<div class="bql bkhe full" dir=rtl>${bkS(it.full.he,it.full.tr,it.full.en)}</div>`:it.he?`<div class="bql bkhe" dir=rtl${it.rev?' style="font-size:1.45rem"':""}>${bkS(it.he,it.ptr||"",it.en||"")}</div>`:"";
  const heOpts=it.o.some(o=>o.r);
  let why="";
  if(done)why=`<div class=bqw>✓ ${it.why?bkWhy(it.why):"Correct!"}</div>`+(it.full&&it.full.en&&(!it.en||it.rev)?`<div class=bqf>${esc(it.full.en)}</div>`:"");
  else if(r&&r.w&&r.w.length)why=`<div class="bqw bad">Not quite. Try again!</div>`;
  return `<div class="${cls}" data-bq="${bkAttr(it.k)}"><div class=bqt><div>${num}<span class=bqe>${it.en?(it.enh?it.en:esc(it.en)):esc(it.ins||"")}</span></div>${bkTools(it,r,done&&it.full?auBtn(it.full.he):"")}</div>${it.src?`<div class=bksrc>${esc(it.src)}</div>`:""}${heLine}<div class=bqc dir=${heOpts?"rtl":"ltr"}>${it.o.map((o,i)=>bkChip(o,i,it,r)).join("")}</div>${why}</div>`}
 if(it.type=="build"){
  if(done)return `<div class="${cls}" data-bq="${bkAttr(it.k)}"><div class=bqt><div>${num}<span class="bqe big">${esc(it.en)}</span></div>${bkTools(it,r,auBtn(it.a[0]))}</div><div class="bkline ok bkhe">${bkS(r.ok||it.a[0],"",it.en)}</div><div class=bqw>${r.sh?"Here is the answer. Say it out loud!":"✓ Excellent!"}</div></div>`;
  if(!it._w){const ws=it.a[0].split(" "),tm=bkTrMap(it.a[0],it.en),hm=bkHvMap(it.a[0],it.en);it._w=bkShuf(ws.map((w,i)=>({w,tr:tm[i]||"",g:bkTileCtx(ws,i,it.en)||bkGloss(w,hm[i])})).concat(it.x.map(w=>({w,tr:bkTrOf(w),g:bkGloss(w,"*")}))))}
  return `<div class="${cls}" data-bq="${bkAttr(it.k)}"><div class=bqt><div>${num}<span class="bqe big">${esc(it.en)}</span></div>${bkTools(it,r)}</div><div class=bkline></div><div class=bktiles>${it._w.map((x,j)=>`<button type=button class="hw bktile" data-bk=tile data-k="${bkAttr(it.k)}" data-j=${j}><span>${esc(x.w)}</span>${x.tr?`<small class=hwt>${esc(x.tr)}</small>`:""}<small class=bkg>${esc(x.g!=null?x.g:bkGloss(x.w))}</small></button>`).join("")}</div><div class=bkbtns><button type=button class=bkbtn data-bk=bchk data-k="${bkAttr(it.k)}">Check</button><button type=button class="bkbtn gh" data-bk=bclr data-k="${bkAttr(it.k)}">Clear</button><button type=button class="bkbtn gh" data-bk=bshow data-k="${bkAttr(it.k)}">Show answer</button></div>${r&&r.w&&r.w.length?`<div class="bqw bad">Almost! Check the word order and the forms.</div>`:""}</div>`}
 // flip
 const open=done||it._open;
 return `<div class="${cls} bkflip" data-bq="${bkAttr(it.k)}"><div class=bqt><div>${num}<span class=bklab>${esc(it.labs[0])}</span></div>${bkTools(it,r)}</div>${it.p?bkLines(it.p,it.pen||"",["to a man","to a woman"]):`<div class="bqe big" style="margin:4px 0 8px">${esc(it.pe)}</div>`}${open?`<div class=bkans><div class=bqt><span class=bklab>${esc(it.labs[1])}</span></div>${bkLines(it.f,it.fen||"",["a man says","a woman says"])}${it.en?`<div class=bqe style="margin:4px 0 8px">${esc(it.en)}</div>`:""}<div class=bkbtns><button type=button class="bkbtn${done&&r.r?"":" gh"}" data-bk=fgot data-k="${bkAttr(it.k)}"${done?" disabled":""}>${it.btn?"That went well ✓":"I got it ✓"}</button><button type=button class="bkbtn gh" data-bk=fmiss data-k="${bkAttr(it.k)}"${done?" disabled":""}>${it.btn?"Needs more practice":"Not yet"}</button></div></div>`:`${(()=>{const a=it.aen||(it.en&&it.en.indexOf(" → ")>0?it.en.split(" → ").pop():"");return a?`<div class=bkaen><span class=bklab>${esc(it.labs[1]&&!/^(Hebrew|)$/.test(it.labs[1])?it.labs[1]:"Answer")}</span><span class=bkaent>${esc(a)}</span></div>`:""})()}<div class=bkbtns><button type=button class=bkbtn data-bk=frev data-k="${bkAttr(it.k)}">${it.btn||"Show the "+esc(it.labs[1]=="Hebrew"?"Hebrew":(it.labs[1]||"answer").toLowerCase())}</button></div>`}</div>`}
const bkWhy=s=>esc(s).replace(/[\u05D0-\u05EA][\u05D0-\u05EA\u0591-\u05C7־'׳ ]*[\u05D0-\u05EA]|[\u05D0-\u05EA]/g,m=>`<span class=bkin dir=rtl>${m}</span>`);
// a tile's meaning: hv = the reading the sentence gives it (from hwPick); "*" = a trap tile with no sentence, so a spelling with two readings shows both
function bkGloss(w,hv){const k=hwKey(w),e=LEX.get(k),vs=vfm().get(k)||[];const cut=g=>{g=g||"";let c=g.split(/ — | · |, |;|\/| \(/)[0].trim().replace(/^(We|You|They) was\b/,"$1 were");const m=/\((m\.|f\.|pl\.|m\. pl\.|f\. pl\.)\)/.exec(g.split(/ — | · |;|\//)[0]);if(m&&!c.includes(m[0]))c+=" "+m[0];return c};
 if(hv&&hv!="*"){if(hv.startsWith("v:")){const[,t,i,x]=hv.split(":"),o=vs.find(o=>o.t==t&&o.i==+i);if(o){if(x&&o.v.id=="haya"){const w=t=="past"?(o.i>4?"were":"was"):"will be";return (o.i==4?"it (f.) ":o.i==3?"it ":"they ")+w}return cut(vgloss(o)).slice(0,22)}}
  if(hv.startsWith("lx:")&&e&&e.alts){const a=e.alts[+hv.slice(3)];if(a)return cut(a.g).slice(0,22)}
  if(typeof HOMV!="undefined"&&HOMV[hv])return cut(HOMV[hv][1]).slice(0,22)}
 if(hv=="*"&&vs.length&&vs[0].v.id=="haya"){const H={"היה":"he / it was","הייתה":"she / it (f.) was","יהיה":"he / it will be","תהיה":"she / it (f.) will be"};if(H[k])return H[k]}
 if(hv=="*"&&k=="אל")return"to / don't";if(hv=="*"&&k=="את")return"you (f.) / object marker";
 if(hv=="*"&&!e&&vs.length>1){const gs=[...new Set(vs.filter(o=>o.t!="imperative").map(o=>vgloss(o).split(/ — | · |, |;|\/| \(/)[0].trim().replace(/^You will/,"you (m.) will").replace(/^She /,"she ").replace(/^He /,"he ")))];if(gs.length==2){const[a,b]=gs,ra=a.split(" "),rb=b.split(" ");let n=0;while(n<ra.length&&n<rb.length&&ra[ra.length-1-n]==rb[rb.length-1-n])n++;if(n)return (ra.slice(0,ra.length-n).join(" ")+" / "+rb.slice(0,rb.length-n).join(" ")+" "+ra.slice(ra.length-n).join(" ")).slice(0,26)}}
 let g=e?(e.alts?e.alts[0].g:e.g):"";if(!g&&vs.length)g=vgloss(vs[0]);return cut(g).slice(0,28)}
// a tile whose meaning comes from the words around it (אַף אֶחָד, בֵּית הַסֵּפֶר, יָקָר מִדַּי, אֲנִי רוֹצֶה…)
function bkTileCtx(ws,i,en){const K=ws.map(w=>hwKey(w)),k=K[i],nx=K[i+1]||"",pv=K[i-1]||"",E=(en||"").toLowerCase();
 if(k=="אף"&&nx=="אחד")return"no (+ one = nobody)";if(k=="אחד"&&pv=="אף")return"one (no one = nobody)";
 if(k=="אף"&&nx=="פעם")return"never (with פעם)";if(k=="פעם"&&pv=="אף")return"time (with אף = never)";
 if(k=="בית"&&/^ה?ספר$/.test(nx))return"house of (→ school)";if(/^ה?ספר$/.test(k)&&pv=="בית")return"book (→ school)";
 if(k=="אביב"&&pv=="תל")return"Aviv (Tel Aviv)";if(k=="תל"&&nx=="אביב")return"Tel (Tel Aviv)";
 if(k=="ראשון"&&/^ב?יום$/.test(pv))return"first (→ Sunday)";if(k=="שני"&&/^ב?יום$/.test(pv))return"second (→ Monday)";
 if(/^ה?הולדת$/.test(k)&&/^ה?יום$/.test(pv))return"birth (→ birthday)";if(/^ה?בוקר$/.test(k)&&pv=="ארוחת")return"morning (→ breakfast)";
 if(k=="בא"&&/^ל(י|ך|ו|ה|נו|כם|כן|הם|הן)$/.test(nx)&&/feel like|want/.test(E))return"comes (→ feel like)";
 if(k=="עולה"&&/cost/.test(E))return"costs";
 if(k=="מדי"&&pv&&!/^(כל|ב)/.test(pv)&&(/\btoo\b/.test(E)))return"too";
 if(k=="כמה"&&/how much/.test(E))return"how much";
 if(k=="לא"&&nx)return"not";if(k=="השעה"&&/\btime\b/.test(E))return"the time (the hour)";
 const vs=vfm().get(k);if(vs&&vs.length&&pv=="אל"){const o=vs.find(o=>o.t=="future");if(o)return String(o.v.en[1]).split(/, |;|\/| \(/)[0]}
 if(vs&&vs.length&&vs[0].t=="present"&&!LEX.has(k)){let pr="";for(let j=i-1;j>=0&&j>=i-5;j--){const w=K[j].replace(/^ו/,"");if(/^(אני|אתה|את|אנחנו|אתם|אתן|הם|הן|הוא|היא)$/.test(w)){pr=w;break}}
  if(pr&&!/^(הוא|היא)$/.test(pr)){const o=vs.find(o=>o.t=="present");if(o)return String(o.v.en[1]).split(/, |;|\/| \(/)[0]}}
 return""}
function bkHvMap(he,en){const text=he.replace(/[\u0591-\u05C7]/g,""),parts=text.split(/(\s+)/),out=[];parts.forEach((p,i)=>{if(!p.trim())return;const k=hwKey(p);let hv="";if(k&&hwKnown(k)){try{hv=hwPick(k,i,parts,"",{en:en||""}).hv||""}catch(e){}}out.push(hv)});return out}
function bkRedraw(k){const it=BK.items.get(k);if(!it)return;document.querySelectorAll(".bq").forEach(el=>{if(el.dataset.bq===k){const n=(el.querySelector(".bqn")||{}).textContent||"";const d=document.createElement("div");d.innerHTML=bkCard(it,parseInt(n)||"");const nc=d.firstChild;el.replaceWith(nc);try{bkMarkNew(nc)}catch(e){}}});bkProgDraw()}
function bkProgDraw(){const ch=BKMAP&&BKMAP.get(BK.ch);const el=document.getElementById("bkprog");if(el&&ch&&BK.view=="ch"){const c=bkCount(ch);el.innerHTML=ch.verbs?`<span>${c.d} done</span>`:`<span>${c.d} / ${c.n}</span><span class=bkmeter><i style="width:${c.n?c.d/c.n*100:0}%"></i></span>`}
 const sb=document.querySelector(".bks");if(sb){const y=sb.scrollTop;sb.outerHTML=bkSide();const s2=document.querySelector(".bks");if(s2)s2.scrollTop=y}}

/* ---------- sidebar, pages ---------- */
function bkMiss(){return Object.entries(BK.st).filter(([k,r])=>k[0]!="_"&&r&&(r.m||r.f))}
function bkSm(c,n){return n&&n.n&&!c.verbs?`<span class=bksm><i style="width:${Math.min(100,n.d/n.n*100)}%"></i></span>`:""}
// teacher only: tick a lesson as done for the chosen student (even if we did not read everything in it)
const bkDnOn=id=>!!(BK.st._done&&BK.st._done.c&&BK.st._done.c[id]);
function bkTk(c){if(typeof TCH=="undefined"||!TCH)return"";const on=bkDnOn(c.id);return `<button type=button class="bkdn${on?" on":""}" data-bk=done data-id="${bkAttr(c.id)}" aria-pressed=${on} aria-label="Mark as done" title="Mark as done">${on?"✓":""}</button>`}
function bkSide(){const G=bkChapters(),mi=bkMiss().filter(([k,r])=>!(r.d&&r.r&&!r.f)).length;
 return `<aside class="bks${typeof TCH!="undefined"&&TCH?" bkst":""}" aria-label="Book contents"><div class=bksin><div class=bksh><b>Contents</b><button type=button class=bkhide data-bk=side>Hide</button></div>
 <button type=button class="bktop${BK.view=="home"?" on":""}" data-bk=home>📘 Overview</button>
 <button type=button class="bktop${BK.view=="rev"?" on":""}" data-bk=rev>↺ To review${mi?`<i>${mi}</i>`:""}</button>${Object.keys(bkCovAll()).length?`<button type=button class="bktop${BK.view=="cov"?" on":""}" data-bk=covv>✓ What we covered</button>`:""}
 <button type=button class=bkgh data-bk="grp:t" aria-expanded=${BK.ui.open.t===false?"false":"true"}>💬 Let's talk</button><div class=bkgl>${BKLTC.map(c=>{const n=bkCount(c);return `<div class=bkcr>${bkTk(c)}<button type=button class="bkci${BK.view=="ch"&&BK.ch==c.id?" on":""}${n.n&&n.d>=n.n?" full":""}" data-bk="ch:${c.id}"><span>${esc(c.t)}</span><small>${n.d?(n.d>=n.n?"✓":n.d+"/"+n.n):""}</small>${bkSm(c,n)}</button></div>`}).join("")}</div>
 <button type=button class=bkgh data-bk="grp:p" aria-expanded=${BK.ui.open.p===false?"false":"true"}>The path</button><div class=bkgl>${BKPATH.map(c=>{const n=bkCount(c);return `<div class=bkcr>${bkTk(c)}<button type=button class="bkci${BK.view=="ch"&&BK.ch==c.id?" on":""}${n.n&&n.d>=n.n?" full":""}${c.cp?" cp":""}" data-bk="ch:${c.id}"><span>${c.cp?"✓ ":`<i class=bkln>${c.ln}</i>`}${esc(c.t)}</span><small>${c.verbs?(n.d||""):n.d?(n.d>=n.n?"✓":n.d+"/"+n.n):""}</small>${bkSm(c,n)}</button></div>`}).join("")}</div>
 <div class=bkall>All topics</div>
 ${G.map((g,gi)=>{const open=BK.ui.open[gi]!==undefined?BK.ui.open[gi]:false;
  return `<button type=button class=bkgh data-bk="grp:${gi}" aria-expanded=${open?"true":"false"}>${esc(g.t)}</button><div class=bkgl>${g.ch.map(c=>{const n=bkCount(c);return `<div class=bkcr>${bkTk(c)}<button type=button class="bkci${BK.view=="ch"&&BK.ch==c.id?" on":""}${n.n&&n.d>=n.n?" full":""}" data-bk="ch:${c.id}"><span>${esc(c.t)}</span><small>${c.verbs?(n.d||""):n.d?(n.d>=n.n?"✓":n.d+"/"+n.n):""}</small>${bkSm(c,n)}</button></div>`}).join("")}</div>`}).join("")}</div></aside>`}
function bkStuBar(){
 if(typeof TCH=="undefined"||!TCH||!BK.stu)return"";
 const u=BK.stu.startsWith("u:"),hw=u?BK.st._hw:null,who=bkWho();
 const hws=hw&&hw.sent?`<span class=bkhws>Homework sent ${bkDate(hw.sent/1000|0)} · ${hw.d?"<b style='color:var(--ok)'>done ✓</b>":"not done yet"}</span>`:"";
 const warn=u&&BK.cerr?`<small>${BK.cerr=="rules"?"Saving to the student's account is not switched on yet, so this is kept on this device for now.":"Couldn't reach the student's account just now. Kept on this device."}</small>`:"";
 return `<div class=bkstu><button type=button class="bkbtn${BK.hwOpen?"":" gh"} sm" data-bk=hwopen>📌 Send ${esc(who)} what we covered</button>${hws}${warn}</div>${BK.hwOpen?bkHwPanel():""}`}
function bkPick(v){bkFlush();BK.stu=v;BK.cerr="";bkLoad();if(v.startsWith("u:")&&!BK.st._stu){BK.st._stu={d:1,l:bkNow()};BK.dirty._stu=1;bkSave()}BK.items.clear();BK.built.clear();bkUiSave();book();bkPull()}
// chapters worked on in today's lesson (recorded by the teacher)
function bkToday(){const d0=new Date();d0.setHours(0,0,0,0);const s=d0.getTime()/1000,o=[];Object.entries(BK.st).forEach(([k,r])=>{if(k[0]=="_"||!r||r.by!="t"||(r.l||0)<s)return;const c=k.split("|")[0];if(BKMAP.get(c)&&!o.includes(c))o.push(c)});return o}
function bkNextCh(){const p=BK.st._pos,i=p?BKPATH.findIndex(c=>c.id==p.c):-1;for(let j=i+1;j<BKPATH.length;j++)if(!BKPATH[j].cp)return BKPATH[j];return null}
function bkHwPanel(){const nx=bkNextCh(),who=esc(bkWho()),u=BK.stu.startsWith("u:"),L=bkLessons(),days=bkLessonDays(L),d0=days[0],cov=d0?L[d0]:{},n=Object.values(cov).reduce((a,x)=>a+x.length,0),older=days.length-1;
 return `<div class=bkhwp><b>Send ${who} what we covered</b><p class=bknote style="margin:4px 0 10px">The homework is only this lesson.<br>In the Book, ${who} also sees each earlier lesson on its own.${u?" "+who+" is signed in, so you can also send it straight to the account.":""}</p>
 <div class=bkhwl><span class=bktag>${d0?"Lesson of "+bkDate(bkDayT(d0))+" · only what you ticked":"What we covered (only what you ticked)"}</span>${n?bkChOrder(Object.keys(cov)).map(c=>`<span>✓ ${esc(BKMAP.get(c).t)} <span style="color:var(--mut)">· ${cov[c].length} ${cov[c].length==1?"part":"parts"}</span></span>`).join(""):"<span style='color:var(--mut)'>Nothing ticked yet. Tick “Covered” on the parts you did together.</span>"}${older>0?`<small style="color:var(--mut);margin-top:4px">Earlier lessons in ${who}'s Book: ${older}</small>`:""}</div>
 ${nx?`<div class=bkhwl><span class=bktag>Prepare the next lesson</span><label><input type=checkbox class=bkhwn value="${nx.id}"> ${esc(nx.t)}</label></div>`:""}
 <textarea id=bkhwnote rows=2 placeholder="A note for ${who} (optional)"></textarea>
 ${BK.hwLink?`<input class=bkhwlink id=bkhwlink readonly value="${bkAttr(BK.hwLink)}">`:""}
 <div class=bkbtns>${n?"":"<p class=bknote>Tick “Covered” on the parts you did together, then create the link.</p>"}<button type=button class=bkbtn data-bk=hwlink${n?"":" disabled"}>${BK.hwLink?"Copy the link again":"Create the link and copy it"}</button>${navigator.share?`<button type=button class="bkbtn gh" data-bk=hwshare>Share…</button>`:""}${u?`<button type=button class="bkbtn gh" data-bk=hwsend>Send to ${who}'s account</button>`:""}${n?`<button type=button class="bkbtn gh" data-bk=covv>See what ${who} will see</button>`:""}<button type=button class="bkbtn gh" data-bk=hwopen>Close</button></div></div>`}
// everything ticked as covered for this student: {chapter: [part, …]}
function bkCovAll(){const o={};Object.entries(BK.st).forEach(([k,r])=>{const i=k.indexOf("|cov:");if(i<0||!r||!r.d)return;const c=k.slice(0,i);if(!BKMAP.get(c))return;(o[c]=o[c]||[]).push(k.slice(i+5))});return o}
function bkHwData(){const nx=(document.querySelector(".bkhwn:checked")||{}).value||"",note=((document.getElementById("bkhwnote")||{}).value||"").trim();
 const L=bkLessons(),days=bkLessonDays(L),d0=days[0]||"",k=d0?L[d0]:{},keys=new Set(bkLessonKeys(k)),a={};days.forEach(d=>a[d]=L[d]);
 let best=null;Object.entries(BK.st).forEach(([key,r])=>{if(keys.has(key)&&r&&r.d&&(!best||(r.l||0)>=(best[1].l||0)))best=[key,r]});const p=best?best[0].split("|cov:"):null;
 return{n:bkWho(),s:Date.now(),c:Object.keys(k),x:nx,m:note,k,a,dl:d0,p,o:bkChOrder(Object.keys(k))}}
function bkHwUrl(d){const j=JSON.stringify(d),b=btoa(unescape(encodeURIComponent(j))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return "https://practice.hebrew-with-mor.com/?hw="+b}
// homework: student side, a card at the top of the app
function bkHwCard(){const h=BK.st._hw;if(!h||h.d||!h.sent||Date.now()-h.sent>21*864e5)return"";if(typeof TCH!="undefined"&&TCH)return"";bkChapters();
 const chs=(h.ch||[]).map(c=>BKMAP.get(c)).filter(Boolean),nx=h.next&&BKMAP.get(h.next),mis=bkMiss().filter(([k,r])=>!(r.d&&r.r&&!r.f)&&(h.ch||[]).includes(k.split("|")[0])).length,ids=h.cov&&h.cov.length?bkCovIds(null,h.cov):chs.flatMap(c=>bkPracIds(c));
 const step=(n,t,b)=>`<div class=bkhws2><span class=bkhwn>${n}</span><div><b>${t}</b><div class=bkbtns style="margin-top:6px">${b}</div></div></div>`;let n=0;
 return `<div class=bkhw><span class=bktag>Homework from Mor · lesson of ${bkDate(h.sent/1000|0)}</span><h3>Review our last lesson</h3>${h.note?`<p class=bkhwq>“${esc(h.note)}”</p>`:""}
 ${chs.length?step(++n,"Go over what we did",h.cov&&h.cov.length?`<button type=button class="bkbtn gh sm" data-hk=cov>✓ Open what we covered</button>`:chs.map(c=>`<button type=button class="bkbtn gh sm" data-hk="ch:${c.id}">${esc(c.t)}</button>`).join("")):""}
 ${mis?step(++n,`Fix your ${mis==1?"mistake":mis+" mistakes"}`,`<button type=button class="bkbtn gh sm" data-hk=rev>Open “To review”</button>`):""}
 ${ids.length?step(++n,"Practice with review cards",`<button type=button class="bkbtn gh sm" data-hk=prac>🎯 Start (${Math.min(20,ids.length)} cards)</button>`):""}
 ${nx?step(++n,"Get ready for the next lesson",`<button type=button class="bkbtn gh sm" data-hk="ch:${nx.id}">${esc(nx.t)}</button>`):""}
 <div class=bkbtns style="margin-top:12px"><button type=button class=bkbtn data-hk=done>I've done my homework ✓</button></div></div>`}
// students: the main review on Practice uses only what we covered together; the whole app moves to "Explore more"
function bkLesIds(){try{if(typeof TCH!="undefined"&&TCH)return[];if(!BK._init&&!Object.keys(BK.st).length)bkLoad();bkChapters();return bkCovIds(null)}catch(e){return[]}}
function bkLesInject(){try{if(tab!="home"||(typeof R!="undefined"&&R))return;const app=document.getElementById("app");if(!app||app.querySelector(".bkles"))return;const ids=bkLesIds();if(!ids.length)return;
 const now=Date.now(),due=ids.filter(i=>store[i]&&store[i].d<=now).length,nw=ids.filter(i=>!store[i]).length,n=Math.min(20,due+nw);
 const card=`<div class="today bkles"><div class=tl>Our lessons</div><div class=tn><b>${due}</b> due for review · <b>${nw>99?"99+":nw}</b> new</div><button class="btn go" data-hk=lesrev ${n?"":"disabled"}>${n?`Start review (${n} cards)`:"All done for today"}</button><div class=tsub>Only words and sentences from our lessons.<br>New ones come in as we cover more.</div><button class=bkgd type=button data-guide>▶&nbsp;See how it works (1&nbsp;min)</button></div>`;
 const gen=app.querySelector(".tdy2")||app.querySelector(".today:not(.bkles)");
 if(gen){const d=document.createElement("details");d.className="bkexp";d.innerHTML=`<summary>Explore more<small>All the app's verbs and phrases, also ones we haven't covered yet</small></summary>`;gen.parentNode.insertBefore(d,gen);d.appendChild(gen);d.insertAdjacentHTML("beforebegin",card)}
 else{const nav=app.querySelector("nav");(nav||app.firstChild).insertAdjacentHTML(nav?"afterend":"beforebegin",card)}}catch(e){}}
// "See how it works": a 1-minute guide for students; opens once by itself, and from a link on the Our lessons card
function bkGuideOpen(){const old=document.getElementById('tourov');if(old)old.remove();const o=document.createElement('div');o.id='tourov';o.setAttribute('role','dialog');o.setAttribute('aria-label','See how it works');
 o.innerHTML='<div class=tbox><button class=tx type=button aria-label=Close>×</button><h3>See how it works</h3><p class=gsub>A 1-minute guide to your homework, the Book and your&nbsp;review.</p><video controls playsinline preload=metadata poster="assets/guide-poster.jpg?v=1" src="assets/guide.mp4?v=2"></video></div>';
 const esc=e=>{if(e.key==='Escape')cl()},cl=()=>{o.remove();document.removeEventListener('keydown',esc)};
 o.addEventListener('click',e=>{if(e.target===o||e.target.closest('.tx'))cl()});document.body.appendChild(o);document.addEventListener('keydown',esc);try{localStorage.setItem('hvp_guide1','1')}catch(e){}
 try{const g=BK.st&&BK.st._guide;if((typeof TCH=="undefined"||!TCH)&&g&&g.v>=1&&!g.done){BK.st._guide={l:Math.floor(Date.now()/1000),v:g.v,done:1};BK.dirty._guide=1;bkSave();bkPushSoon()}}catch(e){}}
function bkGuideAuto(){try{if(typeof TCH!="undefined"&&TCH)return;if(document.getElementById('tourov')||document.querySelector('.modal,.wov'))return;
 const g=BK.st&&BK.st._guide,again=!!(g&&g.v>=1&&!g.done);
 if(!again){if(localStorage.getItem('hvp_guide1'))return;if(!(bkLesIds().length||(BK.st&&BK.st._hw)))return}
 bkGuideOpen()}catch(e){}}
[2500,6000,12000,25000].forEach(t=>setTimeout(bkGuideAuto,t));
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-guide]')){e.preventDefault();e.stopPropagation();bkGuideOpen()}},true);
// every way back to Practice (after a review, buttons, links) shows the homework and "Our lessons" cards
addEventListener("load",()=>{try{if(typeof home=="function"&&!home._w){const h=home;window.home=function(){const r=h.apply(this,arguments);try{bkHwInject()}catch(e){}return r};window.home._w=1}}catch(e){}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hk=lesrev]");if(!b)return;e.stopPropagation();if(!bkLesIds().length)return;window.scrollTo(0,0);rvStart(()=>bkLesIds(),{from:"home",cap:20})},true);
function bkHwInject(){try{bkLesInject();if(tab!="home"||(typeof R!="undefined"&&R))return;const app=document.getElementById("app");if(!app||app.querySelector(".bkhw"))return;const h=bkHwCard();if(!h)return;const nav=app.querySelector("nav");(nav||app.firstChild).insertAdjacentHTML(nav?"afterend":"beforebegin",h)}catch(e){}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hk]");if(!b)return;const[a,arg]=b.dataset.hk.split(":"),h=BK.st._hw;
 if(a=="ch"){tab="book";BK.view="ch";BK.ch=arg;BK.here="";book();const x=document.querySelector(".bkhero");if(x)window.scrollTo(0,x.getBoundingClientRect().top+scrollY-70);return}
 if(a=="cov"){tab="book";BK.view="cov";book();window.scrollTo(0,0);return}
 if(a=="rev"){tab="book";BK.view="rev";book();window.scrollTo(0,0);return}
 if(a=="prac"){bkChapters();const ids=h.cov&&h.cov.length?bkCovIds(null,h.cov):(h.ch||[]).map(c=>BKMAP.get(c)).filter(Boolean).flatMap(c=>bkPracIds(c));if(!ids.length)return;tab="home";document.body.classList.remove("bkm");window.scrollTo(0,0);return rvStart(bkShuf(ids),{from:"home",cap:20})}
 if(a=="done"){h.d=1;h.l=bkNow();BK.dirty._hw=1;bkSave();bkFlush();const c=b.closest(".bkhw");if(c){c.innerHTML=`<span class=bktag>Homework</span><h3>Well done! ✓</h3><p class=bkp style="margin:0">Mor will see that you finished it.</p>`;setTimeout(()=>c.remove(),4000)}return}});
// a signed-in student: fetch the book (and any homework) when the app opens
async function bkStuSync(){try{if(typeof TCH!="undefined"&&TCH)return;if(bkGet("hvacct:on")!=="1"||BK.ssRun)return;BK.ssRun=1;const fb=await bkFb();if(!fb||!fb.auth.currentUser){BK.ssRun=0;return}BK.user=fb.auth.currentUser;if(!BK._init){BK.stu="";bkLoad()}await bkPull(1);try{const pd=JSON.parse(bkGet("hvbk_inpend")||"[]");if(pd.length){bkLoad();pd.forEach(k=>BK.dirty[k]=1);bkSet("hvbk_inpend","[]");bkFlush()}}catch(e){}bkHwInject();bkNavFix();if(tab=="book"&&BK.view=="home")book()}catch(e){}}
addEventListener("load",()=>setTimeout(bkStuSync,1200));
const bkDate=s=>new Date(s*1000).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"});
function bkSummary(){if(BK.stu||Object.keys(bkCovAll()).length||!(typeof TCH!="undefined"&&TCH))return bkCovSummary();return bkSummary0()}
// "where we left off": only what was ticked as covered
function bkCovPart(c,p){if(c=="alef")return p[0]=="L"?"Letter "+p.slice(1):"Reading break after letter "+p.slice(1);if(p=="learn")return"The overview";if(p=="talk")return"Read it together";
 if(p.startsWith("v:")){const ch=BKMAP.get(c),[,vid,t]=p.split(":"),v=ch&&ch.verbs&&ch.verbs.find(x=>x.id==vid);return v?v.infinitive.h+", "+t:""}
 const ch=BKMAP.get(c);if(!ch||ch.verbs)return"";const k=c+"|"+p,secs=bkSecs(ch);for(let i=0;i<secs.length;i++){const j=secs[i].keys.indexOf(k);if(j>=0)return (secs.length>1?"Exercise "+(i+1)+", ":"")+(ch.lt?"question ":"sentence ")+(j+1)}return""}
function bkCovSummary(){const who=bkWho(),recs=Object.entries(BK.st).filter(([k,r])=>k.indexOf("|cov:")>0&&r&&r.d&&BKMAP.get(k.split("|cov:")[0])).map(([k,r])=>({c:k.split("|cov:")[0],p:k.split("|cov:")[1],t:r.t0||r.l||0}));
 if(!recs.length)return `<div class=bkleft><span class=bktag>${who?esc(who):"Your book"}</span><h3>Nothing covered yet</h3><p class=bkp style="color:var(--mut)">${who?"Tick “Covered” on the parts you do together. They show here, and in the link you send.":"When your teacher sends what you covered, it shows here."}</p><div class=bkbtns><button type=button class=bkbtn data-bk="ch:${bkChapters()[0].ch[0].id}">Start lesson 1: ${esc(bkChapters()[0].ch[0].t)}</button></div></div>`;
 const o=bkCovOrder(),lastC=o[o.length-1],inLast=recs.filter(r=>r.c==lastC),last=inLast.sort((a,b)=>a.t-b.t)[inLast.length-1],ch=BKMAP.get(last.c);
 const days=new Map();recs.forEach(r=>{const d=dstr(new Date(r.t*1000));if(!days.has(d))days.set(d,{t:r.t,n:0,ch:[]});const x=days.get(d);x.n++;if(!x.ch.includes(r.c))x.ch.push(r.c)});
 const list=[...days.entries()].sort((a,b)=>b[0]<a[0]?-1:1).slice(0,4);
 return `<div class=bkleft><span class=bktag>${who?esc(who)+" · where we stopped":"Where we stopped"}</span>
 <div class=bkwhere><div><h3>${esc(ch.t)}</h3><div style="color:var(--mut);font-size:.92rem">${esc(bkCovPart(last.c,last.p))}${last.t?" · "+bkDate(last.t):""}</div></div><button type=button class=bkbtn data-bk=contcov data-c="${last.c}">Continue →</button></div>
 <div class=bkdays>${list.map(([d,x])=>`<div class=bkday><b>${bkDate(x.t)}</b><span>${x.ch.map(c=>esc(BKMAP.get(c).t)).join(", ")}</span><span style="color:var(--mut)">${x.n} ${x.n==1?"part":"parts"} covered</span></div>`).join("")}</div></div>`}
/* ---------- the teacher's view: what we did in the last lesson ---------- */
const bkTL=()=>typeof TCH!="undefined"&&!!TCH&&!!BK.stu;
function bkRange(a){a=[...new Set(a)].sort((x,y)=>x-y);const o=[];for(let i=0;i<a.length;i++){let j=i;while(j+1<a.length&&a[j+1]==a[j]+1)j++;o.push(j>i?a[i]+"–"+a[j]:String(a[i]));i=j}return o.join(", ")}
function bkChLabel(ch){return ch.lt?"Let's talk":ch.cp?"Checkpoint":ch.ln?"Lesson "+ch.ln:"Topic"}
function bkRevN(st){return Object.entries(st||{}).filter(([k,r])=>k[0]!="_"&&r&&(r.m||r.f)&&!(r.d&&r.r&&!r.f)).length}
function bkHwFor(hw,d){return !!(hw&&hw.sent&&(hw.dl?hw.dl==d:bkDayS(hw.sent/1000|0)>=d))}
// one short line per part covered in a chapter: "New words", "Exercise 2 · Ask and answer: sentences 1–6", …
function bkPartsList(c,parts){const ch=BKMAP.get(c),ps=new Set(parts),out=[];if(!ch)return out;
 if(c=="alef"){const L=[],B=[];ps.forEach(p=>{if(p[0]=="L")L.push(+p.slice(1));else if(p[0]=="B")B.push(+p.slice(1))});
  if(L.length)out.push((L.length==1?"Letter ":"Letters ")+bkRange(L));if(B.length)out.push("Let's read, after letter"+(B.length==1?" ":"s ")+bkRange(B));return out}
 if(ps.has("learn"))out.push(ch.sp?(ch.sp.w&&ch.sp.w.length?"New words":"Before you start"):ch.story?"The story":ch.lt?"Before you start":ch.cp?"What is in it":ch.id.startsWith("ph-")?"The phrases":"Quick overview");
 if(ch.verbs){const by=new Map();ps.forEach(p=>{if(!p.startsWith("v:"))return;const[,vid,t]=p.split(":"),v=ch.verbs.find(x=>x.id==vid);if(!v)return;if(!by.has(v))by.set(v,[]);by.get(v).push(t)});
  by.forEach((ts,v)=>out.push(`<span dir=rtl lang=he>${esc(v.infinitive.h)}</span> (${esc(v.en[0])}): ${ts.map(t=>esc(String((BKTN.find(x=>x[0]==t)||[0,t])[1]||t).toLowerCase())).join(", ")}`))}
 else{const secs=bkSecs(ch).filter(x=>x.keys.length),one=secs.length==1;secs.forEach((x,i)=>{const hit=[];x.keys.forEach((k,j)=>{if(ps.has(k.slice(k.indexOf("|")+1)))hit.push(j+1)});if(!hit.length)return;
  const w=ch.lt?"question":"sentence",all=hit.length==x.keys.length&&hit.length>1;
  out.push(`${one?"Exercise":"Exercise "+(i+1)}${x.t?" · "+esc(x.t):""}: ${all?"all "+hit.length+" "+w+"s":(hit.length==1?w+" ":w+"s ")+bkRange(hit)}`)})}
 if(ps.has("talk"))out.push("Read it together");
 return out}
// the chosen student: the last lesson in full, where we stopped, and the lessons before it
function bkLastCard(){const L=bkLessons(),days=bkLessonDays(L),who=bkWho();if(!days.length)return bkCovSummary();
 const d=days[0],les=L[d],cs=bkChOrder(Object.keys(les)),today=d==bkDayS(bkNow()),rev=bkRevN(BK.st),u=BK.stu.startsWith("u:"),hw=u?BK.st._hw:null;
 const recs=Object.entries(BK.st).filter(([k,r])=>k.indexOf("|cov:")>0&&r&&r.d&&BKMAP.get(k.split("|cov:")[0])).map(([k,r])=>({c:k.split("|cov:")[0],p:k.split("|cov:")[1],t:r.t0||r.l||0}));
 const o=bkCovOrder(),lastC=o[o.length-1],inLast=recs.filter(r=>r.c==lastC).sort((a,b)=>a.t-b.t),last=inLast[inLast.length-1],lch=last&&BKMAP.get(last.c);
 const hwl=bkHwFor(hw,d)?`Homework sent ${bkDate(hw.sent/1000|0)} · ${hw.d?"<b style='color:var(--ok)'>done ✓</b>":"not done yet"}`:u?"Homework for this lesson not sent yet":"";
 const earlier=days.slice(1,4).map(x=>{const l=L[x],n=Object.values(l).reduce((t,a)=>t+a.length,0);return `<div class=bkday><b>${bkDate(bkDayT(x))}</b><span>${bkChOrder(Object.keys(l)).map(c=>esc(BKMAP.get(c).t)).join(", ")}</span><span style="color:var(--mut)">${n} ${n==1?"part":"parts"}</span></div>`});
 return `<div class="bkleft bklast"><span class=bktag>${who?esc(who)+" · ":""}last lesson</span><h3>${bkDate(bkDayT(d))}${today?" <small>· today</small>":""}</h3>
 <div class=bklcs>${cs.map(c=>{const ch=BKMAP.get(c),ps=bkPartsList(c,les[c]);return `<div class=bklc><div class=bklct><span>${esc(bkChLabel(ch))}</span><b>${esc(ch.t)}</b></div>${ps.length?`<ul>${ps.map(p=>`<li>${p}</li>`).join("")}</ul>`:""}</div>`}).join("")}</div>
 ${rev||hwl?`<div class=bklx>${rev?`<button type=button class="bkbtn gh sm" data-bk=rev>↺ ${rev} to review</button>`:""}${hwl?`<span>${hwl}</span>`:""}</div>`:""}
 ${lch?`<p class=bklstop>Where we stopped: <b>${esc(lch.t)}</b>${bkCovPart(last.c,last.p)?" · "+esc(bkCovPart(last.c,last.p)):""}</p>`:""}
 <div class=bkbtns style="margin-top:10px">${lch?`<button type=button class=bkbtn data-bk=contcov data-c="${last.c}">Continue →</button>`:""}<button type=button class="bkbtn gh" data-bk=covv>See the lesson in full</button></div>
 ${bkBetween(days)}
 ${earlier.length?`<div class=bkdays><span class=bklxh>Lessons before</span>${earlier.join("")}</div>`:""}</div>`}
/* ---------- the teacher's view: what the student did on their own between lessons ---------- */
BK.prac=BK.prac||{};
// practice data: signed-in students from their account (hebrew/{uid}), students kept on this device from local storage
function bkPracSrc(){const s=BK.stu||"";
 if(s.startsWith("u:"))return bkPracGet(s.slice(2),0);
 if(s.startsWith("p:")){const pid=s.slice(2),m=BKMERGE.includes(pid)?bkAcctFor(pid):null;
  if(m)return bkPracGet(m.uid,1);
  if(bkIsMor()&&!BK.studs)return null;// still loading the signed-in students
  let st={};try{st=JSON.parse(Storage.prototype.getItem.call(localStorage,"hvp1@"+pid)||"{}")||{}}catch(e){}return{st,act:null}}
 return null}
// the signed-in account that belongs to a student kept on this device (same first name in the name or email)
function bkAcctFor(pid){const n=String(pid).toLowerCase();return(BK.studs||[]).find(x=>{const a=(x.name||"").toLowerCase(),e=(x.email||"").toLowerCase().split("@")[0];return a.split(/\s+/)[0]==n||a.includes(n)||e.includes(n)})||null}
function bkPracGet(uid,withBook){const key=uid+(withBook?"+b":"");if(!(key in BK.prac)){BK.prac[key]=null;bkPracLoad(uid,withBook,key)}return BK.prac[key]}
async function bkPracLoad(uid,withBook,key){let o={st:{},act:null,err:0,bst:null};
 try{const fb=await bkFb();if(fb){const d=await fb.fs.getDoc(fb.fs.doc(fb.db,"hebrew",uid)),x=d.exists()&&d.data().data||{};
  try{o.st=JSON.parse(x.hvp1&&x.hvp1.v||"{}")||{}}catch(e){}try{o.act=JSON.parse(x.hvp_act&&x.hvp_act.v||"null")}catch(e){}
  if(withBook){try{const b=await fb.fs.getDoc(fb.fs.doc(fb.db,"hebrewbook",uid));o.bst=b.exists()&&b.data().items||{}}catch(e){}}}else o.err=1}catch(e){o.err=1}
 BK.prac[key]=o;if(tab=="book"&&BK.stu&&BK.view=="home"){const y=scrollY;book();window.scrollTo(0,y)}}
// when a lesson started and ended: the first and last "Covered" tick of that day
function bkLesT(day){let a=0,z=0;Object.entries(BK.st).forEach(([k,r])=>{if(k.indexOf("|cov:")<0||!r||!r.d||r.by!="t")return;[r.t0,r.l].forEach(t=>{if(t&&bkDayS(t)==day){if(!a||t<a)a=t;if(t>z)z=t}})});
 return{a:(a||bkDayT(day)-12*3600)*1000,z:(z||bkDayT(day)+12*3600)*1000}}
// one period (times in ms): practice cards, time in the app, and Book exercises the student did alone (not ticked by the teacher)
function bkPeriod(p,from,to){const inT=t=>t>from&&(!to||t<to),fd=from?dstr(new Date(from)):"",td=to?dstr(new Date(to)):"",days={};
 const add=(d,f,n)=>{const x=days[d]=days[d]||{c:0,s:0,q:0,b:0};x[f]+=n};
 const cards=[];Object.entries(p&&p.st||{}).forEach(([k,r])=>{if(k=="_s"||!r||!r.l||!inT(r.l))return;add(dstr(new Date(r.l)),"c",1);cards.push([k,r])});
 // minutes are kept per day only, so count them for days fully inside the period
 if(p&&p.act&&p.act.d)Object.entries(p.act.d).forEach(([d,x])=>{if(x&&d>fd&&(!td||d<td)){add(d,"s",x.s||0);add(d,"q",x.q||0)}});
 const bch={},bst=p&&p.bst||BK.st;Object.entries(bst).forEach(([k,r])=>{if(k[0]=="_"||!r||!r.l||r.by=="t"||k.indexOf("|cov:")>0||!inT(r.l*1000))return;add(bkDayS(r.l),"b",1);const c=k.split("|")[0];if(BKMAP.get(c))bch[c]=(bch[c]||0)+1});
 const act=Object.keys(days).filter(d=>{const x=days[d];return x.c||x.b||x.s>=60}).sort();
 return{days,act,cards,bch}}
function bkPeriodHtml(t,q,open){const n=q.act.length;
 const mins=Math.round(q.act.reduce((a,d)=>a+q.days[d].s,0)/60);
 const grp={},hard=[];q.cards.forEach(([id,r])=>{const c=typeof hcard=="function"?hcard(id):null;if(!c)return;const g=grp[c.k]=grp[c.k]||new Set;if(c.w)g.add(c.w);if(r.g<=2)hard.push(c.k+(c.w?" · "+c.w:""))});
 const gl=Object.entries(grp).map(([k,s])=>`<li>${esc(k)}${s.size?` <small>${esc([...s].slice(0,6).join(", "))}</small>`:""}</li>`).join("");
 const bl=bkChOrder(Object.keys(q.bch)).map(c=>`<li>${esc(BKMAP.get(c).t)} <small>${q.bch[c]} ${q.bch[c]==1?"exercise":"exercises"}</small></li>`).join("");
 const dl=q.act.map(d=>{const x=q.days[d],bits=[x.c?x.c+" cards":"",x.b?x.b+" Book exercises":"",x.s>=60?Math.round(x.s/60)+" min":""].filter(Boolean).join(" · ");return `<div class=bkday><b>${new Date(bkDayT(d)*1000).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"})}</b><span style="color:var(--mut)">${bits}</span></div>`}).join("");
 const head=n?`${n} ${n==1?"day":"days"} · ${q.cards.length} review cards${mins?" · about "+mins+" min":""}`:"nothing practised";
 return `<details class=bkbw${open?" open":""}><summary><b>${t}</b><span>${head}</span></summary>${n?`${dl?`<div class=bkbwd>${dl}</div>`:""}${gl?`<p class=bklxh>Review cards</p><ul>${gl}</ul>`:""}${bl?`<p class=bklxh>Book exercises on their own</p><ul>${bl}</ul>`:""}${hard.length?`<p class=bklxh>Needed another try</p><ul>${hard.slice(0,10).map(h=>`<li>${esc(h)}</li>`).join("")}</ul>`:""}`:""}</details>`}
function bkBetween(days){const p=bkPracSrc(),who=bkWho()||"the student";
 if(!p)return `<div class=bkdays><span class=bklxh>Practice between lessons</span><p class=bkp style="color:var(--mut);margin:0">Loading what ${esc(who)} practised…</p></div>`;
 if(p.err)return `<div class=bkdays><span class=bklxh>Practice between lessons</span><p class=bkp style="color:var(--mut);margin:0">Couldn't load ${esc(who)}'s practice just now.</p></div>`;
 const d0=days[0],d1=days[1]||"",t0=bkLesT(d0),t1=d1?bkLesT(d1):null,out=[];
 const since=bkPeriod(p,t0.z,0);if(since.act.length)out.push(bkPeriodHtml("Since the last lesson",since,1));
 out.push(bkPeriodHtml(d1?`Between ${bkDate(bkDayT(d1))} and ${bkDate(bkDayT(d0))}`:`Before ${bkDate(bkDayT(d0))}`,bkPeriod(p,t1?t1.z:0,t0.a),!since.act.length));
 const acc=BK.stu.startsWith("p:")&&BKMERGE.includes(BK.stu.slice(2))?bkAcctFor(BK.stu.slice(2)):null;
 return `<div class=bkdays><span class=bklxh>Practice between lessons</span>${out.join("")}${acc?`<small style="color:var(--mut)">From ${esc(who)}'s own account (${esc(acc.email||acc.name)}).</small>`:BK.stu.startsWith("p:")?`<small style="color:var(--mut)">${esc(who)} hasn't signed in to the app yet, so only practice on this device shows here.</small>`:""}</div>`}
// the day before a lesson day, so practice on the lesson day itself isn't counted as "between"
function bkPrev(d){const t=new Date(bkDayT(d)*1000);t.setDate(t.getDate()-1);return dstr(t)}
// the teacher's own overview: every student's last lesson, the newest first
function bkMyStu(){if(!(typeof TCH!="undefined"&&TCH)||BK.stu)return"";
 const rows=[],mg=bkMerged();(typeof PROFS!="undefined"?PROFS:[]).forEach(p=>{if(mg[p[0]]||(BKMERGE.includes(p[0])&&bkAcctFor(p[0])))return;let st={};try{st=JSON.parse(bkGet("hvbk@p:"+p[0])||"{}")||{}}catch(e){}rows.push({v:p[0],name:p[1],st})});
 (BK.studs||[]).forEach(x=>rows.push({v:"u:"+x.uid,name:x.name,st:BK.allSt?BK.allSt[x.uid]||{}:null}));
 if(!rows.length)return"";
 if(BK.studs&&BK.studs.length&&!BK.allSt&&!BK.allLd)setTimeout(bkLoadAll,0);
 rows.forEach(r=>{r.L=r.st?bkLessons(r.st):{};r.d=bkLessonDays(r.L)[0]||""});
 rows.sort((a,b)=>b.d.localeCompare(a.d)||a.name.localeCompare(b.name));
 const td=bkDayS(bkNow());
 const row=r=>{const les=r.L[r.d],rev=bkRevN(r.st),hw=r.st._hw,extra=[rev?rev+" to review":"",bkHwFor(hw,r.d)?(hw.d?"homework done ✓":"homework not done yet"):""].filter(Boolean).join(" · ");
  const info=`<span class=bkmsc>${bkChOrder(Object.keys(les)).map(c=>{const ch=BKMAP.get(c),n=les[c].length;return `${esc(bkChLabel(ch))} · ${esc(ch.t)} <small>(${n}&nbsp;${n==1?"part":"parts"})</small>`}).join("<br>")}</span>${extra?`<span class=bkmsm>${extra}</span>`:""}`;
  return `<button type=button class=bkmsr data-bk=stuopen data-v="${bkAttr(r.v)}"><span class=bkmsn><b>${esc(r.name)}</b><small>${r.d==td?"Today":bkDate(bkDayT(r.d))}</small></span>${info}<span class=bkmsg aria-hidden=true>→</span></button>`};
 const done=rows.filter(r=>r.st&&r.d),none=rows.filter(r=>r.st&&!r.d),wait=rows.filter(r=>!r.st).length;
 return `<div class="bkleft bkms"><span class=bktag>My students</span><h3>What we did in the last lesson</h3>${done.length?`<div class=bkmsl>${done.map(row).join("")}</div>`:`<p class=bkp style="color:var(--mut);margin:8px 0 0">No lessons ticked yet. Choose a student and tick “Covered” on what you do together.</p>`}
 ${wait?`<p class=bkmsw>Loading the signed-in students…</p>`:""}${none.length?`<div class=bkmsw><span>Nothing ticked yet:</span> ${none.map(r=>`<button type=button class="bkbtn gh sm" data-bk=stuopen data-v="${bkAttr(r.v)}">${esc(r.name)}</button>`).join(" ")}</div>`:""}</div>`}
async function bkLoadAll(){if(BK.allLd||BK.allSt)return;BK.allLd=1;let ok=0;
 try{const fb=BK.fb;if(fb&&bkIsMor()){const{fs,db}=fb,o={};await Promise.all((BK.studs||[]).map(async x=>{try{const d=await fs.getDoc(fs.doc(db,"hebrewbook",x.uid));o[x.uid]=d.exists()&&d.data().items||{}}catch(e){o[x.uid]={}}}));BK.allSt=o;ok=1}else BK.allSt={}}catch(e){BK.allSt=BK.allSt||{}}
 BK.allLd=0;if(ok&&tab=="book"&&BK.view=="home"&&!BK.stu){const y=scrollY;book();window.scrollTo(0,y)}}
function bkSummary0(){
 const days=new Map();Object.entries(BK.st).forEach(([k,r])=>{if(k[0]=="_"||!r||!r.l)return;const d=dstr(new Date(r.l*1000));if(!days.has(d))days.set(d,{l:r.l,n:0,m:0,ch:new Map(),t:0});const x=days.get(d);x.l=Math.max(x.l,r.l);if(r.d)x.n++;if(r.w&&r.w.length||r.d&&r.r===0||r.f)x.m++;if(r.by=="t")x.t=1;const c=k.split("|")[0];x.ch.set(c,(x.ch.get(c)||0)+1)});
 const list=[...days.entries()].sort((a,b)=>b[0]<a[0]?-1:1).slice(0,4),pos=BK.st._pos,who=bkWho();
 if(!list.length)return `<div class=bkleft><span class=bktag>${who?esc(who):"Your book"}</span><h3>${who?"Nothing recorded yet":"Start with the first chapter"}</h3><p class=bkp style="color:var(--mut)">${who?"Open a chapter and work through it together. Everything you click is remembered.":"Each chapter has a short explanation and exercises. Your work is remembered, so you can stop at any time and continue later."}</p><div class=bkbtns><button type=button class=bkbtn data-bk="ch:${bkChapters()[0].ch[0].id}">Start lesson 1: ${esc(bkChapters()[0].ch[0].t)}</button></div></div>`;
 const pc=pos&&BKMAP.get(pos.c),det=pc?bkPosText(pc,pos):"";
 return `<div class=bkleft><span class=bktag>${who?esc(who)+" · where we left off":"Where you left off"}</span>
 <div class=bkwhere><div><h3>${pc?esc(pc.t):"Your book"}</h3><div style="color:var(--mut);font-size:.92rem">${det?esc(det)+" · ":""}${pos?bkDate(pos.l):""}</div></div>${pc?`<button type=button class=bkbtn data-bk=cont>Continue →</button>`:""}</div>
 <div class=bkdays>${list.map(([d,x])=>`<div class=bkday><b>${bkDate(x.l)}</b>${x.t?"<span class=bkles>lesson</span>":""}<span>${[...x.ch.keys()].map(c=>BKMAP.get(c)?esc(BKMAP.get(c).t):"").filter(Boolean).join(", ")}</span><span style="color:var(--mut)">${x.n} done${x.m?` · <span class=bkmi>${x.m} to review</span>`:""}</span></div>`).join("")}</div></div>`}
function bkPosText(ch,pos){if(ch.verbs){const[vid,t]=(pos.x||"").split(":"),v=ch.verbs.find(x=>x.id==vid);return v?v.infinitive.h+" ("+v.en[0]+"), "+((BKTN.find(x=>x[0]==t)||[0,t])[1]||"").toLowerCase():""}
 const secs=bkSecs(ch);for(let i=0;i<secs.length;i++){const j=secs[i].keys.indexOf(pos.k);if(j>=0)return "Exercise "+(i+1)+", sentence "+(j+1)+" of "+secs[i].keys.length}return""}
const bkWho=()=>{if(!BK.stu)return"";if(BK.stu.startsWith("p:")){const p=PROFS.find(p=>p[0]==BK.stu.slice(2));return p?p[1]:""}const s=(BK.studs||[]).find(s=>"u:"+s.uid==BK.stu);return s?s.name:"Student"};
function bkHome(){const G=bkChapters();
 const signin=typeof ACCT!="undefined"&&ACCT&&!(typeof AC!="undefined"&&AC.user)&&bkGet("hvacct:on")!=="1"&&!(typeof TCH!="undefined"&&TCH)?`<p class=bknote>Tip: <button type=button class=link data-ac=1 style="font:inherit;color:var(--ac);background:none;border:0;padding:0;cursor:pointer;text-decoration:underline">sign in</button> to keep your book on every device, and to see what you did in your lessons.</p>`:"";
 return `<div class=bkhero><div class=bkdeco>עברית</div><div class=bkkick>The Book</div><div class=bkbig>עִבְרִית יוֹמִית</div><h2>Ivrit Yomit · Daily Hebrew</h2><p>A speaking-first course.</p></div>
 ${bkMyStu()}${bkTL()?bkLastCard():""}${bkHwCard()}${bkWarmCard()}${!bkTL()&&Object.keys(bkCovAll()).length?`<div class=bkprac style="margin:0 0 16px"><div><b>✓ What we covered</b><small>Only the parts we did together, in order.</small></div><button type=button class=bkbtn data-bk=covv>Open</button></div>`:""}${bkTL()?"":bkSummary()}${bkGoalsHome()}${typeof TCH!="undefined"&&TCH&&Object.keys(bkFx()).length?`<p class=bkfxn><i></i>${Object.keys(bkFx()).length} marked for Claude to look at. Ask Claude to go over them.</p>`:""}${signin}
 <div class=bkgt>Let's talk · to open every lesson</div><div class="bktoc bkpath">${BKLTC.map(c=>{const n=bkCount(c);return `<button type=button class=bktc data-bk="ch:${c.id}"><span class=bktn>${esc(c.t.split(" · ")[0])}</span><b>${esc(c.t.split(" · ")[1]||"")}</b><small>${esc(c.sub)}</small><span class=bkmeter><i style="width:${n.n?n.d/n.n*100:0}%"></i></span></button>`}).join("")}</div>
 <div class=bkgt>The path · lesson by lesson</div><div class="bktoc bkpath">${BKPATH.map(c=>{const n=bkCount(c);return `<button type=button class="bktc${c.cp?" cp":""}" data-bk="ch:${c.id}"><span class=bktn>${c.cp?"Checkpoint":"Lesson "+c.ln}</span><b>${esc(c.cp?c.t.replace("Checkpoint ","Mixed questions "):c.t)}</b>${c.verbs?(n.d?`<small style="color:var(--ac)">${n.d} done</small>`:""):`<span class=bkmeter><i style="width:${n.n?n.d/n.n*100:0}%"></i></span>`}</button>`}).join("")}</div>
 <div class=bkgt style="margin-top:38px;font-size:.95rem;color:var(--fg)">All units, and the library</div>
 ${G.map(g=>`<div class=bkgt>${esc(g.t)}</div><div class=bktoc>${g.ch.map(c=>{const n=bkCount(c);return `<button type=button class=bktc data-bk="ch:${c.id}"><span class=bkth data-nonk=1>${esc(c.he||"")}</span><b>${esc(c.t)}</b><small>${esc(c.sub||"")}</small>${c.verbs?(n.d?`<small style="color:var(--ac)">${n.d} done</small>`:""):`<span class=bkmeter><i style="width:${n.n?n.d/n.n*100:0}%"></i></span>`}</button>`}).join("")}</div>`).join("")}`}
function bkFind(k){if(BK.items.has(k))return BK.items.get(k);const ch=BKMAP.get(k.split("|")[0]);if(!ch||ch.verbs)return null;for(const s of bkSecs(ch))if(s.keys.includes(k))return bkItem(s,k);return null}
function bkRev(){const all=bkMiss().sort((a,b)=>(b[1].l||0)-(a[1].l||0)),open=all.filter(([k,r])=>!(r.d&&r.r&&!r.f)),fixed=all.filter(([k,r])=>r.d&&r.r&&!r.f),who=bkWho();
 const row=([k,r],fx)=>{const ch=BKMAP.get(k.split("|")[0]);const q=r.q||"",a=/\{/.test(r.a||"")?bkPlainN(r.a).split(" // ").join(" / "):(r.a||"");
  return `<div class="bkri${fx?" fx":""}"><div class=bkrm><b>${ch?esc(ch.t):""}</b><span>${r.l?bkDate(r.l):""}</span>${r.by=="t"?"<span class=bkles style='font-size:.66rem;background:var(--bkgs);color:var(--bkgold);border-radius:99px;padding:1px 8px;font-weight:600;text-transform:uppercase;letter-spacing:.06em'>lesson</span>":""}${r.f?`<span style="color:var(--bkgold)">⚑ marked</span>`:""}${fx?`<span class=bkrv>✓ fixed</span>`:""}</div>
  ${r.e?`<div class=bqe>${esc(r.e)}</div>`:""}${q?`<div class=bkhe dir=rtl>${/\{/.test(q)?q.split(" // ").map(x=>bkTN(x)).join("<br>"):/[\u05D0-\u05EA]/.test(q)?bkS(q,"",r.e||""):esc(q)}</div>`:""}
  <div class=bkra>${(r.w0||r.w||[]).length?`<span class=bkrx>✗ ${(r.w0||r.w).map(x=>`<span${/[\u05D0-\u05EA]/.test(x)?" dir=rtl":""}>${esc(x)}</span>`).join(", ")}</span>`:r.d&&r.r===0?`<span class=bkrx>✗ not yet</span>`:""}${a?`<span class=bkrv>✓ <span${/[\u05D0-\u05EA]/.test(a)?" dir=rtl":""}>${esc(a)}</span></span>`:""}</div>
  ${r.y?`<div class=bqf>${bkWhy(r.y)}</div>`:""}<div class=bkbtns><button type=button class="bkbtn sm gh" data-bk=goto data-k="${bkAttr(k)}">${fx?"Open":"Try it again →"}</button>${r.f?`<button type=button class="bkbtn sm gh" data-bk=unflag data-k="${bkAttr(k)}">Remove the mark</button>`:""}</div></div>`};
 return `<div class=bkhero style="padding:26px 30px"><div class=bkkick>${who?esc(who):"Your book"}</div><h2>To review</h2><p>Every sentence that needed another try, and every sentence marked with the flag. Try each one again until it feels easy.</p></div>
 ${open.length?`<div class=bkrev>${open.map(x=>row(x,0)).join("")}</div>`:`<div class=bkleft><h3>Nothing to review</h3><p class=bkp style="color:var(--mut)">When an answer needs another try, it appears here with the right answer and a short explanation.</p></div>`}
 ${fixed.length?`<div class=bkgt>Fixed</div><div class=bkrev>${fixed.slice(0,30).map(x=>row(x,1)).join("")}</div>`:""}`}
function bkSecHtml(secs,start){let h="",n=start||0;secs.forEach(s=>{if(!s.keys.length)return;n++;if(s.pre)h+=`<section class=bksec>${s.pre()}</section>`;h+=`<section class=bksec><div class=bksh2><span class=bknum data-nonk=1>${n}</span><h3>${esc(s.t)}</h3></div><p class=bklead>${esc(s.lead||"")}</p><div class=bkex>${s.keys.map((k,i)=>bkCard(bkItem(s,k),i+1)).join("")}</div></section>`});return h}
function bkChap(ch){const G=bkChapters(),pi=BKPATH.indexOf(ch),flat=ch.lt?BKLTC:pi>=0?BKPATH:G.flatMap(g=>g.ch),ix=flat.indexOf(ch),prev=flat[ix-1],next=flat[ix+1];
 const cvi=bkCovIds([ch.id]),prac=cvi.length?`<div class=bkprac><div><b>Practice what we covered</b><small>${cvi.length} review cards from the parts we did together.</small></div><button type=button class=bkbtn data-bk=pracov>🎯 Practice</button></div>`:bkPracIds(ch).length?`<div class=bkprac><div><b>Keep it in your memory</b><small>${ch.verbs?"Practice this verb":"Practice this topic"} with review cards. They come back just before you forget.</small></div><button type=button class=bkbtn data-bk=prac>🎯 Practice with review cards</button></div>`:"";
 const hero=`<div class=bkhero><div class=bkdeco>${esc((ch.he||"").split(" · ")[0])}</div><div class=bkkick>${ch.story&&!ch.ln?"Stories":ch.lt?"Let's talk":ch.cp?"The path":(ch.ln?"Lesson "+ch.ln+" · ":"")+esc(G[ch.g].t)}</div><div class=bkbig data-nonk=1>${esc(ch.he||"")}</div><h2>${esc(ch.t)}</h2><p>${esc(ch.sub||"")}</p></div>`;
 let body="";
 if(ch.verbs)body=bkVerbPage(ch)+(ch.talk?ch.talk():"");
 else body=`<section class=bksec style="margin-top:26px"><div class=bksh2><span class=bknum data-nonk=1>א</span><h3>${ch.sp?(ch.sp.w.length?"New words":"Before you start"):ch.story?"The story":ch.lt?"Before you start":ch.cp?"What is in it":ch.id.startsWith("ph-")?"The phrases":"Quick overview"}</h3>${ch.id=="alef"||ch.lt||ch.cp?"":`<span style="margin-left:auto">${bkCovBtn(ch.id+"|cov:learn")}</span>`}</div><div style="margin-top:12px">${ch.learn()}</div></section>${ch.cp?bkReal(+ch.id.slice(2)):""}${bkSecHtml(bkSecs(ch))}${ch.talk?ch.talk():""}${ch.cp?`<section class=bksec>${bkGoals(+ch.id.slice(2),1)}</section>`:""}`;
 return `${hero}${bkWarmCard()}${bkLbHtml(ch)}${bkRemHtml(ch)}${body}${prac}<div class=bkend>${prev?`<button type=button class="bkbtn gh" data-bk="ch:${prev.id}">← ${esc(prev.t)}</button>`:"<span></span>"}${ch.verbs?"":`<button type=button class="bkbtn gh" data-bk=reset>Start this chapter again</button>`}${next?`<button type=button class=bkbtn data-bk="ch:${next.id}">${pi>=0?(next.cp?"Next: ":"Next lesson: "):""}${esc(next.t)} →</button>`:""}</div>`}
function bkVerbPage(ch){
 const sel=BK.vs[ch.id]||(BK.vs[ch.id]={v:ch.verbs[0].id,t:"present"}),v=ch.verbs.find(x=>x.id==sel.v)||ch.verbs[0];sel.v=v.id;
 const ts=BKTN.filter(([t])=>t=="infinitive"||(t=="present"&&v.np?false:t=="imperative"?v.imp&&v.imp.length:ALLOW(v,t).length));if(!ts.some(x=>x[0]==sel.t))sel.t=ts[0][0];
 const t=sel.t,G=BKV.grp[ch.grp]||[],gi={present:1,past:2,future:3,imperative:4}[t];
 const has=new Set(Object.keys(BK.st).filter(k=>k.startsWith(ch.id+"|")).map(k=>k.split("|")[1].split(":")[0]));
 const q=(BK.vq||"").toLowerCase(),list=ch.verbs.filter(x=>!q||x.en[0].toLowerCase().includes(q)||x.infinitive.h.includes(q)||x.infinitive.t.toLowerCase().includes(q));
 const secs=bkVerbSecs(ch,v,t),done=k=>Object.keys(BK.st).filter(x=>x.startsWith(ch.id+"|"+v.id+":"+k+":")&&bkDone(x)).length;
 return `<section class=bksec style="margin-top:26px"><div class=bksh2><span class=bknum data-nonk=1>א</span><h3>About this group</h3></div><div class=bkcard style="margin-top:12px"><p class=bkp>${bkT(G[0]||"")}</p><p class=bkp style="color:var(--mut)">${ch.verbs.length} verbs in this group follow the same pattern. Learn one well, and the others come easily.</p></div></section>
 <section class=bksec><div class=bksh2><span class=bknum data-nonk=1>ב</span><h3>Choose a verb</h3></div>
 <input class=bkvf id=bkvq type=search placeholder="Search: live, lagur, לגור…" value="${bkAttr(BK.vq||"")}" aria-label="Search a verb">
 <div class="bkvs${BK.vall[ch.id]||q?" all":""}" id=bkvs>${list.map(x=>`<button type=button class="bkv${x.id==v.id?" on":""}${has.has(x.id)?" has":""}" data-bk="verb:${x.id}"><b dir=rtl>${esc(x.infinitive.h)}</b>${esc(x.en[0].replace(/^to /,""))}</button>`).join("")||"<span style='color:var(--mut)'>No verb found.</span>"}</div>
 ${ch.verbs.length>18&&!q?`<div class=bkbtns><button type=button class="bkbtn sm gh" data-bk=vall>${BK.vall[ch.id]?"Show fewer":"Show all "+ch.verbs.length+" verbs"}</button></div>`:""}</section>
 <div id=bkverb><div class=bkvh><span class=bkhe>${bkW(v.infinitive.h,v.infinitive.t,v.en[0])}</span><h3 style="font-size:1.3rem">${esc(v.en[0])}</h3></div>
 <div class=bktabs role=tablist>${ts.map(([k,l,h])=>`<button type=button class="bktab${k==t?" on":""}" data-bk="tense:${k}" role=tab aria-selected=${k==t}>${l} <span dir=rtl>${h}</span>${done(k)?`<small>${done(k)} ✓</small>`:""}</button>`).join("")}</div>
 <div class=bkabtk>${bkCovBtn(ch.id+"|cov:v:"+v.id+":"+t)}</div><div class=bkgrid><div class="bkcard bktbl">${bkVerbTbl(v,t)}</div><div class=bkrule style="margin:0"><span class=bktag>How it works</span><h4>${(BKTN.find(x=>x[0]==t)||[])[1]}</h4><p class=bkp>${bkT(BKV.use[t])}</p>${gi&&G[gi]?`<p class=bkp><b>In this group:</b> ${bkT(G[gi])}</p>`:""}</div></div>
 ${bkSecHtml(secs)}</div>`}
function bkVerbTbl(v,t){const forms=t=="infinitive"?[v.infinitive]:t=="imperative"?v.imp:v[t],al=t=="infinitive"?[0]:ALLOW(v,t);
 return `<h4>${(BKTN.find(x=>x[0]==t)||[])[1]} · <span dir=rtl>${(BKTN.find(x=>x[0]==t)||[])[2]}</span></h4><table>${forms.map((f,i)=>!al.includes(i)?"":`<tr><td class=e style="color:var(--mut)">${t=="infinitive"?esc(v.en[0]):elab(t,i)}</td><td class=h>${bkW(f.h,f.t,t=="infinitive"?v.en[0]:vgloss({v,t,i}))}</td>${t=="infinitive"||t=="imperative"?"":`<td class=pr>${hpn(t,i)}</td>`}</tr>`).join("")}</table>`}

function book(){
 if(!bkAllowed()){
  if(!bkHasLes(bkStuSt())){tab="home";try{sessionStorage.removeItem("hvp_rbk")}catch(e){}return home()}
  // a student opened Mor's homework link before signing in on this device
  tab="book";R=null;$("#app").innerHTML=`${tabs("book")}<div class=bk><div class=bkgate><span class=bktag>Your Book</span><h2>Your lessons are waiting for you</h2><p>Sign in to open your Book<br>and see what we did in our lessons.</p><button type=button class=bkbtn data-ac=1>Sign in</button></div></div>`;return}
 tab="book";R=null;bkChapters();
 if(!BK._init){BK._init=1;bkSeed();try{const u=JSON.parse(bkGet("hvbk_ui")||"{}");if(u.open)BK.ui.open=u.open;if(u.side===0)BK.ui.side=0;if(u.vs)BK.vs=u.vs;if(typeof TCH!="undefined"&&TCH&&u.stu&&u.stu.startsWith("u:"))BK.stu=u.stu;if(sessionStorage.getItem("hvp_rbk")){sessionStorage.removeItem("hvp_rbk");if(u.view)BK.view=u.view;if(u.ch)BK.ch=u.ch}}catch(e){}if(BK.view=="cov")setTimeout(()=>scrollTo(0,0),80);
  if(!BK.stu.startsWith("u:"))BK.stu=typeof PROF!="undefined"&&PROF?"p:"+PROF:"";
  if(BK.stu.startsWith("p:")&&!PROFS.some(p=>"p:"+p[0]==BK.stu))BK.stu="";
  bkLoad();bkCloud()}
 const ch=BK.view=="ch"?BKMAP.get(BK.ch):null;if(BK.view=="ch"&&!ch)BK.view="home";
 const c=ch?bkCount(ch):null;
 const bar=`<div class=bkbar><button type=button class="bkbtn gh sm" data-bk=side>☰ Contents</button>${BK.view!="home"?`<button type=button class="bkbtn gh sm" data-bk=home>← Overview</button>`:""}<span class=bkgrow></span>${ch?`<span class=bkprog id=bkprog>${ch.verbs?`<span>${c.d} done</span>`:`<span>${c.d} / ${c.n}</span><span class=bkmeter><i style="width:${c.n?c.d/c.n*100:0}%"></i></span>`}</span>`:""}${trBtn()}</div>`;
 const sb0=document.querySelector(".bks"),sy=sb0?sb0.scrollTop:(BK.sy||0);
 $("#app").innerHTML=`${tabs("book")}<div class=bk><div class="bkw${BK.ui.side?"":" noside"}">${bkSide()}<div class=bkm2>${bar}${bkStuBar()}${BK.view=="rev"?bkRev():BK.view=="cov"?bkCovView():ch?bkChap(ch):bkHome()}</div></div></div>`;
 if(BK.here){const el=[...document.querySelectorAll(".bq")].find(e=>e.dataset.bq===BK.here);if(el)setTimeout(()=>el.scrollIntoView({block:"center"}),60)}
 const sb1=document.querySelector(".bks");if(sb1)sb1.scrollTop=sy;BK.sy=sy;
 try{bkAfter()}catch(e){console.error(e)}
 bkUiSave()}
function bkGo(view,ch,keep){BK.view=view;if(ch)BK.ch=ch;if(!keep)BK.here="";book();if(BK.here)return;const h=document.querySelector(".bkhero")||document.querySelector(".bkw");if(h)window.scrollTo(0,Math.max(0,h.getBoundingClientRect().top+scrollY-70))}

// record the homework for the last lesson as sent (the same as "Send to the account")
function bkHwMark(note){try{const L=bkLessons(),d0=bkLessonDays(L)[0];if(!d0||!BK.stu)return;const h=BK.st._hw;if(h&&h.sent&&h.dl==d0)return;
 const ch=[...document.querySelectorAll(".bkhwc:checked")].map(x=>x.value),nx=(document.querySelector(".bkhwn:checked")||{}).value||"";
 BK.st._hw={l:bkNow(),sent:Date.now(),ch:bkChOrder(Object.keys(L[d0])),next:nx,note:String(note||"").trim(),d:0,cov:bkLessonKeys(L[d0]),dl:d0,o:bkChOrder(Object.keys(L[d0]))};BK.dirty._hw=1;bkSave();bkFlush()}catch(e){}}
/* ---------- clicks ---------- */
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest("[data-bk]");if(!b||tab!="book")return;
 const[a,arg]=b.dataset.bk.split(":"),k=b.dataset.k,it=k?BK.items.get(k):null;

 if(a=="done"){const id=b.dataset.id;if(typeof TCH=="undefined"||!TCH)return;
  if(!BK.stu){b.classList.add("nostu");b.textContent="!";b.title="Choose the student at the top first";setTimeout(()=>{b.classList.remove("nostu");b.textContent=""},1400);return}
  const cur=Object.assign({},(BK.st._done&&BK.st._done.c)||{});if(cur[id])delete cur[id];else cur[id]=1;
  bkRec("_done",{c:cur},false);const on=!!cur[id];b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.textContent=on?"✓":"";return}
 if(a=="cov"){const ck=b.dataset.ck;if(!BK.stu){b.innerHTML="Choose the student at the top first";return}bkRec(ck,bkCovOn(ck)?{d:0,ds:[]}:{d:1,t0:bkNow(),ds:[bkDayS(bkNow())]});document.querySelectorAll(".bkcov").forEach(x=>{if(x.dataset.ck===ck){const d=document.createElement("div");d.innerHTML=bkCovBtn(ck);x.replaceWith(d.firstChild)}});const root=document.querySelector(".bkm2");if(root)bkStopMark(root);return}
 if(a=="goal"){if(typeof TCH!="undefined"&&TCH&&!BK.stu){b.querySelector("span").textContent="Choose the student at the top first";return}const gk=b.dataset.gk;bkRec(gk,{d:bkCovOn(gk)?0:1},false);const y=scrollY;book();window.scrollTo(0,y);return}
 if(a=="rlen"){const x=b.closest(".bkreal");x.classList.toggle("en");b.textContent=x.classList.contains("en")?"Hide the English":"Show the English";return}
 if(a=="nq"){document.querySelectorAll(".bknqo").forEach(x=>x.remove());document.body.insertAdjacentHTML("beforeend",bkNikud(arg));return}
 if(a=="nqx"){if(b.classList.contains("bknqo")&&e.target!==b)return;document.querySelectorAll(".bknqo").forEach(x=>x.remove());return}
 if(a=="bren"){const x=b.closest(".bkbr");x.classList.toggle("en");b.textContent=x.classList.contains("en")?"Hide the meaning":"Show the meaning";return}
 if(a=="hwopen"){BK.hwOpen=!BK.hwOpen;BK.hwLink="";const y=scrollY;book();window.scrollTo(0,y);return}
 if(a=="hwlink"||a=="hwshare"){const d=bkHwData(),url=bkHwUrl(d),note=d.m;BK.hwLink=url;bkHwMark(note);
  if(a=="hwshare"){navigator.share({title:"Daily Hebrew",text:"Here is what we covered today"+(note?": "+note:"."),url}).catch(()=>{});return}
  const done=()=>{const y=scrollY;book();window.scrollTo(0,y);const bt=document.querySelector("[data-bk=hwlink]");if(bt)bt.textContent="Copied ✓ Paste it to "+bkWho()};
  try{navigator.clipboard.writeText(url).then(done,done)}catch(x){done()}return}
 if(a=="hwsend"){const ch=[...document.querySelectorAll(".bkhwc:checked")].map(x=>x.value),nx=(document.querySelector(".bkhwn:checked")||{}).value||"",note=(document.getElementById("bkhwnote")||{}).value||"";
  const L=bkLessons(),d0=bkLessonDays(L)[0];if(!d0){b.textContent="Tick Covered on what you did first";return}
  const now=bkNow();BK.st._hw={l:now,sent:Date.now(),ch:bkChOrder(Object.keys(L[d0])),next:nx,note:note.trim(),d:0,cov:bkLessonKeys(L[d0]),dl:d0,o:bkChOrder(Object.keys(L[d0]))};BK.dirty._hw=1;bkSave();bkFlush();BK.hwOpen=0;const y=scrollY;book();window.scrollTo(0,y);return}
 if(a=="sten"){const s=b.closest(".bkstory");s.classList.toggle("en");b.textContent=s.classList.contains("en")?"Hide the English":"Show the English";return}
 if(a=="side"){const w=document.querySelector(".bkw");if(matchMedia("(max-width:900px)").matches){w.classList.toggle("mopen")}else{BK.ui.side=BK.ui.side?0:1;w.classList.toggle("noside",!BK.ui.side);bkUiSave()}return}
 if(a=="home")return bkGo("home");
 if(a=="rev")return bkGo("rev");
 if(a=="ch"){BK.vq="";return bkGo("ch",arg)}
 if(a=="grp"){const open=b.getAttribute("aria-expanded")!="true";b.setAttribute("aria-expanded",open);BK.ui.open[arg]=open;bkUiSave();return}
 if(a=="pracl"){const ids=bkCovIds(null,bkLessonKeys(bkLessons()[arg]));if(!ids.length)return;bkFlush();tab="home";document.body.classList.remove("bkm");window.scrollTo(0,0);return rvStart(bkShuf(ids),{from:"home",cap:20})}
 if(a=="pracall"){const ids=bkCovIds(null);if(!ids.length)return;bkFlush();tab="home";document.body.classList.remove("bkm");window.scrollTo(0,0);return rvStart(bkShuf(ids),{from:"home",cap:20})}
 if(a=="covv")return bkGo("cov");
 if(a=="stuopen"){const v=b.dataset.v||"",sel=document.getElementById("profsel");window.scrollTo(0,0);if(sel&&[...sel.options].some(o=>o.value==v)){sel.value=v;sel.dispatchEvent(new Event("change",{bubbles:true}));return}if(v.startsWith("u:"))return bkPick(v);try{bkFlush()}catch(x){}BK.stu="p:"+v;try{bkUiSave()}catch(x){}try{localStorage.setItem("hvp_prof",v);sessionStorage.setItem("hvp_rtab",tab)}catch(x){}const u=new URL(location.href);u.searchParams.delete("s");location.href=u.toString();return}
 if(a=="contcov"){try{sessionStorage.setItem("hvbk_tostop","1")}catch(x){}return bkGo("ch",b.dataset.c)}
 if(a=="pracov"){const ids=bkCovIds([BK.ch]);if(!ids.length)return;bkFlush();tab="home";document.body.classList.remove("bkm");window.scrollTo(0,0);return rvStart(bkShuf(ids),{from:"home",cap:20})}
 if(a=="prac"){const ch=BKMAP.get(BK.ch);if(!ch)return;const ids=bkPracIds(ch);if(!ids.length)return;bkFlush();tab="home";document.body.classList.remove("bkm");window.scrollTo(0,0);return rvStart(ids,{from:"home",cap:20})}
 if(a=="cont"){const p=BK.st._pos;if(!p)return;if(p.x){const[v,t]=p.x.split(":");BK.vs[p.c]={v,t}}BK.here=bkNextOpen(p)||p.k;return bkGo("ch",p.c,1)}
 if(a=="goto"){const c=k.split("|")[0],ch=BKMAP.get(c);if(ch&&ch.verbs){const[v,t]=k.split("|")[1].split(":");BK.vs[c]={v,t}}BK.here=k;const r=BK.st[k];if(r&&r.d&&!(r.r&&!r.f)){bkRec(k,{d:0,w:[],r:null},false)}return bkGo("ch",c,1)}
 if(a=="unflag"){bkRec(k,{f:0},false);return bkGo("rev")}
 if(a=="verb"){const s=BK.vs[BK.ch];s.v=arg;BK.here="";book();const el=document.getElementById("bkverb");if(el)el.scrollIntoView({block:"start"});window.scrollBy(0,-70);return}
 if(a=="tense"){BK.vs[BK.ch].t=arg;BK.here="";const y=scrollY;book();window.scrollTo(0,y);return}
 if(a=="vall"){BK.vall[BK.ch]=!BK.vall[BK.ch];const y=scrollY;book();window.scrollTo(0,y);return}
 if(a=="reset"){const ch=BKMAP.get(BK.ch);if(!ch)return;if(b.dataset.sure!="1"){b.dataset.sure="1";b.textContent="Tap again to clear this chapter";return}bkKeys(ch).forEach(x=>{if(BK.st[x]){const r=BK.st[x];BK.st[x]={l:bkNow(),m:r.m||0,f:r.f||0,q:r.q,e:r.e,a:r.a,y:r.y,w0:r.w0};if(!r.m&&!r.f)BK.st[x]={l:bkNow()};BK.dirty[x]=1}});bkSave();bkPushSoon();BK.built.delete(ch.id);bkKeys(ch).forEach(x=>BK.items.delete(x));return bkGo("ch",ch.id)}
 if(!it)return;
 const r=BK.st[k]||{};
 if(a=="flag"){bkRec(k,Object.assign({f:r.f?0:1},bkSnap(it,r)),false);return bkRedraw(k)}
 if(a=="redo"){delete it._w;delete it._open;if(it.type=="mc")it.o=bkOrder(it.o);bkRec(k,{d:0,w:[],r:null});return bkRedraw(k)}
 if(a=="opt"){const o=it.o[+b.dataset.i];if(!o||r.d)return;
  if(o.ok){const clean=!(r.w&&r.w.length);bkRec(k,{d:1,r:clean?1:0});bkRedraw(k)}
  else{const w=[...(r.w||[])];if(!w.includes(o.t))w.push(o.t);const first=!(r.w&&r.w.length);bkRec(k,Object.assign({w,w0:w,m:(r.m||0)+(first?1:0)},bkSnap(it,r)));bkRedraw(k);const el=[...document.querySelectorAll(".bq")].find(x=>x.dataset.bq===k);if(el){const c=el.querySelectorAll(".bkchip")[+b.dataset.i];if(c)c.classList.add("shake")}}
  return}
 const card=b.closest(".bq"),line=card&&card.querySelector(".bkline");
 if(a=="tile"){if(b.classList.contains("used"))return;const c=document.createElement("button");c.type="button";c.className="hw bktile";c.innerHTML=b.innerHTML;c.dataset.bk="untile";c.dataset.k=k;c.dataset.j=b.dataset.j;line.appendChild(c);b.classList.add("used");line.classList.remove("bad");return}
 if(a=="untile"){const t=card.querySelector(`.bktiles .bktile[data-j="${b.dataset.j}"]`);if(t)t.classList.remove("used");b.remove();line.classList.remove("bad");return}
 if(a=="bclr"){line.innerHTML="";line.classList.remove("bad");card.querySelectorAll(".bktiles .bktile").forEach(t=>t.classList.remove("used"));return}
 if(a=="bchk"){const ans=[...line.children].map(c=>it._w[+c.dataset.j].w).join(" ");if(!ans)return;const ok=it.a.find(x=>bkPlain(x)==bkPlain(ans));
  if(ok){bkRec(k,{d:1,r:r.w&&r.w.length?0:1,ok});bkRedraw(k)}else{const w=[...(r.w||[])];if(!w.includes(ans))w.push(ans);const first=!(r.w&&r.w.length);bkRec(k,Object.assign({w,w0:w,m:(r.m||0)+(first?1:0)},bkSnap(it,r)));line.classList.add("bad");if(!card.querySelector(".bqw")){const d=document.createElement("div");d.className="bqw bad";d.textContent="Almost! Check the word order and the forms.";card.appendChild(d)}card.classList.add("miss")}return}
 if(a=="bshow"){bkRec(k,Object.assign({d:1,r:0,sh:1,ok:it.a[0],m:(r.m||0)+(r.w&&r.w.length?0:1)},bkSnap(it,r)));return bkRedraw(k)}
 if(a=="frev"){it._open=1;bkAutoCov(card);return bkRedraw(k)}
 if(a=="fgot"){bkRec(k,{d:1,r:1});return bkRedraw(k)}
 if(a=="fmiss"){bkRec(k,Object.assign({d:1,r:0,m:(r.m||0)+1},bkSnap(it,r)));return bkRedraw(k)}
});
// what to show later on the review page: the question, the right answer and the explanation
function bkSnap(it,r){if(r&&r.a)return{};
 if(it.type=="mc")return{q:it.he||it.listen||"",e:it.en?String(it.en).replace(/<[^>]+>/g,"").trim():"",a:it.a,y:it.why||""};
 if(it.type=="build")return{q:"",e:it.en,a:it.a[0]};
 return{q:it.p||"",e:it.pe||it.en||"",a:it.f}}
function bkNextOpen(p){const ch=BKMAP.get(p.c);if(!ch)return"";const secs=ch.verbs?(()=>{const s=BK.vs[p.c],v=ch.verbs.find(x=>x.id==s.v);return v?bkVerbSecs(ch,v,s.t):[]})():bkSecs(ch);const ks=secs.flatMap(s=>s.keys),i=ks.indexOf(p.k);for(let j=i+1;j<ks.length;j++)if(!bkDone(ks[j]))return ks[j];return ks.find(x=>!bkDone(x))||""}
document.addEventListener("click",e=>{if(tab=="book"&&e.target.closest&&e.target.closest("[data-nkd]"))setTimeout(()=>{const y=scrollY;book();window.scrollTo(0,y)},60)});

document.addEventListener("input",e=>{if(e.target&&e.target.id=="bkvq"){BK.vq=e.target.value;const ch=BKMAP.get(BK.ch);if(!ch||!ch.verbs)return;const q=BK.vq.toLowerCase(),sel=BK.vs[ch.id],box=document.getElementById("bkvs");if(!box)return;
  const list=ch.verbs.filter(x=>!q||x.en[0].toLowerCase().includes(q)||x.infinitive.h.includes(q)||x.infinitive.t.toLowerCase().includes(q));
  box.classList.toggle("all",!!q||!!BK.vall[ch.id]);box.innerHTML=list.map(x=>`<button type=button class="bkv${x.id==sel.v?" on":""}" data-bk="verb:${x.id}"><b dir=rtl>${esc(x.infinitive.h)}</b>${esc(x.en[0].replace(/^to /,""))}</button>`).join("")||"<span style='color:var(--mut)'>No verb found.</span>"}});

/* ---------- accounts: the book follows the student, and the teacher can record a lesson into a student's book ---------- */
// Firestore: hebrewbook/{uid} = {name,email,items:{key:record},updated}. The student and the teacher may read and write it.
async function bkFb(){
 if(BK.fb)return BK.fb;
 if(window.claude||!/^https?:$/.test(location.protocol)||bkGet("hvacct:on")!=="1")return null;
 if(typeof ACCT!="undefined"&&ACCT){await acInit();await new Promise(res=>{let n=0;const t=setInterval(()=>{if(AC.fb.auth.currentUser||AC.ready||n++>150){clearInterval(t);res()}},100)});BK.fb=AC.fb;BK.user=AC.fb.auth.currentUser;return BK.fb}
 const B="https://www.gstatic.com/firebasejs/10.12.2/",[a,au,fs]=await Promise.all([import(B+"firebase-app.js"),import(B+"firebase-auth.js"),import(B+"firebase-firestore.js")]);
 const app=a.getApps().length?a.getApp():a.initializeApp(FB_CFG),auth=au.getAuth(app),db=fs.getFirestore(app);
 await new Promise(res=>{const un=au.onAuthStateChanged(auth,u=>{un();res()})});
 BK.fb={au,fs,auth,db};BK.user=auth.currentUser;return BK.fb}
const bkIsMor=()=>!!(BK.user&&BK.user.email==TEACHER_EMAIL);
const bkDocId=()=>BK.stu.startsWith("u:")?(bkIsMor()?BK.stu.slice(2):""):BK.stu.startsWith("p:")?(bkIsMor()?"bk_"+BK.stu:""):BK.stu===""&&BK.user?BK.user.uid:"";
// students kept on this device (p:…) are saved in Mor's own area (hebrewteach), so every browser where he signs in has the same lessons
const bkRef=(fs,db,id)=>id.startsWith("bk_p:")?fs.doc(db,"hebrewteach",id.replace(":","_")):fs.doc(db,"hebrewbook",id);
async function bkCloud(){
 if(BK.cRun)return;BK.cRun=1;
 try{const fb=await bkFb();if(!fb){if(typeof TCH!="undefined"&&TCH&&!BK.studs){BK.cerr="signin";if(tab=="book"&&BK.view=="home")book()}return}
  BK.user=fb.auth.currentUser;
  if(typeof TCH!="undefined"&&TCH){if(bkIsMor()){const qs=await fb.fs.getDocs(fb.fs.collection(fb.db,"hebrew"));const L=[];qs.forEach(d=>{if(d.id==BK.user.uid)return;const x=d.data()||{};L.push({uid:d.id,name:x.name||(x.email||"Student").split("@")[0],email:x.email||""})});BK.studs=L;BKMERGE.forEach(pid=>{const a=bkAcctFor(pid),p=PROFS.find(x=>x[0]==pid);if(a&&p)a.name=p[1]});L.sort((a,b)=>a.name.localeCompare(b.name));try{localStorage.setItem("hvbk_studs",JSON.stringify(L))}catch(e){}setTimeout(()=>bkSyncAll(),3000);await bkLocalSync()}else BK.cerr="signin"}
  await bkPull(1);if(tab=="book")book();else if(typeof show=="function"&&!R)show()}catch(e){if(tab=="book"&&typeof TCH!="undefined"&&TCH)book()}finally{BK.cRun=0}}
function bkMerge(a,b){const o=Object.assign({},a);let ch=false;for(const k in b){const x=b[k];if(!x)continue;if(!o[k]||(x.l||0)>(o[k].l||0)){o[k]=x;ch=true}}return{o,ch}}
async function bkPull(quiet){
 const id=bkDocId();if(!id||!BK.fb)return;const stu=BK.stu;
 try{const{fs,db}=BK.fb,snap=await fs.getDoc(bkRef(fs,db,id));if(stu!==BK.stu)return;
  const cloud=(snap.exists()&&snap.data().items)||{},local=BK.st,m=bkMerge(cloud,local);
  // m.o = newest of both. Push what the cloud is missing.
  const up={};for(const k in m.o)if(!cloud[k]||(m.o[k].l||0)>(cloud[k].l||0))up[k]=m.o[k];
  const changed=Object.keys(m.o).some(k=>!local[k]||(m.o[k].l||0)>(local[k].l||0));
  BK.st=m.o;bkSave();BK.cerr="";
  if(Object.keys(up).length){Object.keys(up).forEach(k=>BK.dirty[k]=1);bkPushSoon()}
  if(changed&&!quiet&&tab=="book")book()}
 catch(e){BK.cerr=/permission/i.test((e&&e.code)||"")?"rules":"net";if(!quiet&&tab=="book"&&typeof TCH!="undefined"&&TCH)book()}}
// every student kept on this device: merge this browser's copy with the saved one, both ways
async function bkLocalSync(){if(!bkIsMor()||!BK.fb||typeof PROFS=="undefined")return;const{fs,db}=BK.fb;
 for(const[pid]of PROFS){const k="hvbk@p:"+pid;try{const ref=fs.doc(db,"hebrewteach","bk_p_"+pid),snap=await fs.getDoc(ref),cloud=(snap.exists()&&snap.data().items)||{};
  let local={};try{local=JSON.parse(bkGet(k)||"{}")||{}}catch(e){}
  const m=bkMerge(cloud,local),up={};for(const x in m.o)if(!cloud[x]||(m.o[x].l||0)>(cloud[x].l||0))up[x]=m.o[x];
  if(JSON.stringify(m.o)!==JSON.stringify(local)){bkSet(k,JSON.stringify(m.o));if(BK.stu=="p:"+pid)BK.st=m.o}
  if(Object.keys(up).length)await fs.setDoc(ref,{items:up,updated:Date.now(),name:pid},{merge:true});
  await bkMergeAcct(pid,m.o)}catch(e){}}
 BK.allSt=BK.allSt;if(tab=="book"&&BK.view=="home"){const y=scrollY;book();window.scrollTo(0,y)}}
// one student, not two: when a student kept on this device has signed in with their own account,
// copy everything ticked for them into that account and show only the account (under the familiar name)
// only students Mor asked to merge (Dec 2026: Barbara, Diana, Sarai)
const BKMERGE=["barbara","diana","sarai"];
// students who see the "See how it works" pop-up once more, the next time they open the app (Dec 2026)
const BKGUIDE=["diana","sarai"];
async function bkMergeAcct(pid,items){if(!BKMERGE.includes(pid))return;const a=bkAcctFor(pid);if(!a)return;const{fs,db}=BK.fb,p=PROFS.find(x=>x[0]==pid);if(p)a.name=p[1];
 const ref=fs.doc(db,"hebrewbook",a.uid),snap=await fs.getDoc(ref),cloud=(snap.exists()&&snap.data().items)||{},up={};
 for(const k in items){if(k=="_pos"&&cloud._pos)continue;const x=items[k];if(x&&(!cloud[k]||(x.l||0)>(cloud[k].l||0)))up[k]=x}
 if(BKGUIDE.includes(pid)&&!(cloud._guide&&cloud._guide.v>=1))up._guide={l:Math.floor(Date.now()/1000),v:1};
 if(Object.keys(up).length){await fs.setDoc(ref,{items:up,lesson:Date.now(),updated:Date.now()},{merge:true});if(BK.allSt)BK.allSt[a.uid]=Object.assign({},cloud,up)}
 const mg=bkMerged();mg[pid]=a.uid;bkSet("hvbk_merged",JSON.stringify(mg));
 if(BK.stu=="p:"+pid){BK.stu="u:"+a.uid;BK.items.clear();BK.built.clear();bkUiSave();bkLoad();await bkPull(1)}
 if(typeof PROF!="undefined"&&PROF==pid){try{localStorage.removeItem("hvp_prof");sessionStorage.setItem("hvp_rtab","book")}catch(e){}location.reload()}}
function bkMerged(){try{return JSON.parse(bkGet("hvbk_merged")||"{}")||{}}catch(e){return{}}}
function bkPushSoon(){clearTimeout(BK.pt);BK.pt=setTimeout(bkFlush,1200)}
async function bkFlush(){
 clearTimeout(BK.pt);const id=bkDocId(),ks=Object.keys(BK.dirty);if(!ks.length)return;if(!id||!BK.fb){BK.dirty={};return}
 const items={};ks.forEach(k=>{if(BK.st[k])items[k]=BK.st[k]});BK.dirty={};
 try{const{fs,db}=BK.fb,own=BK.user&&id==BK.user.uid,doc={items,updated:Date.now()};
  if(own){doc.name=(typeof acName=="function"&&AC.user?acName():BK.user.displayName||"Student");doc.email=BK.user.email||""}else doc.lesson=Date.now();
  await fs.setDoc(bkRef(fs,db,id),doc,{merge:true})}
 catch(e){ks.forEach(k=>BK.dirty[k]=1);BK.cerr=/permission/i.test((e&&e.code)||"")?"rules":"net"}}
addEventListener("pagehide",()=>{bkFlush()});
// a student who opens the app again sees what was recorded in the lesson
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&tab=="book"&&BK.fb)bkPull()});

/* ======== Dec 2026: new words, "Remember?", listening, real-life reading, dashboard sync ======== */

/* ---------- new words: a gentle dotted line under words not met in earlier lessons ---------- */
let BKSEEN=null;const BKSEENU=new Map();
// the words each lesson of the path shows (from its own page)
function bkSeenSets(){if(BKSEEN)return BKSEEN;BKSEEN=new Map();const here=BK.here,vs=JSON.stringify(BK.vs);BK._seenRun=1;
 BKPATH.forEach(c=>{let h="";try{h=bkChap(c)}catch(e){}BKSEEN.set(c.id,new Set([...h.matchAll(/data-hw="([^"]*)"/g)].map(m=>m[1])))});
 BK._seenRun=0;BK.here=here;try{BK.vs=JSON.parse(vs)}catch(e){}return BKSEEN}
function bkSeenBefore(i){if(BKSEENU.has(i))return BKSEENU.get(i);const S=new Set(),M=bkSeenSets();for(let j=0;j<i;j++)(M.get(BKPATH[j].id)||[]).forEach(k=>S.add(k));BKSEENU.set(i,S);return S}
// a word counts as met if it was met as it is, or with a little prefix (and, the, in, to, from…) in front of a word already met
const BKPRE={"ו":/^and /,"ה":/^(the|this) /,"ב":/^(in|at|on|by) /,"ל":/^(to|for|into) /,"מ":/^(from|than) /,"ש":/^(that|who|which) /,"כ":/^(as|like) /};
function bkMet(k,S,d){if(!k||S.has(k))return true;if((d||0)>2||k.length<3)return false;const p=k[0];if(!BKPRE[p])return false;
 const e=LEX.get(k),g=e?(e.alts?e.alts[0].g:e.g):"",rest=k.slice(1);
 const ok=g?BKPRE[p].test(g):(p=="ו"||p=="ה")&&(S.has(rest)||LEX.has(rest));return ok&&bkMet(rest,S,(d||0)+1)}
function bkMarkNew(root){const ch=BK.view=="ch"&&BKMAP&&BKMAP.get(BK.ch),i=ch?BKPATH.indexOf(ch):-1;if(i<1||!root)return 0;const S=bkSeenBefore(i);let n=0;
 root.querySelectorAll("button.hw[data-hw]").forEach(b=>{if(b.closest(".bkchip,.bktile,.bks,.bkrem"))return;const nw=!bkMet(b.dataset.hw,S);b.classList.toggle("nw",nw);if(nw)n++});return n}

/* ---------- "Remember?": three quick questions from 2-5 lessons back ---------- */
const bkDay=()=>dstr(new Date()).replace(/-/g,"");
function bkRand(seed){let h=2166136261;for(let i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296}}
function bkRemKeys(ch){
 if(!ch||ch.sp||!ch.ln||ch.cp||ch.ln<3||BKPATH.indexOf(ch)<0)return[];
 const day=bkDay(),memo=ch.id+"@"+day+"@"+BK.stu;BK.rem=BK.rem||{};if(BK.rem[memo])return BK.rem[memo];
 const src=BKPATH.filter(c=>!c.cp&&!c.story&&c.ln&&c.ln>=ch.ln-5&&c.ln<=ch.ln-2),cand=[];
 src.forEach(c=>{let secs=[];try{if(c.verbs){const s=BK.vs[c.id]||{},v=c.verbs.find(x=>x.id==s.v)||c.verbs[0];secs=bkVerbSecs(c,v,"present").slice(0,1)}else secs=bkSecs(c).filter(s=>!/^(For later|Listen)/.test(s.t))}catch(e){}
  secs.forEach(s=>s.keys.forEach(k=>{let it=null;try{it=bkItem(s,k)}catch(e){}if(it&&it.type=="mc"&&!it.listen&&it.o&&it.o.length>1)cand.push({c,k,it,q:s.t})}))});
 if(!cand.length)return(BK.rem[memo]=[]);
 const rnd=bkRand(memo);cand.forEach(x=>{const r=BK.st[x.k];x.p=r&&(r.m||(r.w&&r.w.length)||r.r===0||r.f)?0:r&&r.d?1:2;x.z=rnd()});
 cand.sort((a,b)=>a.p-b.p||a.z-b.z);
 const pick=[],used=new Set();cand.forEach(x=>{if(pick.length<3&&!used.has(x.c.id)){pick.push(x);used.add(x.c.id)}});cand.forEach(x=>{if(pick.length<3&&!pick.includes(x))pick.push(x)});
 const keys=pick.map((x,i)=>{const nk=ch.id+"|R"+day+":"+i;if(!BK.items.has(nk)){const o=Object.assign({},x.it);o.k=nk;o.o=bkOrder(x.it.o.map(y=>Object.assign({},y)));o.src="From lesson "+x.c.ln+" · "+x.c.t;if(!o.en&&!o.ins)o.ins=x.q;delete o._w;BK.items.set(nk,o)}return nk});
 return(BK.rem[memo]=keys)}
function bkRemHtml(ch){if(BK._seenRun)return"";const ks=bkRemKeys(ch);if(!ks.length)return"";
 return `<section class="bksec bkrem" style="margin-top:26px"><div class=bksh2><span class=bknum data-nonk=1>↺</span><h3>Remember?</h3></div><p class=bklead>Three quick questions from earlier lessons. A short warm-up before we start.</p><div class=bkex>${ks.map((k,i)=>bkCard(BK.items.get(k),i+1)).join("")}</div></section>`}

/* ---------- listening: the whole lesson, hands-free, and a slower speed ---------- */
const bkSlow=()=>false;
const bkRate=()=>bkSlow()?0.75:1;
function bkSetSlow(on){try{localStorage.setItem("hv_slow",on?"1":"0")}catch(e){}
 [AU.el,BK.pl&&BK.pl.el].forEach(a=>{if(a){a.defaultPlaybackRate=bkRate();a.playbackRate=bkRate()}});
 document.querySelectorAll("[data-bk=slow],[data-bkp=slow]").forEach(b=>b.setAttribute("aria-pressed",on?"true":"false"))}
const BK_PLAY='<svg viewBox="0 0 24 24" width=15 height=15 fill="currentColor" aria-hidden=true><path d="M7 4.5v15l12.5-7.5z"/></svg>',BK_PAUSE='<svg viewBox="0 0 24 24" width=15 height=15 fill="currentColor" aria-hidden=true><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>';
function bkLbHtml(ch){if(BK._seenRun)return"";const pi=BKPATH.indexOf(ch);
 return `<div class=bklb id=bklb><span class=bklbp></span>${pi>0?`<span class=bknwl><span class=bknwx>New words</span> have a dotted line</span>`:""}</div>`}
// the sentences of the page that have a clip, in reading order (not the exercises)
function bkClips(){const root=document.querySelector(".bkm2");if(!root||!AU.set)return[];const seen=new Set(),out=[];
 root.querySelectorAll(".aub[data-au]").forEach(b=>{if(b.closest(".bq,.bkstb,.bklb,.bkpl,details:not([open])"))return;const k=b.dataset.au;if(seen.has(k)||!AU.set.has(k))return;seen.add(k);out.push(k)});return out}
function bkLbInit(n){const el=document.querySelector("#bklb .bklbp");if(!el)return;if(!AU.set){if((n||0)<25)setTimeout(()=>bkLbInit((n||0)+1),300);return}
 const ch=BKMAP.get(BK.ch),ks=bkClips();if(ks.length<3||!ch||ch.story){el.innerHTML="";return}
 const on=BK.pl&&BK.pl.ch==BK.ch&&!BK.pl.el.paused;
 el.innerHTML=`<button type=button class="bkbtn bkplay" data-bk=plall>${on?BK_PAUSE:BK_PLAY}<span>${on?"Pause":BK.pl&&BK.pl.ch==BK.ch?"Continue listening":"Listen to the whole lesson"}</span></button><small>${ks.length} sentences</small>`}
let BKSIL=null;
async function bkSil(){if(BKSIL)return BKSIL;try{const r=await fetch("assets/silence.mp3");BKSIL=r.ok?await r.arrayBuffer():new ArrayBuffer(0)}catch(e){BKSIL=new ArrayBuffer(0)}return BKSIL}
async function bkPlayAll(){
 const ch=BKMAP.get(BK.ch);if(!ch||BK.plLoad)return;
 if(BK.pl&&BK.pl.ch==ch.id){const a=BK.pl.el;if(a.paused){a.playbackRate=bkRate();a.play().catch(()=>{})}else a.pause();return}
 bkPlStop();const keys=bkClips();if(keys.length<2)return;
 const btn=document.querySelector("[data-bk=plall] span");if(btn)btn.textContent="Getting the sentences ready…";
 BK.plLoad=1;const sil=await bkSil(),bufs=await Promise.all(keys.map(k=>fetch("audio/"+k+".mp3").then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)));
 BK.plLoad=0;if(BK.ch!=ch.id||tab!="book")return bkLbInit();
 const parts=[],T=[],K=[];let t=0;const BR=64000/8;
 keys.forEach((k,i)=>{const b=bufs[i];if(!b||!b.byteLength)return;T.push(t);K.push(k);parts.push(b);t+=b.byteLength/BR;parts.push(sil);t+=sil.byteLength/BR});
 if(K.length<2)return bkLbInit();
 const a=new Audio();a.preload="auto";const url=URL.createObjectURL(new Blob(parts,{type:"audio/mpeg"}));a.src=url;a.defaultPlaybackRate=bkRate();a.playbackRate=bkRate();try{a.preservesPitch=true}catch(e){}
 BK.pl={el:a,url,T,K,ch:ch.id,i:-1,t:ch.t,ln:ch.ln};
 a.addEventListener("timeupdate",bkPlTick);a.addEventListener("play",bkPlUi);a.addEventListener("pause",bkPlUi);a.addEventListener("ended",()=>bkPlStop());
 if("mediaSession" in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:ch.t,artist:"Daily Hebrew"+(ch.ln?" · Lesson "+ch.ln:""),album:"The Daily Hebrew Book",artwork:[{src:"app-icon-512.png",sizes:"512x512",type:"image/png"}]});
  const S=navigator.mediaSession;S.setActionHandler("play",()=>a.play());S.setActionHandler("pause",()=>a.pause());S.setActionHandler("previoustrack",()=>bkPlJump(-1));S.setActionHandler("nexttrack",()=>bkPlJump(1));S.setActionHandler("stop",()=>bkPlStop())}catch(e){}}
 auStop();a.play().catch(()=>{});bkPlUi()}
function bkPlJump(d){const p=BK.pl;if(!p)return;let i=p.i+d;if(d<0&&p.el.currentTime-p.T[Math.max(0,p.i)]>1.5)i=p.i;i=Math.max(0,Math.min(p.T.length-1,i));p.el.currentTime=p.T[i]+0.01;if(p.el.paused)p.el.play().catch(()=>{})}
function bkPlRow(k){const b=[...document.querySelectorAll(`.bkm2 .aub[data-au="${k}"]`)].find(x=>!x.closest(".bq,.bkstb,.bklb"));return b?b.closest(".bkpill,.bktl,.bkstl,.bklrow,.bkrb,.bkrs,.bkcard,.bkrule")||b.parentElement:null}
function bkPlTick(){const p=BK.pl;if(!p)return;const t=p.el.currentTime;let i=0;while(i+1<p.T.length&&p.T[i+1]<=t+0.02)i++;if(i==p.i)return;p.i=i;
 document.querySelectorAll(".bkcur").forEach(x=>x.classList.remove("bkcur"));
 if(tab=="book"&&BK.ch==p.ch){const row=bkPlRow(p.K[i]);if(row){row.classList.add("bkcur");if(document.visibilityState=="visible"){const r=row.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-110)row.scrollIntoView({block:"center",behavior:"smooth"})}}}
 const c=document.querySelector(".bkpl .bkpln");if(c)c.textContent=(i+1)+" of "+p.T.length}
function bkPlUi(){const p=BK.pl;let bar=document.querySelector(".bkpl");
 if(!p){if(bar)bar.remove();bkLbInit();return}
 if(!bar){bar=document.createElement("div");bar.className="bkpl";bar.setAttribute("role","region");bar.setAttribute("aria-label","Lesson player");document.body.appendChild(bar)}
 const on=!p.el.paused;
 bar.innerHTML=`<div class=bkplt><b>${esc(p.t)}</b><span class=bkpln>${p.i>=0?(p.i+1)+" of "+p.T.length:"Starting…"}</span></div><div class=bkplb><button type=button data-bkp=prev aria-label="Previous sentence">⏮</button><button type=button class=bkplm data-bkp=play aria-label="${on?"Pause":"Play"}">${on?BK_PAUSE:BK_PLAY}</button><button type=button data-bkp=next aria-label="Next sentence">⏭</button><button type=button data-bkp=stop aria-label="Stop">✕</button></div>`;
 bkLbInit()}
function bkPlStop(){const p=BK.pl;if(!p)return;BK.pl=null;try{p.el.pause();p.el.src="";URL.revokeObjectURL(p.url)}catch(e){}
 document.querySelectorAll(".bkcur").forEach(x=>x.classList.remove("bkcur"));try{if("mediaSession" in navigator)navigator.mediaSession.metadata=null}catch(e){}bkPlUi()}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-bkp]");if(t){e.preventDefault();const a=t.dataset.bkp,p=BK.pl;
  if(a=="slow")return bkSetSlow(!bkSlow());if(!p)return;if(a=="play"){if(p.el.paused){p.el.playbackRate=bkRate();p.el.play().catch(()=>{})}else p.el.pause()}else if(a=="next")bkPlJump(1);else if(a=="prev")bkPlJump(-1);else if(a=="stop")bkPlStop();return}
 // a single sentence's own button pauses the whole-lesson player; leaving the Book stops it
 if(BK.pl&&e.target.closest&&e.target.closest(".aub")&&!BK.pl.el.paused)BK.pl.el.pause();
 if(BK.pl&&e.target.closest&&e.target.closest("[data-tab]"))bkPlStop()},true);

/* ---------- real-life reading: a message, a sign or a notice, with no vowels ---------- */
function bkRealHtml(R){const L=R.lines.split("\n").map(l=>l.split("|").map(x=>x.trim()));
 const he=(s,en)=>`<span class=bkrh dir=rtl>${bkS(s,"",en||"").replace(/([.!?]<\/span>(?:<small class=hwt>[^<]*<\/small>)?<\/button>)(\s+)(?=\S)/g,"$1<br>")}</span>`;
 let body="";
 if(R.kind=="chat"){const me=R.me||"";
  body=`<div class=bkphone><div class=bkph dir=rtl><span class=bkphi data-nonk=1>${esc(R.title[0]||"")}</span><b>${esc(R.title)}</b>${R.people?`<small>${esc(R.people)}</small>`:""}</div><div class=bkchat dir=rtl>${L.map(([w,tm,h,en])=>`<div class="bkrb${w==me?" me":""}"><div class=bkrbt>${w==me?"":`<span class=bkrw>${esc(w)}</span>`}${he(h,en)}<span class=bkrm><span>${esc(tm)}</span>${auBtn(h)}</span></div><small class=bkre>${esc(en)}</small></div>`).join("")}</div></div>`}
 else{const all=L.map(x=>x[0]).join(" "),[t0,...rest]=L;
  body=`<div class="bkrs ${R.kind}"><div class=bkrsh dir=rtl>${he(t0[0],t0[1])}</div><small class=bkre>${esc(t0[1])}</small>${rest.map(([h,en])=>`<div class=bkrsl>${he(h,en)}<small class=bkre>${esc(en)}</small></div>`).join("")}<div class=bkrsa>${auBtn(all)}<span>Listen</span></div></div>`}
 return `<div class=bkpart><span class=bktag>Real life</span><h3>${esc(R.t)}</h3></div><p class=bkp>${esc(R.intro||"This is how Hebrew looks in real life: no vowels. Read it, and tap a word if you need help.")}</p>
 <div class="bkreal" data-nonk=1>${body}<div class=bkbtns style="margin-top:12px"><button type=button class="bkbtn gh sm" data-bk=realen>Show the English</button></div></div>`}
function bkRealWrap(G){if(typeof BKNIK!="undefined"){for(const k in BKNIK){NKV.set(k,[BKNIK[k]]);if(k.length>3)NKFIX[k]=BKNIK[k];for(const x of [...NKFC.keys()])if(x.startsWith(k+"|"))NKFC.delete(x)}}
 if(typeof BKREAL=="undefined")return;G.forEach(g=>g.ch.forEach(c=>{if(!c.story)return;const n=+c.id.slice(2)-1,R=BKREAL[n];if(!R)return;c.real=R;const s0=c.secs;
 c.secs=()=>{const S=s0(),Q=R.q.split("\n").filter(x=>x.trim());S.push({t:"Did you get it?",lead:"Choose the right answer. You can read it again.",pre:()=>bkRealHtml(R),
  keys:Q.map((_,i)=>c.id+"|r:"+i),make:k=>{const f=Q[+k.split(":").pop()].split("|"),o=[{t:f[1],ok:true},...f[2].split(";").map(x=>({t:x.trim(),ok:false}))];return{k,type:"mc",ins:f[0],o:bkOrder(o),a:f[1],why:f[3]||""}}});return S}}))}

/* ---------- after each page: new words, the listening bar, the player ---------- */
function bkAfter(){const root=document.querySelector(".bkm2");if(BK.pl&&(BK.view!="ch"||BK.ch!=BK.pl.ch))bkPlStop();
 if(BK.view=="ch"&&root){bkMarkNew(root);try{bkStopMark(root)}catch(e){}try{if(sessionStorage.getItem("hvbk_tostop")){sessionStorage.removeItem("hvbk_tostop");setTimeout(()=>{const x=document.querySelector(".bkstop")||[...document.querySelectorAll(".bkcovro")].pop();if(x)x.scrollIntoView({block:"center"})},350)}}catch(e){}bkLbInit();if(BK.pl)bkPlUi()}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-bk=realen],[data-bk=slow],[data-bk=plall]");if(!b||tab!="book")return;const a=b.dataset.bk;
 if(a=="realen"){const s=b.closest(".bkreal");s.classList.toggle("en");b.textContent=s.classList.contains("en")?"Hide the English":"Show the English"}
 else if(a=="slow")bkSetSlow(!bkSlow());else if(a=="plall")bkPlayAll()});


// the order chapters were taught in: first tick first (the link may fix it)
function bkCovOrder(){const all=bkCovAll(),h=BK.st._hw,first={};Object.keys(all).forEach(c=>{first[c]=Math.min(...all[c].map(p=>{const r=BK.st[c+"|cov:"+p]||{};return r.t0||r.l||0}))});
 const pi=c=>{const i=BKPATH.findIndex(x=>x.id==c);return i<0?(BKMAP.get(c)&&BKMAP.get(c).lt?0.5:999):i};
 let o=Object.keys(all).sort((a,b)=>(first[a]-first[b])||(pi(a)-pi(b)));if(h&&h.o&&h.o.length)o=h.o.filter(c=>all[c]).concat(o.filter(c=>!h.o.includes(c)));return o}
function bkCovView(){bkChapters();const L=bkLessons(),days=bkLessonDays(L),who=bkWho();
 if(!days.length)return `<div class=bkleft><h3>Nothing ticked yet</h3><p class=bkp style="color:var(--mut)">${typeof TCH!="undefined"&&TCH?"Tick “Covered” on the parts you did together.":"When your teacher sends what you covered, it shows here."}</p><div class=bkbtns><button type=button class=bkbtn data-bk=home>← Overview</button></div></div>`;
 const ids=bkCovIds(null);
 const chap=(c,parts,n)=>{const ch=BKMAP.get(c);let body="";
  if(c=="alef"){const ab=(BKC.alef.learn.find(b=>b[0]=="ab")||[])[1]||"";body=bkAB(ab,parts)}
  else{if(parts.has("learn")&&ch.learn)body+=`<div style="margin-top:12px">${ch.learn()}</div>`;
   if(ch.verbs)[...parts].filter(p=>p.startsWith("v:")).forEach(p=>{const[,vid,t]=p.split(":"),v=ch.verbs.find(x=>x.id==vid);if(v)body+=`<div class="bkcard bktbl" style="margin-top:12px">${bkVerbTbl(v,t)}</div>`});
   else{const cards=[];bkSecs(ch).forEach(sec=>sec.keys.forEach(k=>{if(parts.has(k.slice(k.indexOf("|")+1)))cards.push(bkCard(bkItem(sec,k),cards.length+1))}));if(cards.length)body+=`<div class=bkex style="margin-top:12px">${cards.join("")}</div>`}
   if(parts.has("talk")&&ch.talk)body+=ch.talk()}
  return `<section class=bksec style="margin-top:22px"><div class=bksh2><span class=bknum data-nonk=1>${n}</span><h3>${esc(ch.t)}</h3><button type=button class="bkbtn gh sm" style="margin-left:auto" data-bk="ch:${c}">The whole chapter →</button></div>${body}</section>`};
 return `<div class=bkleft><span class=bktag>${who?esc(who)+" · ":""}${days.length==1?"Our lesson":"Our "+days.length+" lessons"}</span><h3>✓ What we covered</h3><p class=bkp style="color:var(--mut);margin:0">Each lesson on its own, the newest first.<br>Only the parts we did together.</p></div>
 ${days.length>1&&ids.length?`<div class=bkprac style="margin-top:18px"><div><b>Practice all our lessons</b><small>${ids.length} review cards,<br>only from what we covered.</small></div><button type=button class=bkbtn data-bk=pracall>🎯 Practice</button></div>`:""}
 ${days.map((d,i)=>{const les=L[d],lids=bkCovIds(null,bkLessonKeys(les));
  return `<div class="bkles${i?"":" new"}"><div class=bklesh><div><span class=bktag>${i?"Lesson "+(days.length-i):"Last lesson"+(days.length>1?" · lesson "+days.length:"")}</span><h3>${bkDate(bkDayT(d))}</h3></div>${lids.length?`<button type=button class="bkbtn${i?" gh":""} sm" data-bk="pracl:${d}">🎯 Practice this lesson · ${lids.length}</button>`:""}</div>
  ${bkChOrder(Object.keys(les)).map((c,j)=>chap(c,new Set(les[c]),j+1)).join("")}</div>`}).join("")}`}
/* ---------- "covered in class": the teacher ticks what was done together ---------- */
// Showing the answer in a lesson counts as covered: no second click on "Covered?"
function bkAutoCov(card){try{if(!(typeof TCH!="undefined"&&TCH&&BK.stu)||!card)return;const b=card.querySelector(".bkcov[data-ck]");if(!b)return;const ck=b.dataset.ck,td=bkDayS(bkNow());if(bkCovOn(ck)){const ds=bkCovDays(BK.st[ck]);if(ds.includes(td))return;bkRec(ck,{ds:[...ds,td]})}else bkRec(ck,{d:1,t0:bkNow(),ds:[td]});const root=document.querySelector(".bkm2");if(root)setTimeout(()=>bkStopMark(root),0)}catch(e){}}
// lessons: every covered part remembers the day of each lesson it was done in (ds: ["2026-12-06", …])
function bkDayS(t){const d=new Date(t*1000);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function bkDayT(s){const[y,m,d]=String(s).split("-").map(Number);return new Date(y,m-1,d,12).getTime()/1000|0}
function bkCovDays(r){if(!r||!r.d)return[];return Array.isArray(r.ds)&&r.ds.length?r.ds:[bkDayS(r.t0||r.l||bkNow())]}
// {day: {chapter: [part, …]}}
function bkLessons(st){const o={};Object.entries(st||BK.st).forEach(([k,r])=>{const i=k.indexOf("|cov:");if(i<0||!r||!r.d)return;const c=k.slice(0,i);if(!BKMAP.get(c))return;bkCovDays(r).forEach(d=>{const x=(o[d]=o[d]||{});(x[c]=x[c]||[]).push(k.slice(i+5))})});return o}
function bkLessonDays(L){return Object.keys(L||bkLessons()).sort().reverse()}
function bkLessonKeys(les){return Object.entries(les||{}).flatMap(([c,a])=>a.map(x=>c+"|cov:"+x))}
// chapters in the order of the path (lessons first, then the extra topics)
function bkChOrder(cs){const pi=c=>{const i=BKPATH.findIndex(x=>x.id==c);return i<0?(BKMAP.get(c)&&BKMAP.get(c).lt?0.5:999):i};return cs.slice().sort((a,b)=>pi(a)-pi(b))}
const bkCovKey=k=>{const i=k.indexOf("|");return k.slice(0,i)+"|cov:"+k.slice(i+1)};
const bkCovOn=ck=>!!(BK.st[ck]&&BK.st[ck].d);
function bkCovBtn(ck){const on=bkCovOn(ck);if(BK.view=="cov"&&!(typeof TCH!="undefined"&&TCH&&BK.stu))return"";
 if(typeof TCH!="undefined"&&TCH&&!BK.stu)return `<button type=button class=bkcov data-bk=cov data-ck="${bkAttr(ck)}" title="Choose a student at the top first"><i></i>Covered?</button>`;
 if(typeof TCH!="undefined"&&TCH&&BK.stu)return `<button type=button class="bkcov${on?" on":""}" data-bk=cov data-ck="${bkAttr(ck)}" aria-pressed=${on} title="Tick when you covered this together">${on?"<i>✓</i>Covered":"<i></i>Covered?"}</button>`;
 return on?`<span class=bkcovro title="We covered this in class">✓ Covered</span>`:""}
// review cards made only from the parts covered (list: cov keys; default: this record)
function bkCovIds(chIds,list){const by={};(list||Object.keys(BK.st).filter(k=>k.indexOf("|cov:")>0&&bkCovOn(k))).forEach(k=>{const i=k.indexOf("|cov:"),c=k.slice(0,i);if(chIds&&!chIds.includes(c))return;(by[c]=by[c]||[]).push(k.slice(i+5))});
 const out=[];Object.entries(by).forEach(([c,parts])=>{const ch=BKMAP&&BKMAP.get(c);if(!ch)return;
  if(c=="alef"){bkCards("alef");const m=BKC.alef._ab||{};parts.forEach(p=>(m[p]||[]).forEach(i=>out.push("w:bk:alef:"+i)))}
  else if(ch.lt||ch.sp){bkCards(c);const m=ch._cm||{};parts.forEach(p=>(m[p]||[]).forEach(i=>out.push("w:bk:"+c+":"+i)))}
  else if(ch.verbs){parts.forEach(p=>{const m=/^v:([^:]+):(\w+)$/.exec(p);if(!m)return;const v=ch.verbs.find(x=>x.id==m[1]);if(v)try{(m[2]=="infinitive"?[]:ALLOW(v,m[2])).forEach(i=>out.push(v.id+":"+m[2]+":"+i))}catch(e){}})}
  else out.push(...bkPracIds(ch))});return [...new Set(out)]}
// a dashed "We stopped here" line after the last part covered
function bkStopMark(root){root.querySelectorAll(".bkstop").forEach(x=>x.remove());const els=[...root.querySelectorAll("[data-covc],.bq[data-bq]")];if(!els.length)return;
 const key=el=>el.dataset.covc||bkCovKey(el.dataset.bq);let last=-1;els.forEach((el,i)=>{if(bkCovOn(key(el)))last=i});if(last<0||last==els.length-1)return;
 const r=BK.st[key(els[last])],d=document.createElement("div");d.className="bkstop";d.textContent="We stopped here"+(r&&r.l?" · "+bkDate(r.l):"");els[last].after(d)}
// one-time: what Barbara covered in her first lesson (3 Dec 2026)
function bkSeed(){try{if(typeof TCH=="undefined"||!TCH||bkGet("hvbk_seed1"))return;const k="hvbk@p:barbara",st=JSON.parse(bkGet(k)||"{}")||{},l=1796270400,o={d:1,l,by:"t"};
 for(let i=1;i<=6;i++)st["alef|cov:L"+i]=Object.assign({},o);[11,12,14,15,20,21,22,23,25].forEach(i=>st["lt1|cov:q:"+i]=Object.assign({},o));
 if(!st._pos)st._pos={c:"alef",k:"alef|cov:L6",x:"",l};bkSet(k,JSON.stringify(st));bkSet("hvbk_seed1","1")}catch(e){}}
// the student opens the link Mor sent: what we covered, and homework
function bkHwIn(){let q="";try{q=new URLSearchParams(location.search).get("hw")||""}catch(e){}if(!q)return;
 try{const u=new URL(location.href);u.searchParams.delete("hw");history.replaceState(null,"",u.toString())}catch(e){}
 if(typeof TCH!="undefined"&&TCH)return;let d;try{d=JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g,"+").replace(/_/g,"/")))))}catch(e){return}
 try{localStorage.setItem("hvp_mine","1");if(typeof nudgeOff=="function")nudgeOff()}catch(e){}
 let st={};try{st=JSON.parse(bkGet("hvbk")||"{}")||{}}catch(e){}const l=Math.floor((d.s||Date.now())/1000),cov=[],chg=[],day0=d.dl||bkDayS(l),all=d.a||{[day0]:d.k||{}};
 Object.entries(all).forEach(([day,les])=>Object.entries(les||{}).forEach(([c,a])=>a.forEach(x=>{const k=c+"|cov:"+x,r=st[k],ds=r&&r.d?bkCovDays(r):[];if(ds.includes(day)&&r.by=="t")return;st[k]=Object.assign({},r||{},{d:1,l:Math.max(l,(r&&r.l)||0),by:"t",ds:[...new Set([...ds,day])].sort()});chg.push(k)})));
 Object.entries(d.k||{}).forEach(([c,a])=>a.forEach(x=>cov.push(c+"|cov:"+x)));
 const ck=Object.keys(d.k||{}),chs=ck.length?ck:(d.c||[]);st._hw={l,sent:d.s||Date.now(),ch:chs,next:d.x||"",note:d.m||"",d:0,cov,dl:day0,o:d.o||[]};
 const first=(d.p&&d.p[0])||chs[chs.length-1]||"";if(first){const last=d.p?d.p[0]+"|cov:"+d.p[1]:cov.filter(k=>k.startsWith(first+"|")).pop();st._pos={c:first,k:last||"",x:"",l};try{sessionStorage.setItem("hvbk_tostop","1")}catch(e){}}
 bkSet("hvbk",JSON.stringify(st));bkSet("hvbk_inpend",JSON.stringify([...new Set(chg.concat(cov,["_hw","_pos"]))]));
 if(first){let ui={};try{ui=JSON.parse(bkGet("hvbk_ui")||"{}")||{}}catch(e){}ui.view="cov";ui.ch=first;bkSet("hvbk_ui",JSON.stringify(ui));try{sessionStorage.setItem("hvp_rbk","1");sessionStorage.removeItem("hvbk_tostop")}catch(e){}tab="book"}}

/* ---------- the teacher's dashboard: where each student is in the Book ---------- */
// The teacher's app writes a short summary per student to hebrewsync/{id}; the id is kept in hebrewteach/config,
// which only the teacher can read. A nightly job copies it to the Hebrew Students dashboard.
function bkSumm(st,name,email){const pos=st._pos,ch=pos&&BKMAP.get(pos.c);let last=0,rev=0,far=0,farT="";
 for(const k in st){if(k[0]=="_")continue;const r=st[k];if(!r)continue;if(r.by=="t"&&(r.l||0)>last)last=r.l;if((r.m||r.f)&&!(r.d&&r.r&&!r.f))rev++;const c=BKMAP.get(k.split("|")[0]);if(c&&c.ln&&c.ln>far){far=c.ln;farT=c.t}}
 let nx=null;if(ch){const i=BKPATH.indexOf(ch);for(let j=i+1;j>0&&j<BKPATH.length;j++)if(!BKPATH[j].cp){nx=BKPATH[j];break}}
 let where="";try{where=ch?bkPosText(ch,pos):""}catch(e){}
 const hw=st._hw;
 return{name,email:email||"",lesson:ch&&ch.ln?ch.ln:null,title:ch?(ch.lt?"Let's talk · "+ch.t:ch.t):"",where,at:pos?pos.l||0:0,next:nx?"Lesson "+nx.ln+" · "+nx.t:"",furthest:far?"Lesson "+far+" · "+farT:"",review:rev,lastLesson:last,hw:hw&&hw.sent?{sent:Math.floor(hw.sent/1000),done:!!hw.d}:null,updated:bkNow()}}
async function bkSyncId(){if(BK.syncId)return BK.syncId;const{fs,db}=BK.fb,ref=fs.doc(db,"hebrewteach","config"),s=await fs.getDoc(ref);let id=s.exists()&&s.data().syncId;
 if(!id){const a=new Uint8Array(18);crypto.getRandomValues(a);id=[...a].map(x=>"abcdefghijklmnopqrstuvwxyz0123456789"[x%36]).join("")+"x"+Date.now().toString(36);await fs.setDoc(ref,{syncId:id},{merge:true})}
 return BK.syncId=id}
async function bkSyncWrite(patch){if(!bkIsMor()||!BK.fb||!Object.keys(patch).length)return;const{fs,db}=BK.fb,id=await bkSyncId();patch.updated=Date.now();await fs.setDoc(fs.doc(db,"hebrewsync",id),patch,{merge:true})}
// every student (signed-in ones from the cloud, and the teacher's on-device profiles)
async function bkSyncAll(force){try{if(!bkIsMor()||!BK.fb)return;const last=+(bkGet("hvbk_sync")||0);if(!force&&Date.now()-last<10*60e3)return;bkSet("hvbk_sync",String(Date.now()));bkChapters();
 const{fs,db}=BK.fb,patch={};
 for(const s of BK.studs||[]){try{const d=await fs.getDoc(fs.doc(db,"hebrewbook",s.uid));if(!d.exists())continue;const st=d.data().items||{};if(!Object.keys(st).length)continue;patch["u_"+s.uid]=JSON.stringify(bkSumm(st,s.name,s.email))}catch(e){}}
 (typeof PROFS!="undefined"?PROFS:[]).forEach(p=>{try{const st=JSON.parse(bkGet("hvbk@p:"+p[0])||"{}");if(Object.keys(st).length)patch["p_"+p[0]]=JSON.stringify(bkSumm(st,p[1],""))}catch(e){}});
 await bkSyncWrite(patch)}catch(e){}}
// the student chosen right now, a few seconds after the teacher records something
function bkSyncSoon(){clearTimeout(BK.syt);BK.syt=setTimeout(async()=>{try{if(!bkIsMor()||!BK.fb||!BK.stu)return;const who=bkWho(),s=(BK.studs||[]).find(x=>"u:"+x.uid==BK.stu);
 const key=BK.stu.startsWith("u:")?"u_"+BK.stu.slice(2):"p_"+BK.stu.slice(2);await bkSyncWrite({[key]:JSON.stringify(bkSumm(BK.st,who,s?s.email:""))})}catch(e){}},4000)}

/* ---------- the logic of Hebrew: roots ---------- */
// [root, what it is about, family: [word, sound, meaning]] — the first verb in a family is its infinitive
const BKROOTS=[
 ["כ-ת-ב","writing",[["לִכְתּוֹב","lichtov","to write"],["כּוֹתֵב","kotev","write, writes"],["מִכְתָּב","michtav","a letter"],["כְּתוֹבֶת","ktovet","an address"],["כְּתִיבָה","ktiva","writing"]]],
 ["ל-מ-ד","learning",[["לִלְמוֹד","lilmod","to learn, to study"],["לוֹמֵד","lomed","learn, learns"],["תַּלְמִיד","talmid","a pupil"],["לְלַמֵּד","lelamed","to teach"],["מְלַמֵּד","melamed","teach, teaches"]]],
 ["ד-ב-ר","speaking; a thing",[["לְדַבֵּר","ledaber","to speak"],["מְדַבֵּר","medaber","speak, speaks"],["דָּבָר","davar","a thing"],["דִּבּוּר","dibur","speech, speaking"]]],
 ["ע-ב-ד","work",[["לַעֲבוֹד","la'avod","to work"],["עוֹבֵד","oved","work, works; a worker"],["עֲבוֹדָה","avoda","work, a job"]]],
 ["א-כ-ל","eating",[["לֶאֱכוֹל","le'echol","to eat"],["אוֹכֵל","ochel","eat, eats"],["אוֹכֶל","ochel","food"],["מַאֲכָל","ma'achal","a dish"]]],
 ["ש-ת-ה","drinking",[["לִשְׁתּוֹת","lishtot","to drink"],["שׁוֹתֶה","shote","drink, drinks"],["שְׁתִיָּה","shtiya","a drink, drinking"]]],
 ["ר-א-ה","seeing",[["לִרְאוֹת","lir'ot","to see"],["רוֹאֶה","ro'e","see, sees"],["נִרְאֶה","nir'e","looks, seems"],["מַרְאֶה","mar'e","a look, an appearance"]]],
 ["ש-מ-ע","hearing",[["לִשְׁמוֹעַ","lishmo'a","to hear"],["שׁוֹמֵעַ","shome'a","hear, hears"],["נִשְׁמָע","nishma","sounds · מָה נִשְׁמָע = what's up?"],["שְׁמוּעָה","shmu'a","a rumor"]]],
 ["י-ד-ע","knowing",[["לָדַעַת","lada'at","to know"],["יוֹדֵעַ","yode'a","know, knows"],["מֵידָע","meida","information"],["יְדִיעָה","yedi'a","a piece of news"]]],
 ["נ-ס-ע","traveling",[["לִנְסוֹעַ","linso'a","to go (by car, bus…), to travel"],["נוֹסֵעַ","nose'a","go, goes; a passenger"],["נְסִיעָה","nesi'a","a ride, a trip"]]],
 ["ט-י-ל","trips",[["לְטַיֵּל","letayel","to travel, to go on a trip"],["טִיּוּל","tiyul","a trip"],["מְטַיֵּל","metayel","travel, travels; a traveler"]]],
 ["ק-נ-ה","buying",[["לִקְנוֹת","liknot","to buy"],["קוֹנֶה","kone","buy, buys"],["קְנִיּוֹת","kniyot","shopping"],["קַנְיוֹן","kanyon","a shopping mall"]]],
 ["ש-ל-ם","whole; paying",[["לְשַׁלֵּם","leshalem","to pay"],["תַּשְׁלוּם","tashlum","a payment"],["שָׁלֵם","shalem","whole, complete"],["שָׁלוֹם","shalom","hello; peace"]]],
 ["ס-פ-ר","books, stories, numbers",[["לְסַפֵּר","lesaper","to tell"],["סֵפֶר","sefer","a book"],["סִפּוּר","sipur","a story"],["סִפְרִיָּה","sifriya","a library"],["מִסְפָּר","mispar","a number"]]],
 ["ח-ש-ב","thinking, counting",[["לַחְשׁוֹב","lachshov","to think"],["חוֹשֵׁב","choshev","think, thinks"],["מַחְשֵׁב","machshev","a computer"],["חֶשְׁבּוֹן","cheshbon","a bill; an account"],["חָשׁוּב","chashuv","important"]]],
 ["ש-י-ר","singing",[["לָשִׁיר","lashir","to sing"],["שָׁר","shar","sing, sings"],["שִׁיר","shir","a song"]]],
 ["ר-ו-ץ","running",[["לָרוּץ","laruts","to run"],["רָץ","rats","run, runs"],["רִיצָה","ritsa","running"]]],
 ["ב-ו-א","coming",[["לָבוֹא","lavo","to come"],["בָּא","ba","come, comes"],["בּוֹא!","bo","come! (to a man)"],["הַבָּא","haba","the next · הַשָּׁבוּעַ הַבָּא = next week"]]],
 ["ק-ו-ם","getting up; standing",[["לָקוּם","lakum","to get up"],["קָם","kam","get up, gets up"],["מָקוֹם","makom","a place"]]],
 ["י-ש-ב","sitting",[["לָשֶׁבֶת","lashevet","to sit"],["יוֹשֵׁב","yoshev","sit, sits"],["שֵׁב!","shev","sit! (to a man)"],["יְשִׁיבָה","yeshiva","a meeting; a yeshiva"]]],
 ["ר-צ-ה","wanting",[["לִרְצוֹת","lirtsot","to want"],["רוֹצֶה","rotse","want, wants"],["רָצוֹן","ratson","a wish, will"]]],
 ["א-ה-ב","love",[["לֶאֱהוֹב","le'ehov","to love, to like"],["אוֹהֵב","ohev","love, loves"],["אַהֲבָה","ahava","love"]]],
 ["ק-ר-א","reading; calling",[["לִקְרוֹא","likro","to read"],["קוֹרֵא","kore","read, reads"],["קְרִיאָה","kri'a","reading"]]],
 ["נ-ו-ח","rest",[["לָנוּחַ","lanu'ach","to rest"],["נָח","nach","rest, rests"],["נוֹחַ","no'ach","comfortable"],["מְנוּחָה","menucha","rest"]]],
 ["ע-ז-ר","help",[["לַעֲזוֹר","la'azor","to help"],["עוֹזֵר","ozer","help, helps"],["עֶזְרָה","ezra","help"]]],
 ["ע-ל-ה","going up",[["לַעֲלוֹת","la'alot","to go up; to cost"],["עוֹלֶה","ole","go up, goes up; costs"],["מַעֲלִית","ma'alit","an elevator"],["עֲלִיָּה","aliya","a rise; moving to Israel"]]],
 ["י-צ-א","going out",[["לָצֵאת","latset","to go out"],["יוֹצֵא","yotse","go out, goes out"],["יְצִיאָה","yetsi'a","an exit"]]],
 ["ק-ב-ל","getting",[["לְקַבֵּל","lekabel","to get, to receive"],["מְקַבֵּל","mekabel","get, gets"],["קַבָּלָה","kabala","a receipt"]]],
 ["ל-ב-ש","clothes",[["לִלְבּוֹשׁ","lilbosh","to wear"],["לוֹבֵשׁ","lovesh","wear, wears"],["לְהִתְלַבֵּשׁ","lehitlabesh","to get dressed"],["מִתְלַבֵּשׁ","mitlabesh","get, gets dressed"]]],
 ["ר-ג-ש","feeling",[["לְהַרְגִּישׁ","lehargish","to feel"],["מַרְגִּישׁ","margish","feel, feels"],["רֶגֶשׁ","regesh","a feeling"],["לְהִתְרַגֵּשׁ","lehitragesh","to get excited"],["מִתְרַגֵּשׁ","mitragesh","be excited, is excited"]]],
 ["ק-ש-ר","connection",[["לְהִתְקַשֵּׁר","lehitkasher","to call (on the phone)"],["מִתְקַשֵּׁר","mitkasher","call, calls"],["קֶשֶׁר","kesher","a connection"]]],
 ["כ-נ-ס","going in; gathering",[["לְהִיכָּנֵס","lehikanes","to go in, to enter"],["נִכְנָס","nichnas","go in, goes in"],["כְּנִיסָה","knisa","an entrance"],["כְּנֶסֶת","kneset","the Knesset (Israel's parliament)"]]],
 ["פ-ג-ש","meeting",[["לִפְגּוֹשׁ","lifgosh","to meet (someone)"],["לְהִיפָּגֵשׁ","lehipagesh","to meet (each other)"],["פְּגִישָׁה","pgisha","a meeting"]]],
 ["נ-ת-ן","giving",[["לָתֵת","latet","to give"],["נוֹתֵן","noten","give, gives"],["תֵּן!","ten","give! (to a man)"],["מַתָּנָה","matana","a gift"]]],
 ["ל-ק-ח","taking",[["לָקַחַת","lakachat","to take"],["לוֹקֵחַ","loke'ach","take, takes"],["לָקוֹחַ","lako'ach","a customer"]]],
 ["ג-מ-ר","finishing",[["לִגְמוֹר","ligmor","to finish"],["גּוֹמֵר","gomer","finish, finishes"],["גָּמַרְתִּי","gamarti","I finished"]]],
 ["ז-כ-ר","remembering",[["לִזְכּוֹר","lizkor","to remember"],["זוֹכֵר","zocher","remember, remembers"],["זִכָּרוֹן","zikaron","a memory"],["מַזְכִּיר","mazkir","a secretary"]]],
 ["ז-מ-ן","time; inviting",[["לְהַזְמִין","lehazmin","to order; to invite"],["זְמַן","zman","time"],["הַזְמָנָה","hazmana","an order; an invitation"]]],
 ["ח-ז-ר","coming back",[["לַחֲזוֹר","lachazor","to come back"],["חוֹזֵר","chozer","come back, comes back"],["חֲזָרָה","chazara","a return; going over again"]]],
 ["ה-ל-ך","going",[["לָלֶכֶת","lalechet","to go, to walk"],["הוֹלֵךְ","holech","go, goes"],["הָלַךְ","halach","he went"]]],
 ["ג-ד-ל","big; growing",[["גָּדוֹל","gadol","big"],["לִגְדּוֹל","ligdol","to grow up"],["גּוֹדֶל","godel","a size"]]],
 ["ח-ד-ש","new",[["חָדָשׁ","chadash","new"],["חוֹדֶשׁ","chodesh","a month"],["חֲדָשׁוֹת","chadashot","the news"]]],
 ["י-ל-ד","children; birth",[["יֶלֶד","yeled","a child, a boy"],["יַלְדָּה","yalda","a girl"],["הוּלֶדֶת","huledet","birth · יוֹם הוּלֶדֶת = a birthday"]]],
 ["שׂ-מ-ח","joy",[["שָׂמֵחַ","same'ach","happy"],["שִׂמְחָה","simcha","joy"],["בְּשִׂמְחָה","besimcha","gladly"]]],
 ["ט-ע-ם","taste",[["טָעִים","ta'im","tasty"],["טַעַם","ta'am","a taste"],["לִטְעוֹם","lit'om","to taste"]]],
 ["ס-ל-ח","forgiving",[["סְלִיחָה","slicha","sorry; excuse me"],["לִסְלוֹחַ","lislo'ach","to forgive"]]],
];
let BKRIX=null;const bkPl=s=>String(s).replace(/[֑-ׇ!]/g,"");
// plain word → the roots it can come from (רצה can be "wanted" or "runs"; the meaning decides)
function bkRootIx(){if(BKRIX)return BKRIX;BKRIX=new Map();const put=(p,i)=>{const a=BKRIX.get(p)||[];if(!a.includes(i))a.push(i);BKRIX.set(p,a)};BKROOTS.forEach((r,i)=>r[2].forEach(w=>put(bkPl(w[0]),i)));
 try{if(typeof V!="undefined")V.forEach(v=>{const a=BKRIX.get(bkPl(v.infinitive.h));if(!a||a.length!=1)return;["present","past","future"].forEach(t=>(v[t]||[]).forEach(f=>{const p=bkPl(f.h);if(p)put(p,a[0])}))})}catch(e){}
 return BKRIX}
const bkStems=t=>String(t||"").toLowerCase().replace(/\(.*?\)|·.*$/g," ").split(/[^a-z]+/).filter(x=>x.length>2&&!/^(the|and|you|man|woman|men|women|group|was|will|did|has|have|for|not)$/.test(x)).map(x=>x.slice(0,4));
function bkRootOf(w,g){const ix=bkRootIx(),p=bkPl(w);let a=ix.get(p);if(!a&&p.length>3&&"והבלמשכ".includes(p[0]))a=ix.get(p.slice(1));if(!a)return null;if(a.length==1)return a[0];
 if(g){const gs=bkStems(g),m=a.filter(i=>BKROOTS[i][2].some(x=>bkStems(x[2]).some(s=>gs.includes(s)))||bkStems(BKROOTS[i][1]).some(s=>gs.includes(s)));if(m.length==1)return m[0]}return null}
// the root part of the word pop-up
function bkRootHtml(k,g){const i=bkRootOf(k,g);if(i==null)return"";const r=BKROOTS[i],p=bkPl(k),fam=r[2].filter(w=>bkPl(w[0])!=p&&bkPl(w[0])!=p.slice(1)).slice(0,5);
 return `<div class=wroot><div class=wrh>Root <b dir=rtl data-nonk=1>${r[0]}</b> <span>· ${esc(r[1])}</span></div><div class=wrs>Words from the same root:</div><div class=wrf>${fam.map(w=>`<span class=wrw><b dir=rtl data-nonk=1>${esc(w[0])}</b><small>${esc(w[1])} · ${esc(w[2].split(" · ")[0])}</small></span>`).join("")}</div>${typeof tab!="undefined"&&tab=="book"?`<button class=link data-bkroots=1>How Hebrew roots work →</button>`:""}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-bkroots]");if(!b)return;e.preventDefault();try{wpopOff()}catch(x){}bkGo("ch","roots")});
function bkRootsCh(){const fam=r=>`<div class=bkchips>${r[2].map(w=>`<span class=bkchip><span class=bkchh dir=rtl>${bkWN(w[0],"",w[2].split(" · ")[0],1)}</span><small class=bkcht>${esc(w[1])}</small><small class=bkchg>${esc(w[2].split(" · ")[0])}</small></span>`).join("")}</div>`,R=x=>BKROOTS.find(r=>r[0]==x);
 const P=(t)=>`<p class=bkp>${t}</p>`;
 return `<div class=bkrule><span class=bktag>How Hebrew works</span>
 ${P("Most Hebrew words are built from a <b>root</b>: usually three letters that carry the core meaning. Vowels and a few extra letters around the root make different words from it.")}
 <div class=bkpt>${P(`The root <b class=bkmean dir=rtl data-nonk=1>כ-ת-ב</b> is about <b class=bkmean>writing</b>:`)}${fam(R("כ-ת-ב"))}</div>
 <div class=bkpt>${P(`The root <b class=bkmean dir=rtl data-nonk=1>ס-פ-ר</b> is about <b class=bkmean>books, stories and numbers</b>:`)}${fam(R("ס-פ-ר"))}</div>
 <div class=bkpt>${P(`The root <b class=bkmean dir=rtl data-nonk=1>ח-ד-ש</b> is about <b class=bkmean>new</b>:`)}${fam(R("ח-ד-ש"))}</div></div>
 <div class=bkrule><span class=bktag>Patterns</span>
 ${P("The same shapes come back again and again. Once you know a shape, you can often guess what a new word means.")}
 <div class=bkpt>${P(`<b>o-e</b> = someone who does it, in the present: <b class=bkmean>write(s), learn(s), work(s)</b>:`)}<div class=bkchips>${[["כּוֹתֵב","kotev","write, writes"],["לוֹמֵד","lomed","learn, learns"],["עוֹבֵד","oved","work, works"],["אוֹכֵל","ochel","eat, eats"]].map(w=>`<span class=bkchip><span class=bkchh dir=rtl>${bkWN(w[0],"",w[2],1)}</span><small class=bkcht>${w[1]}</small><small class=bkchg>${w[2]}</small></span>`).join("")}</div></div>
 <div class=bkpt>${P(`<b>mi-a</b> = a thing: <b class=bkmean>a letter, a number</b>:`)}<div class=bkchips>${[["מִכְתָּב","michtav","a letter"],["מִסְפָּר","mispar","a number"]].map(w=>`<span class=bkchip><span class=bkchh dir=rtl>${bkWN(w[0],"",w[2],1)}</span><small class=bkcht>${w[1]}</small><small class=bkchg>${w[2]}</small></span>`).join("")}</div></div>
 <div class=bkpt>${P(`<b>-i-a</b> = the action: <b class=bkmean>writing, a ride, a meeting, an exit</b>:`)}<div class=bkchips>${[["כְּתִיבָה","ktiva","writing"],["נְסִיעָה","nesi'a","a ride"],["פְּגִישָׁה","pgisha","a meeting"],["יְצִיאָה","yetsi'a","an exit"]].map(w=>`<span class=bkchip><span class=bkchh dir=rtl>${bkWN(w[0],"",w[2],1)}</span><small class=bkcht>${w[1]}</small><small class=bkchg>${w[2]}</small></span>`).join("")}</div></div>
 <div class=bkpt>${P(`<b>hit-</b> is often doing it to yourself: <b class=bkmean>to get dressed, to shower</b>:`)}<div class=bkchips>${[["לְהִתְלַבֵּשׁ","lehitlabesh","to get dressed"],["לְהִתְקַלֵּחַ","lehitkale'ach","to shower"]].map(w=>`<span class=bkchip><span class=bkchh dir=rtl>${bkWN(w[0],"",w[2],1)}</span><small class=bkcht>${w[1]}</small><small class=bkchg>${w[2]}</small></span>`).join("")}</div></div></div>
 <div class=bkrule><span class=bktag>Good to know</span>
 ${P("Some root letters like to hide. In <b>בָּא</b> (comes) the root is ב-ו-א, and the ו is gone. In <b>תֵּן!</b> (give!) the root is נ-ת-ן, and the first נ is gone.")}
 ${P("When you meet a new word, look for three letters you know. Tap any word in the Book: the pop-up shows its root and other words from the same family.")}</div>`}
const BKRQ=[["מִכְתָּב","a letter","כ-ת-ב","writing"],["מִסְפָּר","a number","ס-פ-ר","books, stories, numbers"],["חוֹדֶשׁ","a month","ח-ד-ש","new"],["מָקוֹם","a place","ק-ו-ם","getting up; standing"],["מַתָּנָה","a gift","נ-ת-ן","giving"],["עֲבוֹדָה","work, a job","ע-ב-ד","work"],["תַּלְמִיד","a pupil","ל-מ-ד","learning"],["מַחְשֵׁב","a computer","ח-ש-ב","thinking, counting"],["יְצִיאָה","an exit","י-צ-א","going out"],["זְמַן","time","ז-מ-ן","time; inviting"]];

/* ---------- warm-up: a few cards from the last lesson with this student ---------- */
const BKGEN={barbara:"f",david:"m",diana:"f",ezra:"m",sarah:"f",sarai:"f",valeria:"f"};
function bkStuGen(){let m={};try{m=JSON.parse(bkGet("hvbk_gen")||"{}")||{}}catch(e){}if(m[BK.stu])return m[BK.stu];const nm=(bkWho()||"").trim().split(/\s+/)[0].toLowerCase();return(BK.stu.startsWith("p:")&&BKGEN[BK.stu.slice(2)])||BKGEN[nm]||""}
// a card for the other gender: swap it for the same sentence in the student's gender (or leave it out)
function bkWarmGen(id,g){if(!g||!id.startsWith("w:bk:"))return id;const p=id.split(":"),cs=bkCards(p[2]),x=cs[+p[3]];if(!x||!x.g||x.g==g||(x.f&&g=="f"))return id;
 const sw=g=="m"?x.en.replace(/\(to a woman\)/g,"(to a man)").replace(/\(to women\)/g,"(to men, or a group)"):x.en.replace(/\(to a man\)/g,"(to a woman)").replace(/\(to men, or a group\)/g,"(to women)");
 const j=cs.findIndex(y=>y.en==sw&&(y.g==g||!y.g)&&y!==x);return j>=0?"w:bk:"+p[2]+":"+j:null}
function bkWarmIds(){if(!(typeof TCH!="undefined"&&TCH&&BK.stu))return null;const L=bkLessons(),days=bkLessonDays(L);if(!days.length)return null;
 const today=bkDayS(bkNow()),pick=days.find(d=>d!=today)||days[0],g=bkStuGen();
 const get=d=>bkCovIds(null,bkLessonKeys(L[d])).map(id=>{try{return bkWarmGen(id,g)}catch(e){return id}}).filter(Boolean);
 let ids=[...new Set(get(pick))];
 if(ids.length<6){for(const d of days){if(d==pick||d==today)continue;ids=[...new Set([...ids,...get(d)])];if(ids.length>=6)break}}
 // sentences first, then single words
 const len=id=>{try{return(wMake(id).full.he||"").trim().split(/\s+/).length}catch(e){return 0}};ids=bkShuf(ids).map(id=>[id,len(id)]).filter(x=>x[1]).sort((a,b)=>(b[1]>1)-(a[1]>1)).map(x=>x[0]);
 return ids.length?{ids:ids.slice(0,6),t:bkDayT(pick),today:pick==today,g}:null}
function bkWarmCard(){let w=null;try{w=bkWarmIds()}catch(e){}if(!w)return"";BK._wu=w;
 return `<div class="bkprac bkwu0"><div><b>🔥 Warm-up · 5 minutes</b><small>${w.ids.length} cards from ${w.today?"today's lesson":"the last lesson"} with ${esc(bkWho())} (${bkDate(w.t)}). Say each one in Hebrew.<br>Sentences for ${w.g=="f"?"a woman":w.g=="m"?"a man":"anyone"} · <button type=button class=bkwug data-wu=g>change</button></small></div><button type=button class=bkbtn data-wu=o>Start the warm-up</button></div>`}
function bkWarmDraw(){let o=document.getElementById("bkwu");const W=BK.wu;if(!W){if(o)o.remove();return}if(!o){o=document.createElement("div");o.id="bkwu";document.body.appendChild(o)}const n=W.ids.length;
 if(W.i>=n){o.innerHTML=`<div class=bkwub role=dialog aria-modal=true><div class=bkwuh><b>🔥 Warm-up</b><button type=button class=bkwux data-wu=x aria-label=Close>✕</button></div><div class=bkwubar><i style="width:100%"></i></div><div class="bkwuc done"><div class=bkwuok>✓</div><div class=bkwuen>Warmed up!</div><p>Now on to today's lesson.</p></div><div class=bkwunav><span></span><button type=button class=bkbtn data-wu=x>Start the lesson</button></div></div>`;return}
 let m=null;try{m=wMake(W.ids[W.i])}catch(e){}if(!m||!m.full){W.ids.splice(W.i,1);return bkWarmDraw()}
 const he=m.full.he,en=m.full.en,tr=m.ans&&m.ans.t||"",nk=m.full.n&&(typeof NKD=="undefined"||NKD)?m.full.n:"";
 o.innerHTML=`<div class=bkwub role=dialog aria-modal=true><div class=bkwuh><b>🔥 Warm-up</b><span>${W.i+1} / ${n}</span><button type=button class=bkwux data-wu=x aria-label=Close>✕</button></div><div class=bkwubar><i style="width:${W.i/n*100}%"></i></div>
 <div class=bkwuc><small class=bkwul>Say it in Hebrew</small><div class=bkwuen>${esc(en)}</div>${W.show?`<div class=bkwuhe><div class=bkrow><span class=bkhe dir=rtl${nk?" data-nonk=1":""}>${esc(nk||he)}</span>${auBtn(m.full.n||he)}</div>${tr?`<small class=bkwutr>${esc(tr)}</small>`:""}</div>`:`<button type=button class="bkbtn gh" data-wu=s>Show the Hebrew</button>`}</div>
 <div class=bkwunav>${W.i?`<button type=button class="bkbtn gh sm" data-wu=p>← Back</button>`:"<span></span>"}${W.show?`<button type=button class=bkbtn data-wu=n>${W.i+1<n?"Next →":"Done ✓"}</button>`:""}</div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-wu]");const o=document.getElementById("bkwu");if(!b){if(o&&e.target===o){BK.wu=null;bkWarmDraw()}return}const a=b.dataset.wu;
 if(a=="g"){let m={};try{m=JSON.parse(bkGet("hvbk_gen")||"{}")||{}}catch(x){}m[BK.stu]=bkStuGen()=="f"?"m":"f";bkSet("hvbk_gen",JSON.stringify(m));BK.st._gen={d:1,g:m[BK.stu],l:bkNow()};BK.dirty._gen=1;bkSave();bkPushSoon();BK._wu=null;const y=scrollY;book();window.scrollTo(0,y);return}
 if(a=="o"){const w=BK._wu||bkWarmIds();if(!w)return;BK.wu={ids:w.ids.slice(),i:0,show:0};return bkWarmDraw()}const W=BK.wu;if(!W)return;
 if(a=="x")BK.wu=null;else if(a=="s")W.show=1;else if(a=="n"){W.i++;W.show=0}else if(a=="p"){W.i--;W.show=1}bkWarmDraw()});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&BK.wu){BK.wu=null;bkWarmDraw()}});

/* ---------- "I can…" goals for each unit ---------- */
const BKUFIRST={1:1,2:10,3:20,4:26,5:31,6:37,7:42,8:49,9:62,10:68,11:74,12:81};
const bkGoalOn=(u,i)=>bkCovOn("cp"+u+"|goal:"+i);
function bkGoals(u,tick){const G=(typeof BKGOALS!="undefined"&&BKGOALS[u])||[];if(!G.length)return"";const T=typeof TCH!="undefined"&&TCH,dn=G.filter((_,i)=>bkGoalOn(u,i)).length;
 const note=tick?(T?(BK.stu?`Tick each goal ${esc(bkWho())} can really do now, out loud.`:"Choose a student at the top to tick the goals."):"Tick each goal you can really do now, out loud."):"By the end of this unit, you will be able to say:";
 return `<div class="bkcard bkgoals${tick?"":" pre"}"><div class=bkgoh><span class=bktag>🎯 I can…</span>${tick?`<small>${dn} / ${G.length}</small>`:`<small>Unit ${u}</small>`}</div><p class=bkgon>${note}</p>
 <div class=bkgol>${G.map((g,i)=>{const on=tick&&bkGoalOn(u,i);return tick?`<button type=button class="bkgo${on?" on":""}" data-bk=goal data-gk="cp${u}|goal:${i}" aria-pressed=${on}><i>${on?"✓":""}</i><span>I can ${esc(g)}.</span></button>`:`<div class=bkgo><i>•</i><span>I can ${esc(g)}.</span></div>`}).join("")}</div></div>`}
function bkGoalsHome(){if(typeof BKGOALS=="undefined")return"";const T=typeof TCH!="undefined"&&TCH;if(T&&!BK.stu)return"";const rows=Object.keys(BKGOALS).map(u=>{const G=BKGOALS[u],dn=G.filter((_,i)=>bkGoalOn(u,i)).length;return `<button type=button class="bkgr${dn&&dn==G.length?" full":""}" data-bk="ch:cp${u}"><span>Unit ${u}</span><span class=bkgrd>${G.map((_,i)=>`<i class="${bkGoalOn(u,i)?"on":""}"></i>`).join("")}</span><small>${dn} / ${G.length}</small></button>`}).join("");
 return `<div class="bkcard bkgoalsh"><div class=bkgoh><span class=bktag>🎯 I can…</span><small>the goals of each unit</small></div><div class=bkgrs>${rows}</div></div>`}

/* ---------- real life: one short piece per unit, only with words already learned ---------- */
// keep a word and the punctuation after it together on one line
const bkNwP=h=>h.replace(/(<button type=button class="hw[^"]*"[^>]*>(?:(?!<\/button>)[^])*<\/button>)([.,?!…:]+)/g,'<span class=bknw>$1$2</span>');
function bkReal(u){const R=typeof BKUREAL!="undefined"&&BKUREAL[u];if(!R)return"";const all=[R.head,...R.lines.map(l=>l[1])].filter(Boolean).map(bkPlainN).join(" "),sp=[...new Set(R.lines.map(l=>l[0]).filter(Boolean))];
 const line=(l,cls)=>`<div class="${cls}">${l[0]&&R.kind=="chat"?`<small class=bkrlw data-nonk=1>${esc(l[0])}</small>`:""}<div class=bkrow><span class=bkhe dir=rtl>${bkNwP(bkTN(l[1]))}</span>${auBtn(bkPlainN(l[1]))}</div><small class=bkrle>${esc(l[2])}</small></div>`;
 const body=R.kind=="chat"?`<div class=bkrlchat>${R.lines.map(l=>line(l,"bkrlm"+(sp.indexOf(l[0])%2?" b":""))).join("")}</div>`
  :`<div class="bkrlpaper ${R.kind}">${R.head?`<div class=bkrlhd><div class=bkrow><span class=bkhe dir=rtl>${bkTN(R.head)}</span>${auBtn(bkPlainN(R.head))}</div>${R.headen?`<small class=bkrle>${esc(R.headen)}</small>`:""}</div>`:""}${R.lines.map(l=>line(l,"bkrll")).join("")}</div>`;
 return `<section class=bksec><div class=bksh2><span class=bknum data-nonk=1>📱</span><h3>Real life · ${esc(R.t)}</h3></div><p class=bklead>${esc(R.lead)} Every word in it is one you already know.</p><div class="bkcard bkreal"><div class=bkstb><span class=bkstp>${auBtn(all,1)}<span>Listen to all of it</span></span><button type=button class="bkbtn gh sm" data-bk=rlen>Show the English</button></div>${body}</div></section>`}

/* ---------- teacher only: a tiny mark on any card or section, "Claude, look at this" ---------- */
// kept in localStorage (hv_fix) on the teacher's device: {key:{t,ch,stu,txt}}. Claude reads and clears them on request.
const BKFX_K="hv_fix";
const bkFx=()=>{try{return JSON.parse(localStorage.getItem(BKFX_K)||"{}")}catch(e){return{}}};
const bkFxSet=o=>{try{localStorage.setItem(BKFX_K,JSON.stringify(o))}catch(e){}};
const BKFX_SEL=".bk .bq,.bk .bksh2,.bk .bkpt,.bk .bkrule,.bk .bkcard,.bk .bkpgb,.bk .bkrlm,.bk .bkrll,.bk .bkhero";
function bkFxKey(el){const ch=BK.ch||BK.view||"home";if(el.dataset.bq)return ch+"|q:"+el.dataset.bq;
 const sel=el.classList.contains("bksh2")?".bksh2":el.classList.contains("bkpt")?".bkpt":el.classList.contains("bkrule")?".bkrule":el.classList.contains("bkpgb")?".bkpgb":el.classList.contains("bkrlm")?".bkrlm":el.classList.contains("bkrll")?".bkrll":el.classList.contains("bkhero")?".bkhero":".bkcard";
 const i=[...document.querySelectorAll(".bk "+sel)].indexOf(el);return ch+"|"+sel.slice(3)+":"+i}
function bkFxDeco(){if(!(typeof TCH!="undefined"&&TCH))return;const m=bkFx();document.querySelectorAll(BKFX_SEL).forEach(el=>{if(el.querySelector(":scope > .bkfx"))return;
  if(el.classList.contains("bkcard")&&el.querySelector(".bq,.bkpt,.bkrule"))return; // the parts inside are marked one by one
  const k=bkFxKey(el),b=document.createElement("button");b.type="button";b.className="bkfx"+(m[k]?" on":"");b.dataset.fx=k;b.title=m[k]?"Marked for Claude to look at · tap to remove":"Mark this for Claude to look at";b.setAttribute("aria-label",b.title);b.setAttribute("data-nonk","1");
  if(getComputedStyle(el).position=="static")el.style.position="relative";el.prepend(b)})}
let bkFxT=0;new MutationObserver(()=>{clearTimeout(bkFxT);bkFxT=setTimeout(bkFxDeco,80)}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".bkfx");if(!b)return;e.preventDefault();e.stopPropagation();const m=bkFx(),k=b.dataset.fx;
 if(m[k])delete m[k];else{const el=b.parentElement,c=BKMAP.get(BK.ch);m[k]={t:Date.now(),ch:BK.ch||"",lesson:c?(c.t||""):"",stu:BK.stu||"",txt:(el.innerText||"").replace(/\s+/g," ").trim().slice(0,400)}}
 bkFxSet(m);b.classList.toggle("on",!!m[k]);b.title=m[k]?"Marked for Claude to look at · tap to remove":"Mark this for Claude to look at"},true);
