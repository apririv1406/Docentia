/* DOCENTIA · módulos ampliados del cuaderno */
(function(){
'use strict';
let view=null,studentId=null,journalDate='';
const byId=id=>document.getElementById(id);
const safe=v=>esc(v==null?'':String(v));
const valIn=id=>byId(id)?.value?.trim()||'';
function prep(g){g.profiles=g.profiles||{};g.lessons=g.lessons||[];g.journal=g.journal||{};g.resources=g.resources||[];g.timetable=g.timetable||[];g.behaviorLog=g.behaviorLog||[];g.students.forEach(s=>g.profiles[s.id]=g.profiles[s.id]||{notes:'',strengths:'',support:''})}
const css=[
'#app .suite-tabs{display:flex;gap:7px;overflow-x:auto;padding:4px 0 12px;margin:0 0 12px}',
'#app .suite-tabs button{white-space:nowrap;border-radius:99px;padding:8px 14px;min-height:40px;font-size:13px}',
'#app .suite-tabs button.active{background:var(--g);border-color:var(--g);color:white}',
'#app .suite-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:8px 0 16px}',
'#app .suite-title{font-size:clamp(23px,3vw,30px);font-weight:800;letter-spacing:-.035em;margin:0}',
'#app .suite-sub{color:var(--mu);font-size:13px;margin:5px 0 0}',
'#app .suite-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}',
'#app .suite-panel{background:var(--sf);border:1px solid var(--bd);border-radius:16px;padding:17px;min-width:0;box-shadow:var(--sh)}',
'#app .suite-panel h3{font-size:15px;margin:0 0 12px;font-weight:800}',
'#app .suite-field{display:flex;flex-direction:column;gap:5px;margin:10px 0;min-width:0}',
'#app .suite-field label{font-size:12px;font-weight:700;color:var(--mu)}',
'#app .suite-field input,#app .suite-field textarea,#app .suite-field select{width:100%;min-width:0}',
'#app .suite-field textarea{min-height:78px}',
'#app .suite-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}',
'#app .suite-form .wide{grid-column:1/-1}',
'#app .suite-list{display:flex;flex-direction:column;gap:8px}',
'#app .suite-item{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:12px;border:1px solid var(--bd);border-radius:12px;background:var(--sf)}',
'#app .suite-item-main{min-width:0;flex:1;overflow-wrap:anywhere}',
'#app .suite-item-meta{font-size:12px;color:var(--mu);margin-top:3px}',
'#app .suite-actions{display:flex;gap:6px;flex-wrap:wrap}',
'#app .suite-actions button{min-height:34px;padding:5px 10px;font-size:12px}',
'#app .suite-student{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px;border-bottom:1px solid var(--bd)}',
'#app .suite-student button{border:0;background:transparent;text-align:left;font-weight:700;padding:4px 0}',
'#app .suite-student small{display:block;color:var(--mu);font-weight:400;margin-top:3px}',
'#app .suite-day{display:grid;grid-template-columns:90px minmax(0,1fr);gap:10px;padding:11px 0;border-bottom:1px solid var(--bd)}',
'#app .suite-empty{padding:28px 14px;text-align:center;color:var(--mu);border:1px dashed var(--bd);border-radius:13px}',
'#app .suite-link{color:var(--g);font-weight:700;overflow-wrap:anywhere}',
'#app .suite-table{width:100%;border-collapse:collapse}',
'#app .suite-table td,#app .suite-table th{padding:9px 10px;text-align:left;border-bottom:1px solid var(--bd);white-space:normal}',
'#app .suite-table th{font-size:11px;text-transform:uppercase;color:var(--mu)}',
'#app .suite-note{background:var(--sf2);padding:12px 14px;border-radius:12px;color:var(--mu);font-size:13px;margin:12px 0}',
'@media(max-width:700px){#app .suite-grid,#app .suite-form{grid-template-columns:1fr}#app .suite-form .wide{grid-column:auto}#app .suite-day{grid-template-columns:70px minmax(0,1fr)}#app .suite-panel{padding:14px}}'
].join('');
let extraCss='#app .docentia-global-nav{display:flex;align-items:center;justify-content:space-between;gap:18px;background:#173F3A;color:#fff;padding:12px 16px;border-radius:18px;margin:0 0 22px;box-shadow:0 8px 24px rgba(23,63,58,.12)}#app .docentia-brand{display:flex;align-items:center;gap:10px;flex-shrink:0}#app .docentia-brand-mark{width:36px;height:36px;border-radius:11px;background:#D8B978;color:#173F3A;display:grid;place-items:center;font-size:21px;font-weight:900}#app .docentia-brand-name{font-size:15px;font-weight:900;letter-spacing:.04em;line-height:1.1}#app .docentia-brand-sub{font-size:9px;letter-spacing:.12em;color:#d4e0da;margin-top:3px}#app .docentia-nav-links{display:flex;align-items:center;gap:5px;min-width:0}#app .docentia-global-nav button,#app .docentia-more summary{white-space:nowrap;border:0;background:transparent;color:#e3ece7;font-weight:700;padding:10px 13px;min-height:40px;border-radius:10px;font-size:13px;cursor:pointer;list-style:none}#app .docentia-global-nav button.active,#app .docentia-more summary.active{background:#54766A;color:#fff}#app .docentia-more{position:relative}#app .docentia-more summary::-webkit-details-marker{display:none}#app .docentia-more summary:after{content:"⌄";padding-left:7px}#app .docentia-more-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:20;min-width:180px;padding:6px;background:var(--sf);border:1px solid var(--bd);border-radius:12px;box-shadow:var(--sh);display:flex;flex-direction:column}#app .docentia-more-menu button{color:var(--tx);text-align:left;width:100%}#app .docentia-more-menu button.active{background:var(--sf2);color:var(--g)}#app .docentia-settings{display:grid;grid-template-columns:210px minmax(0,1fr);gap:18px}#app .docentia-settings-menu{display:flex;flex-direction:column;gap:4px;position:sticky;top:12px}#app .docentia-settings-menu button{text-align:left;border:0;background:transparent;color:var(--mu);padding:11px 13px;border-radius:9px}#app .docentia-settings-menu button.active{background:var(--sf2);color:var(--g);font-weight:800}#app .docentia-settings-content{min-width:0}#app .docentia-week{display:grid;grid-template-columns:repeat(5,minmax(150px,1fr));gap:10px;overflow-x:auto;padding-bottom:8px}#app .docentia-week-day{background:var(--sf2);border:1px solid var(--bd);border-radius:14px;padding:10px;min-height:190px}#app .docentia-week-day h3{font-size:13px;margin:0 0 10px;padding:4px 3px;color:var(--g)}#app .docentia-event{border-left:4px solid #54766A;background:var(--sf);border-radius:9px;padding:9px;margin:0 0 8px;box-shadow:0 2px 8px rgba(20,40,30,.05);min-width:0}#app .docentia-event-time{font-size:11px;font-weight:800;color:var(--g);font-variant-numeric:tabular-nums}#app .docentia-event-title{font-size:12px;font-weight:800;margin-top:4px;overflow-wrap:anywhere}#app .docentia-event-meta{font-size:11px;color:var(--mu);margin-top:3px;overflow-wrap:anywhere}#app .docentia-event-delete{border:0;background:transparent;color:var(--mu);font-size:11px;padding:4px 0;margin-top:3px}#app .docentia-timetable-layout{display:grid;grid-template-columns:minmax(260px,.8fr) minmax(0,2fr);gap:16px;align-items:start}@media(max-width:850px){#app .docentia-global-nav{align-items:flex-start;flex-direction:column}#app .docentia-nav-links{width:100%;overflow-x:auto}#app .docentia-timetable-layout{grid-template-columns:1fr}}@media(max-width:700px){#app .docentia-settings{grid-template-columns:1fr}#app .docentia-settings-menu{position:static;flex-direction:row;overflow-x:auto}#app .docentia-global-nav{border-radius:14px;padding:12px}#app .docentia-brand{width:100%}#app .docentia-nav-links button,#app .docentia-more summary{padding:9px 11px;font-size:12px}}';extraCss+=`\n#app .docentia-dashboard{display:flex;flex-direction:column;gap:18px}\n#app .docentia-welcome{background:linear-gradient(120deg,#173F3A 0%,#285B50 100%);color:#fff;border-radius:20px;padding:26px 28px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px;box-shadow:0 12px 30px rgba(23,63,58,.14)}\n#app .docentia-welcome .eyebrow{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#D8B978;font-weight:800;margin:0 0 9px}\n#app .docentia-welcome h1{font-size:clamp(28px,4vw,40px);line-height:1.08;letter-spacing:-.04em;margin:0;font-weight:850}\n#app .docentia-welcome p{color:#d8e4de;margin:9px 0 0;font-size:14px}\n#app .docentia-welcome-meta{text-align:right;flex-shrink:0;color:#e0e9e4;font-size:13px}\n#app .docentia-welcome-meta strong{display:block;color:#fff;font-size:15px;margin-bottom:4px}\n#app .docentia-dashboard-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}\n#app .docentia-dash-kpi{background:var(--sf);border:1px solid var(--bd);border-radius:15px;padding:16px 18px;min-width:0;box-shadow:var(--sh)}\n#app .docentia-dash-kpi span{display:block;color:var(--mu);font-size:12px;font-weight:650}\n#app .docentia-dash-kpi strong{display:block;font-size:27px;line-height:1.2;letter-spacing:-.04em;margin-top:5px;color:var(--tx)}\n#app .docentia-dashboard-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.9fr);gap:14px;align-items:start}\n#app .docentia-dash-panel{background:var(--sf);border:1px solid var(--bd);border-radius:16px;padding:18px;min-width:0;box-shadow:var(--sh)}\n#app .docentia-dash-panel h2{font-size:17px;margin:0;font-weight:800;letter-spacing:-.02em}\n#app .docentia-dash-panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px}\n#app .docentia-dash-panel-head button{font-size:12px;padding:7px 10px;min-height:34px}\n#app .docentia-dash-list{display:flex;flex-direction:column;gap:8px}\n#app .docentia-dash-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--bd);min-width:0}\n#app .docentia-dash-row:last-child{border-bottom:0}\n#app .docentia-dash-time{width:62px;flex-shrink:0;color:var(--g);font-size:12px;font-weight:850;font-variant-numeric:tabular-nums}\n#app .docentia-dash-row-main{min-width:0;flex:1}\n#app .docentia-dash-row-main strong{display:block;font-size:13px;overflow-wrap:anywhere}\n#app .docentia-dash-row-main small{display:block;color:var(--mu);font-size:11px;margin-top:3px}\n#app .docentia-dash-empty{padding:18px 8px;text-align:center;color:var(--mu);font-size:13px}\n#app .docentia-groups-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n#app .docentia-group-card{display:block;text-align:left;background:var(--sf2);border:1px solid var(--bd);border-radius:13px;padding:14px;min-width:0;color:var(--tx)}
#app .docentia-group-visual{display:flex;align-items:flex-end;gap:5px;height:38px;margin-top:8px;padding:0 1px}
#app .docentia-group-visual span{flex:1;min-width:0;border-radius:4px 4px 1px 1px;background:var(--group-color);max-height:34px}
#app .docentia-group-foot{margin-top:5px!important}
#app .docentia-groups-grid{margin-bottom:14px}
#app .docentia-groups-grid .new{min-height:145px}
#app .docentia-groups-grid .new input{width:100%}\n#app .docentia-group-card:hover{border-color:var(--g);transform:translateY(-1px)}\n#app .docentia-group-card strong{display:block;font-size:14px;overflow-wrap:anywhere}\n#app .docentia-group-card small{display:block;color:var(--mu);font-size:11px;margin-top:5px}\n#app .docentia-group-card b{display:block;color:var(--g);font-size:19px;margin-top:9px}\n#app .docentia-alert{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--bd)}\n#app .docentia-alert:last-child{border:0}\n#app .docentia-alert strong{font-size:13px;display:block}\n#app .docentia-alert small{font-size:11px;color:var(--mu)}\n#app .docentia-demo-strip{display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--sf2);border:1px dashed var(--bd);border-radius:14px;padding:14px 16px}\n#app .docentia-demo-strip strong{font-size:13px;display:block}\n#app .docentia-demo-strip p{font-size:11px;color:var(--mu);margin:3px 0 0}\n#app .docentia-demo-strip button{flex-shrink:0}\n@media(max-width:850px){#app .docentia-dashboard-grid{grid-template-columns:1fr}#app .docentia-dashboard-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:600px){#app .docentia-welcome{align-items:flex-start;flex-direction:column;padding:22px}#app .docentia-welcome-meta{text-align:left}#app .docentia-groups-grid{grid-template-columns:1fr}#app .docentia-demo-strip{align-items:flex-start;flex-direction:column}#app .docentia-dashboard-kpis{gap:8px}#app .docentia-dash-kpi{padding:13px}#app .docentia-dash-kpi strong{font-size:23px}}\n`;extraCss+="\n#app .behavior-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 14px}\n#app .behavior-summary>div{background:var(--sf);border:1px solid var(--bd);border-radius:13px;padding:13px 15px}\n#app .behavior-summary strong{display:block;font-size:25px;line-height:1.1}\n#app .behavior-summary span{display:block;color:var(--mu);font-size:11px;margin-top:5px}\n#app .behavior-student-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--bd)}\n#app .behavior-student-row:last-child{border-bottom:0}\n#app .behavior-student-name{min-width:0}\n#app .behavior-student-name strong{display:block;font-size:13px}\n#app .behavior-student-name small{display:block;color:var(--mu);font-size:11px;margin-top:3px}\n#app .behavior-student-actions{display:flex;gap:6px;flex-shrink:0}\n#app .behavior-student-actions button{min-height:36px;padding:6px 10px;font-size:12px}\n#app .behavior-positive-button{border-color:#b9d9c5;color:#247348;background:#f1f8f3}\n#app .behavior-negative-button{border-color:#e8c2c2;color:#a33b3b;background:#fcf3f3}\n#app .behavior-positive-text{color:#247348;font-weight:750}\n#app .behavior-negative-text{color:#a33b3b;font-weight:750}\n#app .behavior-history-item{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--bd)}\n#app .behavior-history-item:last-child{border-bottom:0}\n#app .behavior-history-main{min-width:0;flex:1}\n#app .behavior-history-main strong{font-size:13px}\n#app .behavior-history-meta{font-size:11px;color:var(--mu);margin-top:4px}\n#app .behavior-history-main p{font-size:12px;margin:6px 0 0;color:var(--mu);white-space:pre-wrap}\n#app .behavior-delete{border:0;background:transparent;color:var(--mu);font-size:11px;padding:6px}\n#app .behavior-reason-list{display:flex;flex-direction:column;gap:7px}\n#app .behavior-reason-row{display:grid;grid-template-columns:80px minmax(0,1fr) auto auto;gap:7px;align-items:center}\n#app .behavior-reason-row input{min-width:0;width:100%}\n#app .behavior-reason-row button{min-height:34px;padding:5px 9px;font-size:11px}\n#app .behavior-add-reason{display:grid;grid-template-columns:150px minmax(0,1fr) auto;gap:10px;align-items:end;margin-top:13px;padding-top:12px;border-top:1px solid var(--bd)}\n#app .behavior-add-reason .suite-field{margin:0}\n@media(max-width:600px){\n #app .behavior-summary{gap:7px}\n #app .behavior-summary>div{padding:11px 9px}\n #app .behavior-summary strong{font-size:21px}\n #app .behavior-summary span{font-size:10px}\n #app .behavior-student-row{align-items:flex-start;flex-direction:column;gap:8px}\n #app .behavior-student-actions{width:100%}\n #app .behavior-student-actions button{flex:1}\n #app .behavior-reason-row{grid-template-columns:1fr 1fr}\n #app .behavior-reason-row input{grid-column:1/-1;grid-row:1}\n #app .behavior-add-reason{grid-template-columns:1fr}\n}\n";
const st=document.createElement('style');st.textContent=css+extraCss+`
/* DOCENTIA · interfaz unificada de trabajo docente */
body>.top{display:none!important}
#app{max-width:1600px;margin:0 auto}
#app .docentia-global-nav{position:sticky;top:8px;z-index:100;display:flex;align-items:center;gap:22px;justify-content:space-between;margin:0 0 22px;padding:10px 14px;background:var(--sf);color:var(--tx);border:1px solid var(--bd);border-radius:14px;box-shadow:0 5px 18px rgba(23,63,58,.07)}
#app .docentia-brand{gap:9px}
#app .docentia-brand-mark{width:37px;height:37px;border-radius:10px;background:#173F3A;color:#F4F0E7;font-size:21px}
#app .docentia-brand-name{font-size:15px;letter-spacing:.055em;color:var(--tx)}
#app .docentia-brand-sub{font-size:8px;letter-spacing:.105em;color:var(--mu)}
#app .docentia-nav-links{flex:1;justify-content:center;gap:3px}
#app .docentia-global-nav button,#app .docentia-more summary{color:var(--mu);font-size:13px;font-weight:700;padding:9px 13px;min-height:38px;border-radius:9px}
#app .docentia-global-nav button:hover,#app .docentia-more summary:hover{background:var(--sf2);color:var(--tx)}
#app .docentia-global-nav button.active,#app .docentia-more summary.active{background:#E7EFEB;color:#173F3A}
#app .docentia-more-menu{box-shadow:0 12px 30px rgba(23,63,58,.13)}
#app .docentia-more-menu button{color:var(--tx)}
#app .docentia-utilities{display:flex;align-items:center;gap:5px;flex-shrink:0}
#app .docentia-utilities button{min-height:36px;border-radius:9px;padding:7px 10px;font-size:12px}
#app .docentia-utilities .header-account{background:#173F3A;color:white;border:1px solid #173F3A;font-weight:750;padding:8px 13px}
#app .docentia-utilities .header-help{background:transparent;border:0;color:var(--mu)}
#app .docentia-utilities .header-theme{width:36px;padding:7px;display:grid;place-items:center;border:1px solid var(--bd);background:var(--sf)}
#app .docentia-utilities .header-theme svg{width:18px;height:18px}
#app .docentia-dashboard{gap:14px}
#app .docentia-welcome{padding:21px 24px;border-radius:15px;box-shadow:none;background:linear-gradient(112deg,#173F3A,#24574D)}
#app .docentia-welcome h1{font-size:clamp(27px,3vw,35px)}
#app .docentia-welcome p{font-size:13px}
#app .docentia-dashboard-kpis{gap:10px}
#app .docentia-dash-kpi{padding:13px 16px;border-radius:12px;box-shadow:none}
#app .docentia-dash-kpi strong{font-size:25px}
#app .docentia-dashboard-grid{gap:12px}
#app .docentia-dash-panel{padding:16px;border-radius:13px;box-shadow:none}
#app .docentia-dash-panel h2{font-size:16px}
#app .card,#app .suite-panel,#app .suite-item,#app .wrap,#app .gc{box-shadow:none;border-radius:12px}
#app .suite-panel{padding:16px}
#app .suite-title{font-size:24px}
#app .suite-tabs{gap:4px;border-bottom:1px solid var(--bd);padding:0 0 9px;margin-bottom:16px}
#app .suite-tabs button{border-radius:8px;padding:8px 12px;font-size:12px}
#app .suite-tabs button.active{background:#E7EFEB;color:#173F3A;border-color:transparent}
#app .gh{margin-bottom:12px}
#app .gh h1{font-size:29px}
#app nav button{border-radius:8px}
@media(max-width:1050px){
 #app .docentia-global-nav{gap:10px;flex-wrap:wrap}
 #app .docentia-nav-links{order:3;flex:1 0 100%;justify-content:flex-start;overflow-x:auto}
 #app .docentia-utilities{margin-left:auto}
}
@media(max-width:600px){
 #app .docentia-global-nav{top:4px;padding:9px 10px;margin-bottom:15px}
 #app .docentia-brand{flex:1}
 #app .docentia-brand-sub{display:none!important}
 #app .docentia-nav-links{gap:2px}
 #app .docentia-global-nav button,#app .docentia-more summary{padding:8px 10px;font-size:12px}
 #app .docentia-utilities{gap:3px}
 #app .docentia-utilities .header-account{padding:7px 9px}
 #app .docentia-utilities .header-help{display:none}
 #app .docentia-dashboard-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* Renovación visual del espacio de clase */
#app .class-workspace-head{position:relative;overflow:hidden;margin:0 0 17px;padding:17px 22px 23px;border:1px solid var(--bd);border-radius:20px;background:linear-gradient(112deg,#173F3A 0%,#28594F 72%,#426C5F 100%);color:#fff;box-shadow:0 10px 26px rgba(23,63,58,.10)}
#app .class-workspace-head:after{content:"";position:absolute;width:260px;height:260px;border:1px solid rgba(255,255,255,.09);border-radius:50%;right:-75px;top:-145px;box-shadow:0 0 0 28px rgba(255,255,255,.025),0 0 0 58px rgba(255,255,255,.02);pointer-events:none}
#app .class-head-top{display:flex;align-items:center;justify-content:space-between;gap:12px;position:relative;z-index:1}
#app .class-back{border:1px solid rgba(255,255,255,.26)!important;background:rgba(255,255,255,.09)!important;color:#fff!important;border-radius:9px!important;padding:7px 11px!important;min-height:34px!important;font-size:12px!important}
#app .class-head-label{font-size:9px;letter-spacing:.17em;font-weight:800;color:#D8B978}
#app .class-head-title{display:flex;align-items:center;gap:15px;margin-top:18px;position:relative;z-index:1}
#app .class-monogram{width:53px;height:53px;display:grid;place-items:center;flex-shrink:0;border-radius:15px;background:#D8B978;color:#173F3A;font-size:25px;font-weight:850;box-shadow:0 5px 13px rgba(0,0,0,.12)}
#app .class-head-title h1{font-size:clamp(25px,3vw,32px);font-weight:800;letter-spacing:-.04em;margin:0}
#app .class-head-title p{margin:4px 0 0;color:#dce8e1;font-size:12px}
#app .class-section-nav{background:var(--sf);border:1px solid var(--bd);border-radius:16px;padding:12px 13px 0;margin-bottom:17px;box-shadow:0 3px 12px rgba(23,63,58,.035)}
#app .class-nav-caption{font-size:9px;letter-spacing:.15em;font-weight:800;color:var(--mu);padding:0 5px 8px}
#app .class-section-nav .suite-tabs{display:flex;align-items:center;gap:4px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;padding:0 2px 10px;margin:0;border:0}
#app .class-section-nav .suite-tabs button{flex:0 0 auto;white-space:nowrap;min-height:39px;border:1px solid transparent;border-radius:9px;padding:8px 13px;background:transparent;color:var(--mu);font-size:12px;font-weight:700;transition:background .16s ease,color .16s ease,border-color .16s ease}
#app .class-section-nav .suite-tabs button:hover{background:var(--sf2);color:var(--tx)}
#app .class-section-nav .suite-tabs button.active{background:#E7EFEB;color:#173F3A;border-color:#D7E4DC;box-shadow:inset 0 -2px 0 #54766A}
#app .class-section-content{min-width:0;animation:classContentIn .2s ease-out}
@keyframes classContentIn{from{opacity:.72;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
#app .class-section-content .suite-toolbar{margin-top:3px}
#app .class-section-content .suite-panel{border-radius:15px}
#app .class-section-content .suite-title{letter-spacing:-.04em}
#app .class-section-content .suite-panel h3{letter-spacing:-.015em}
#app .docentia-global-nav{border-radius:15px;padding:10px 14px}
#app .docentia-nav-links{gap:5px}
#app .docentia-global-nav button.active,#app .docentia-more summary.active{background:#E7EFEB;color:#173F3A;box-shadow:inset 0 -2px 0 #54766A}
@media(max-width:760px){
 #app .class-workspace-head{padding:14px 16px 19px;border-radius:16px}
 #app .class-head-title{margin-top:14px;gap:12px}
 #app .class-monogram{width:46px;height:46px;border-radius:12px;font-size:22px}
 #app .class-head-title h1{font-size:25px}
 #app .class-section-nav{padding:10px 9px 0;border-radius:13px}
 #app .class-section-nav .suite-tabs button{padding:8px 11px;min-height:37px}
}
@media(prefers-reduced-motion:reduce){#app .class-section-content{animation:none}}



#app .gh{background:linear-gradient(112deg,#183F39 0%,#28574D 100%);color:#fff;border-radius:17px;padding:17px 23px 20px;margin:0 0 17px;box-shadow:none}
#app .gh>div{max-width:none}
#app .gh h1{font-size:clamp(24px,3vw,31px);letter-spacing:-.04em}
#app .gh button{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;border-radius:8px}

/* DOCENTIA · sistema visual unificado de trabajo */
#app{max-width:1540px;padding:0 clamp(12px,2.2vw,30px) 40px}
#app .docentia-global-nav{position:sticky;top:6px;z-index:100;margin:8px 0 24px;padding:10px 16px;border:1px solid var(--bd);border-radius:14px;background:var(--sf);box-shadow:0 3px 16px rgba(20,40,34,.055)}
#app .docentia-brand-mark{border-radius:9px;background:#173F3A;color:#F4F0E7}
#app .docentia-brand-name{letter-spacing:.07em}
#app .docentia-nav-links{justify-content:flex-start;gap:4px}
#app .docentia-global-nav button,#app .docentia-more summary{border-radius:8px;font-size:13px;color:var(--mu);padding:9px 13px}
#app .docentia-global-nav button.active,#app .docentia-more summary.active{background:#E7EFEB;color:#173F3A;box-shadow:inset 0 -2px #54766A}
#app .class-banner{background:linear-gradient(112deg,#183F39 0%,#28574D 100%);color:#fff;border-radius:17px;padding:17px 23px 20px;margin-bottom:17px;position:relative;overflow:hidden}
#app .class-banner:after{content:"";position:absolute;width:260px;height:260px;border:1px solid rgba(255,255,255,.09);border-radius:50%;right:-75px;top:-160px;box-shadow:0 0 0 34px rgba(255,255,255,.025),0 0 0 70px rgba(255,255,255,.02);pointer-events:none}
#app .class-banner-meta{display:flex;align-items:center;justify-content:space-between;position:relative;z-index:1}
#app .class-banner-meta>span{font-size:9px;letter-spacing:.18em;color:#D8B978;font-weight:800}
#app .class-back{border:1px solid rgba(255,255,255,.25)!important;background:rgba(255,255,255,.08)!important;color:#fff!important;border-radius:8px!important;padding:6px 11px!important;min-height:32px!important;font-size:12px!important}
#app .class-banner-main{display:flex;align-items:center;gap:14px;margin-top:17px;position:relative;z-index:1}
#app .class-avatar{width:49px;height:49px;border-radius:13px;background:#D8B978;color:#173F3A;display:grid;place-items:center;font-size:23px;font-weight:850}
#app .class-banner h1{font-size:clamp(24px,3vw,31px);letter-spacing:-.04em;margin:0}
#app .class-banner p{font-size:12px;color:#d9e5df;margin:4px 0 0}
#app .class-workspace{display:grid;grid-template-columns:208px minmax(0,1fr);gap:20px;align-items:start}
#app .class-rail{position:sticky;top:86px;background:var(--sf);border:1px solid var(--bd);border-radius:13px;padding:13px 10px;box-shadow:0 2px 10px rgba(20,40,34,.025)}
#app .class-rail-title{font-size:9px;letter-spacing:.15em;font-weight:850;color:var(--mu);padding:3px 9px 10px}
#app .class-rail .suite-tabs{display:flex;flex-direction:column;gap:3px;padding:0;margin:0;border:0}
#app .class-rail .suite-tabs button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;width:100%;border:0;border-radius:8px;background:transparent;padding:9px 10px;min-height:0;color:var(--tx)}
#app .class-rail .suite-tabs button strong{font-size:13px;font-weight:750}
#app .class-rail .suite-tabs button small{font-size:10px;color:var(--mu);font-weight:450}
#app .class-rail .suite-tabs button:hover{background:var(--sf2)}
#app .class-rail .suite-tabs button.active{background:#E8F0EC;box-shadow:inset 3px 0 #315D50}
#app .class-rail .suite-tabs button.active strong{color:#173F3A}
#app .class-content{min-width:0;animation:docentiaIn .18s ease-out}
@keyframes docentiaIn{from{opacity:.7;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
#app .gh{border-radius:12px;margin:0 0 16px;padding:14px 18px}
#app .gh>div{max-width:none}
#app .gh h1{font-size:26px}
#app .gh button{border-radius:8px}
#app .class-content .suite-toolbar{margin:2px 0 16px}
#app .suite-panel,#app .card,#app .wrap,#app .gc{border-radius:12px;box-shadow:none}
#app .suite-panel{padding:18px}
#app .suite-title{font-size:24px;letter-spacing:-.035em}
#app .suite-sub{line-height:1.55}
#app .class-content input,#app .class-content select,#app .class-content textarea{border-radius:8px}
#app .program-intro{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:21px 23px;background:#F0F4F1;border:1px solid #DDE7E0;border-radius:14px;margin-bottom:17px}
#app .program-kicker{display:block;color:#56766A;font-size:9px;letter-spacing:.15em;font-weight:850}
#app .program-intro h2{font-size:clamp(20px,2.4vw,27px);letter-spacing:-.04em;margin:7px 0 5px;color:#1B3932}
#app .program-intro p{font-size:13px;color:#62716B;margin:0;max-width:650px}
#app .program-count{display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;width:74px;height:74px;border-radius:50%;background:#fff;border:1px solid #D9E3DD;color:#315D50}
#app .program-count strong{font-size:25px;line-height:1}
#app .program-count span{font-size:10px;margin-top:4px}
#app .program-context,#app .program-create-sa{background:var(--sf);border:1px solid var(--bd);border-radius:13px;padding:18px;margin-bottom:17px}
#app .program-section-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:13px}
#app .program-section-heading h3{font-size:19px;letter-spacing:-.025em;margin:4px 0}
#app .program-section-heading p{font-size:12px;color:var(--mu);margin:3px 0}
#app .program-source{font-size:11px;font-weight:750;color:#315D50;background:#EAF1ED;padding:7px 10px;border-radius:7px}
#app .program-source-note,#app .program-form-note{font-size:11px;color:var(--mu);line-height:1.55;margin:11px 0 0}
#app .program-source-note a{color:#315D50;font-weight:700}
#app .program-situations{margin-top:22px}
#app .program-create-sa{background:var(--sf2);border-style:dashed}
#app .program-create-sa h4{font-size:14px;margin:0 0 8px}
#app .program-sa-list{display:grid;gap:13px}
#app .program-sa{background:var(--sf);border:1px solid var(--bd);border-radius:13px;padding:17px}
#app .program-sa-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
#app .program-sa-top h3{font-size:19px;margin:4px 0 0;letter-spacing:-.025em}
#app .program-status{font-size:10px;color:#315D50;background:#EAF1ED;padding:6px 9px;border-radius:6px;white-space:nowrap}
#app .program-sa-description{font-size:12px;color:var(--mu);margin:10px 0}
#app .program-sa-facts{display:flex;flex-wrap:wrap;gap:7px 16px;font-size:10px;color:var(--mu);padding:9px 0;border-top:1px solid var(--bd);border-bottom:1px solid var(--bd)}
#app .program-product{background:var(--sf2);padding:10px 12px;border-radius:8px;margin-top:10px}
#app .program-product small{font-size:9px;color:var(--mu);letter-spacing:.1em;font-weight:800}
#app .program-product div{font-size:12px;margin-top:3px}
#app .program-task-list{display:grid;gap:0;margin-top:8px}
#app .program-task{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--bd)}
#app .program-task-index{width:29px;height:29px;display:grid;place-items:center;border-radius:8px;background:var(--sf2);font-size:10px;font-weight:800;color:var(--mu)}
#app .program-task-title{font-size:13px;font-weight:750}
#app .program-task-meta{font-size:10px;color:var(--mu);margin-top:3px}
#app .program-task-main p{font-size:11px;color:var(--mu);margin:4px 0 0}
#app .program-remove,.program-sa-footer button{font-size:10px!important;color:var(--mu)!important;background:transparent!important;border:0!important;padding:6px!important}
#app .program-add-task{margin-top:11px;border:1px solid var(--bd);border-radius:9px;padding:10px 12px}
#app .program-add-task summary{font-size:12px;font-weight:750;color:#315D50;cursor:pointer}
#app .program-task-form{padding-top:10px}
#app .program-sa-footer{display:flex;justify-content:flex-end;margin-top:8px}
#app .program-empty,#app .program-empty-state{font-size:12px;color:var(--mu);padding:16px;text-align:center;background:var(--sf2);border-radius:9px}
#app .program-empty-state strong{font-size:14px;color:var(--tx)}
#app .program-empty-state p{margin:5px auto 0;max-width:480px}
@media(max-width:850px){#app .class-workspace{grid-template-columns:1fr;gap:13px}#app .class-rail{position:static;padding:10px 9px}#app .class-rail .suite-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}#app .class-rail .suite-tabs button{padding:8px 7px}#app .class-rail .suite-tabs button small{font-size:9px}}
@media(max-width:560px){#app{padding-left:10px;padding-right:10px}#app .class-banner{padding:14px 15px 17px;border-radius:13px}#app .class-banner-main{margin-top:13px}#app .class-avatar{width:42px;height:42px}#app .class-rail .suite-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}#app .program-intro{padding:16px}#app .program-count{width:58px;height:58px}#app .program-task{grid-template-columns:27px minmax(0,1fr);gap:8px}#app .program-remove{grid-column:2;justify-self:start}#app .program-sa{padding:13px}}
@media(prefers-reduced-motion:reduce){#app .class-content{animation:none}}

`;st.textContent += "\n/* Navegación y área de trabajo consistentes en TODAS las secciones de clase */\n#app .class-workspace{display:grid!important;grid-template-columns:208px minmax(0,1fr)!important;gap:20px!important;width:100%;max-width:none;align-items:start}\n#app .class-rail{width:100%;min-width:0;align-self:start}\n#app .class-content{display:block;width:100%;max-width:none;min-width:0;grid-column:2}\n#app .class-content>*{max-width:none}\n#app .class-content .suite-toolbar{width:100%;max-width:none}\n#app .class-content>.wrap,#app .class-content .wrap{width:100%;max-width:none;overflow-x:auto}\n#app .class-content>.suite-panel,#app .class-content>.card,#app .class-content>.kpis,#app .class-content>.suite-grid{width:100%;max-width:none}\n@media(max-width:850px){\n #app .class-workspace{grid-template-columns:minmax(0,1fr)!important;gap:13px!important}\n #app .class-content{grid-column:1}\n #app .class-rail{position:static;width:100%}\n}\n";
st.textContent += '\n#app .class-banner{background:linear-gradient(112deg,var(--group-color,#183F39) 0%,color-mix(in srgb,var(--group-color,#28574D) 72%,#ffffff) 100%)}\n#app .class-color-control{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:#fff;cursor:pointer}\n#app .class-color-control input{width:34px;height:30px;min-height:30px;padding:2px;border:1px solid rgba(255,255,255,.55);border-radius:7px;background:rgba(255,255,255,.12);cursor:pointer}\n';
st.textContent += "\n#app .docentia-event{border-left-width:5px!important;border:1px solid color-mix(in srgb,var(--event-color,#54766A) 28%,var(--bd));border-left:5px solid var(--event-color,#54766A)!important;box-shadow:0 2px 8px rgba(20,40,30,.05)}\n#app .docentia-group-card{background:color-mix(in srgb,var(--group-color,#397A70) 13%,var(--sf))!important;border:1px solid color-mix(in srgb,var(--group-color,#397A70) 32%,var(--bd))!important;border-top:4px solid var(--group-color,#397A70)!important;box-shadow:0 5px 16px color-mix(in srgb,var(--group-color,#397A70) 12%,transparent);padding:16px!important;transition:transform .16s ease,box-shadow .16s ease}\n#app .docentia-group-card:hover{box-shadow:0 8px 20px color-mix(in srgb,var(--group-color,#397A70) 20%,transparent)!important;transform:translateY(-2px)}\n#app .docentia-group-card b{color:var(--group-color,#397A70)!important;font-size:23px!important;margin-top:8px}\n#app .docentia-group-visual{height:42px;display:flex;align-items:end;gap:7px;margin-top:10px;padding:4px 0 0;border-bottom:1px solid color-mix(in srgb,var(--group-color,#397A70) 25%,transparent)}\n#app .docentia-group-visual span{flex:1;min-width:8px;max-width:28px;border-radius:5px 5px 0 0;background:var(--group-color,#397A70)}\n#app .docentia-group-foot{margin-top:6px!important;color:var(--mu)!important}\n#app .att-status-yes{color:#23734D;font-weight:750}#app .att-status-no{color:#A34436;font-weight:750}\n";
document.head.appendChild(st);
function field(label,id,value='',type='text',wide=false,placeholder=''){return '<div class="suite-field '+(wide?'wide':'')+'"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" value="'+safe(value)+'" placeholder="'+safe(placeholder)+'"></div>'}
function area(label,id,value='',wide=false,placeholder=''){return '<div class="suite-field '+(wide?'wide':'')+'"><label for="'+id+'">'+label+'</label><textarea id="'+id+'" placeholder="'+safe(placeholder)+'">'+safe(value)+'</textarea></div>'}
function select(label,id,opts,value){return '<div class="suite-field"><label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(o=>'<option value="'+o[0]+'" '+(String(o[0])===String(value)?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>'}
function btn(label,action,attrs='',primary=false){return '<button type="button" '+(primary?'class="p" ':'')+'data-suite-action="'+action+'" '+attrs+'>'+label+'</button>'}
const nav=[['res','Resumen'],['notas','Notas'],['programacion','Programación'],['rub','Rúbricas'],['asist','Asistencia'],['seguimiento','Seguimiento'],['plano','Plano'],['alumnos','Alumnado'],['diario','Diario'],['aj','Ajustes']];
function tabs(){const descriptions={res:'Vista general',notas:'Calificaciones',programacion:'Situaciones y tareas',rub:'Instrumentos',asist:'Registro diario',seguimiento:'Participación y comportamiento',plano:'Distribución del aula',alumnos:'Fichas y seguimiento',diario:'Sesiones y observaciones',aj:'Datos de la clase'};return '<nav class="suite-tabs" aria-label="Secciones de la clase">'+nav.map(t=>'<button type="button" data-suite-tab="'+t[0]+'" class="'+((view||S.tab)===t[0]?'active':'')+'"><strong>'+t[1]+'</strong><small>'+descriptions[t[0]]+'</small></button>').join('')+'</nav>'}
const globalItems=[['home','Inicio'],['classes','Clases'],['plan','Planner'],['examenes','Exámenes'],['horario','Horario']];
function globalNav(active){
 const moreActive=['recursos','informes','settings'].includes(active);
 return '<div class="docentia-global-nav" aria-label="Navegación principal"><div class="docentia-brand"><span class="docentia-brand-mark">D</span><span><span class="docentia-brand-name">DOCENTIA</span><span class="docentia-brand-sub" style="display:block">CUADERNO DIGITAL DOCENTE</span></span></div><div class="docentia-nav-links">'+globalItems.map(x=>'<button type="button" data-global-nav="'+x[0]+'" class="'+(active===x[0]?'active':'')+'">'+x[1]+'</button>').join('')+'<details class="docentia-more"><summary class="'+(moreActive?'active':'')+'">Más</summary><div class="docentia-more-menu"><button type="button" data-global-nav="recursos" class="'+(active==='recursos'?'active':'')+'">Recursos</button><button type="button" data-global-nav="informes" class="'+(active==='informes'?'active':'')+'">Informes</button><button type="button" data-global-nav="settings" class="'+(active==='settings'?'active':'')+'">Configuración</button></div></details></div><div class="docentia-utilities"><button class="header-account" data-account="open">Mi cuenta</button><button class="header-help" data-a="tutorial">Ayuda</button><button class="header-theme" data-a="theme" type="button" aria-label="Cambiar tema" title="Cambiar tema"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg></button></div></div>';
}
function globalTimetable(){
 const days=[['1','Lunes'],['2','Martes'],['3','Miércoles'],['4','Jueves'],['5','Viernes']];
 const kinds=[['clase','Clase'],['guardia','Guardia'],['tutoria','Tutoría'],['reunion','Reunión'],['recreo','Recreo'],['otra','Otra actividad']];
 const groups=[['','Sin grupo asociado'],...(S.groups||[]).map(g=>[g.id,g.name])];
 const legacy=(S.groups||[]).flatMap(g=>(g.timetable||[]).map(x=>({...x,kind:'clase',title:x.subject,groupId:g.id,groupName:g.name,legacy:true})));
 const events=[...legacy,...(S.scheduleItems||[])].sort((a,b)=>a.start.localeCompare(b.start));
 const dayCards=days.map(d=>'<section class="docentia-week-day"><h3>'+d[1]+'</h3>'+((events.filter(x=>String(x.day)===d[0]).map(x=>{const group=(S.groups||[]).find(g=>g.id===x.groupId),color=/^#[0-9a-fA-F]{6}$/.test(group?.color||'')?group.color:/^#[0-9a-fA-F]{6}$/.test(x.color||'')?x.color:'#54766A';return '<article class="docentia-event" data-kind="'+safe(x.kind||'clase')+'" style="--event-color:'+color+';border-left-color:'+color+';background:color-mix(in srgb,'+color+' 15%,var(--sf))"><div class="docentia-event-time" style="color:'+color+'">'+safe(x.start)+' – '+safe(x.end)+'</div><div class="docentia-event-title">'+safe(x.title||x.subject||'Actividad')+'</div><div class="docentia-event-meta">'+safe((x.groupName||group?.name)||kinds.find(k=>k[0]===x.kind)?.[1]||'')+(x.room?' · '+safe(x.room):'')+'</div>'+(x.legacy?'':'<button class="docentia-event-delete" data-suite-action="delete-schedule" data-id="'+safe(x.id)+'">Eliminar</button>')+'</article>'}).join(''))||'<p class="suite-sub">Sin actividades</p>')+'</section>').join('');
 byId('app').innerHTML=globalNav('horario')+head('Mi horario','Tu semana completa: clases, guardias, tutorías, reuniones y otras actividades',btn('Imprimir horario','print-timetable'))+'<div class="docentia-timetable-layout"><section class="suite-panel"><h3>Añadir actividad</h3><div class="suite-form">'+select('Tipo de actividad','s-kind',kinds,'clase')+select('Grupo o clase','s-group',groups,'')+field('Nombre / asignatura','s-title','','text',true,'Ej. Matemáticas o Guardia de recreo')+select('Día','s-day',days,'1')+field('Hora de inicio','s-start','08:00','time')+field('Hora de fin','s-end','09:00','time')+field('Aula o ubicación','s-room','','text',true,'Ej. Aula 12, biblioteca…')+field('Color de la actividad','s-color','#22A06B','color')+'</div>'+btn('Añadir al horario','add-schedule','',true)+'<p class="suite-note">Las actividades se repiten semanalmente. Las clases antiguas de cada grupo también aparecen aquí, sin modificar sus datos.</p></section><section class="suite-panel"><h3>Semana lectiva completa</h3><div class="docentia-week">'+dayCards+'</div></section></div>';
}
function globalExams(){
 const groups=S.groups||[],groupOptions=[['','Selecciona una clase'],...groups.map(g=>[g.id,g.name])];
 const all=groups.flatMap(g=>(g.exams||[]).map(x=>({...x,groupId:g.id,groupName:g.name,color:g.color||'#54766A'}))).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const rows=all.map(x=>'<article class="suite-item" style="border-left:4px solid '+safe(x.color)+'"><div class="suite-item-main"><b>'+safe(x.title)+'</b><div class="suite-item-meta">'+safe(x.groupName)+' · '+(x.date?new Date(x.date+'T12:00:00').toLocaleDateString('es-ES'):'Sin fecha')+(x.time?' · '+safe(x.time):'')+(x.duration?' · '+x.duration+' min':'')+' · '+x.evaluation+'ª evaluación · '+x.weight+'% · '+safe(x.status||'Programado')+'</div>'+(x.contents?'<p class="suite-sub">'+safe(x.contents)+'</p>':'')+'</div><div class="suite-actions">'+(x.status==='Programado'?'<button type="button" data-suite-action="exam-status" data-group-id="'+safe(x.groupId)+'" data-id="'+safe(x.id)+'" data-status="Realizado">Marcar realizado</button>':x.status==='Realizado'?'<button type="button" data-suite-action="exam-status" data-group-id="'+safe(x.groupId)+'" data-id="'+safe(x.id)+'" data-status="Corregido">Marcar corregido</button>':'<span class="suite-sub">Corregido</span>')+'<button type="button" data-suite-action="delete-exam" data-group-id="'+safe(x.groupId)+'" data-id="'+safe(x.id)+'">Eliminar</button></div></article>').join('');
 const today=new Date().toISOString().slice(0,10),upcoming=all.filter(x=>x.date>=today&&x.status==='Programado').length;
 const rubricOptions=[['','Sin rúbrica'],...groups.flatMap(g=>(g.rub||[]).map(r=>[g.id+'::'+r.id,g.name+' · '+r.name]))];
 byId('app').innerHTML=globalNav('examenes')+head('Exámenes','Organiza las pruebas de todas tus clases y vincúlalas automáticamente con Notas')+'<div class="docentia-dashboard-kpis"><div class="docentia-dash-kpi"><span>Exámenes registrados</span><strong>'+all.length+'</strong></div><div class="docentia-dash-kpi"><span>Próximos</span><strong>'+upcoming+'</strong></div><div class="docentia-dash-kpi"><span>Realizados</span><strong>'+all.filter(x=>x.status==='Realizado').length+'</strong></div><div class="docentia-dash-kpi"><span>Corregidos</span><strong>'+all.filter(x=>x.status==='Corregido').length+'</strong></div></div><div class="suite-grid"><section class="suite-panel"><h3>Programar un examen</h3><div class="suite-form">'+select('Clase','ex-group',groupOptions,'')+field('Nombre del examen','ex-title','','text',true,'Ej. Examen del tema 4')+field('Fecha','ex-date',today,'date')+field('Hora','ex-time','09:00','time')+field('Duración (minutos)','ex-duration','60','number')+select('Evaluación','ex-evaluation',[['1','1.ª evaluación'],['2','2.ª evaluación'],['3','3.ª evaluación']],String(curEv()))+field('Peso en la nota (%)','ex-weight','20','number')+field('Nota máxima','ex-max','10','number')+select('Rúbrica (opcional)','ex-rubric',rubricOptions,'')+area('Contenidos / observaciones','ex-contents','',true)+'</div><p class="suite-note">Al guardar, DOCENTIA creará una columna en Notas con el nombre y el peso del examen. Si eliges una rúbrica, también quedará vinculada. El examen aparecerá además en el Planner.</p>'+btn('Guardar examen','add-exam','',true)+'</section><section class="suite-panel"><h3>Todos los exámenes · '+all.length+'</h3><div class="suite-list">'+(rows||'<div class="suite-empty">Todavía no has programado ningún examen.</div>')+'</div></section></div>';
}
function globalSettings(){
 S.preferences=S.preferences||{};const p=S.preferences,section=p.settingsSection||'general';
 const sections=[['general','General'],['academic','Curso académico'],['data','Datos y copias'],['account','Cuenta']];
 let body='';
 if(section==='general')body='<section class="suite-panel"><h3>Preferencias generales</h3><div class="suite-form">'+field('Nombre del docente','pref-teacher',p.teacherName||'')+field('Centro educativo','pref-school',p.schoolName||'')+'</div><p class="suite-sub">Estos datos podrán utilizarse en los informes y documentos del docente.</p><div class="suite-actions">'+btn('Guardar configuración','save-preferences','',true)+'</div></section><section class="suite-panel"><h3>Apariencia</h3><p class="suite-sub">DOCENTIA mantiene su identidad visual verde bosque y salvia. Puedes alternar el tema desde la cabecera.</p>'+btn('Cambiar tema','toggle-theme')+'</section>';
 if(section==='academic')body='<section class="suite-panel"><h3>Curso académico activo</h3><div class="suite-form">'+field('Nombre del curso','pref-year',p.academicYear||'2026/2027')+field('Fecha de inicio','pref-start',p.startDate||'2026-09-01','date')+field('Fecha de finalización','pref-end',p.endDate||'2027-08-31','date')+'</div><p class="suite-note">Esta primera configuración establece el curso activo. La gestión de varios cursos y el archivo de clases se desarrollarán en la siguiente fase.</p><div class="suite-actions">'+btn('Guardar configuración','save-preferences','',true)+'</div></section>';
 if(section==='data')body='<section class="suite-panel"><h3>Copias de seguridad</h3><p class="suite-sub">Prepara una copia completa de tus datos antes de realizar cambios importantes.</p>'+btn('Preparar copia de seguridad','backup-all','',true)+'<textarea id="global-backup" placeholder="La copia JSON aparecerá aquí." style="margin-top:12px"></textarea>'+btn('Seleccionar copia','select-backup')+'</section><section class="suite-panel"><h3>Restaurar una copia</h3><p class="suite-note">La restauración reemplaza los datos actuales. Se solicitará confirmación y se conservará una copia previa en este dispositivo.</p><input type="file" id="global-restore" accept="application/json,.json">'+btn('Restaurar copia seleccionada','restore-backup')+'</section>';
 if(section==='account')body='<section class="suite-panel"><h3>Cuenta y sincronización</h3><p class="suite-sub">La cuenta es opcional. Puedes seguir utilizando DOCENTIA en este dispositivo sin iniciar sesión.</p><p>'+(CLOUD.user?'Sesión iniciada: '+safe(CLOUD.user.email):'Estás trabajando sin una cuenta iniciada.')+'</p>'+btn(CLOUD.user?'Gestionar cuenta':'Iniciar sesión','open-account')+'</section>';
 byId('app').innerHTML=globalNav('settings')+head('Configuración','Personaliza tu espacio de trabajo y administra tus datos')+'<div class="docentia-settings"><aside class="docentia-settings-menu">'+sections.map(x=>'<button type="button" data-settings-section="'+x[0]+'" class="'+(section===x[0]?'active':'')+'">'+x[1]+'</button>').join('')+'</aside><div class="docentia-settings-content">'+body+'</div></div>';
}
function globalPlanner(){
 const groups=S.groups||[],all=groups.flatMap(g=>(g.lessons||[]).map(l=>({...l,groupId:g.id,groupName:g.name}))).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const groupOptions=[['','Selecciona una clase'],...groups.map(g=>[g.id,g.name])];
 const today=new Date().toISOString().slice(0,10),upcoming=groups.flatMap(g=>(g.exams||[]).filter(x=>x.date&&x.date>=today&&x.status==='Programado').map(x=>({...x,groupName:g.name}))).sort((a,b)=>a.date.localeCompare(b.date));
 const rows=all.map(l=>'<div class="suite-item"><div class="suite-item-main"><b>'+safe(l.title)+'</b><div class="suite-item-meta">'+safe(l.date)+' · '+safe(l.groupName)+' · '+safe(l.status||'Planificada')+'</div><p class="suite-sub">'+safe(l.objective||'')+'</p></div><div class="suite-actions"><button type="button" data-suite-action="open-global-lesson" data-group-id="'+safe(l.groupId)+'" data-id="'+safe(l.id)+'">Abrir clase</button><button type="button" data-suite-action="delete-global-lesson" data-group-id="'+safe(l.groupId)+'" data-id="'+safe(l.id)+'">Eliminar</button></div></div>').join('');
 byId('app').innerHTML=globalNav('plan')+head('Planner','Planifica y consulta las sesiones y fechas importantes de todas tus clases')+'<section class="suite-panel" style="margin-bottom:14px"><div class="docentia-dash-panel-head"><h3>Próximos exámenes</h3><button type="button" data-global-nav="examenes">Gestionar exámenes</button></div><div class="suite-list">'+(upcoming.map(x=>'<div class="suite-item"><div class="suite-item-main"><b>'+safe(x.title)+'</b><div class="suite-item-meta">'+safe(new Date(x.date+'T12:00:00').toLocaleDateString('es-ES'))+(x.time?' · '+safe(x.time):'')+' · '+safe(x.groupName)+' · '+safe(x.status||'Programado')+'</div></div></div>').join('')||'<div class="suite-empty">No hay exámenes programados.</div>')+'</div></section><div class="suite-grid"><section class="suite-panel"><h3>Nueva sesión</h3><div class="suite-form">'+select('Clase','gp-group',groupOptions,'')+field('Fecha','gp-date',new Date().toISOString().slice(0,10),'date')+field('Título','gp-title','','text',true,'Ej. Fracciones y decimales')+select('Estado','gp-status',[['Planificada','Planificada'],['Preparada','Preparada'],['Realizada','Realizada']],'Planificada')+field('Duración (minutos)','gp-duration','55','number')+area('Objetivo de aprendizaje','gp-objective','',true)+area('Actividades y secuencia','gp-activities','',true)+area('Materiales necesarios','gp-materials','',true)+'</div>'+btn('Guardar sesión','add-global-lesson','',true)+'</section><section class="suite-panel"><h3>Todas las sesiones · '+all.length+'</h3><div class="suite-list">'+(rows||'<div class="suite-empty">Todavía no hay sesiones planificadas en ninguna clase.</div>')+'</div></section></div>';
}
function globalResources(){
 const groups=S.groups||[],all=groups.flatMap(g=>(g.resources||[]).map(r=>({...r,groupId:g.id,groupName:g.name})));
 const groupOptions=[['','Selecciona una clase'],...groups.map(g=>[g.id,g.name])];
 const rows=all.map(r=>'<div class="suite-item"><div class="suite-item-main"><b>'+safe(r.title)+'</b><div class="suite-item-meta">'+safe(r.groupName)+' · '+safe(r.type||'Recurso')+'</div><p class="suite-sub">'+safe(r.notes||'')+'</p><a class="suite-link" href="'+safe(r.url)+'" target="_blank" rel="noopener noreferrer">'+safe(r.url)+'</a></div><button type="button" data-suite-action="delete-global-resource" data-group-id="'+safe(r.groupId)+'" data-id="'+safe(r.id)+'">Eliminar</button></div>').join('');
 byId('app').innerHTML=globalNav('recursos')+head('Recursos','Biblioteca compartida de materiales y enlaces de todas tus clases')+'<div class="suite-grid"><section class="suite-panel"><h3>Añadir recurso a una clase</h3><div class="suite-form">'+select('Clase','gr-group',groupOptions,'')+field('Nombre','gr-title','','text',true,'Presentación del tema 3')+field('Enlace','gr-url','','url',true,'https://…')+select('Tipo','gr-type',[['Enlace','Enlace'],['Vídeo','Vídeo'],['Documento','Documento'],['Actividad','Actividad'],['Otro','Otro']],'Enlace')+area('Descripción','gr-notes','',true)+'</div>'+btn('Guardar recurso','add-global-resource','',true)+'</section><section class="suite-panel"><h3>Biblioteca completa · '+all.length+'</h3><div class="suite-list">'+(rows||'<div class="suite-empty">Todavía no hay recursos guardados.</div>')+'</div></section></div>';
}
function globalReports(){
 const groups=S.groups||[],students=groups.flatMap(g=>(g.students||[]).map(st=>({student:st,group:g,mark:avg(g,st,'all')}))),graded=students.filter(x=>x.mark!=null),marks=graded.map(x=>x.mark),overall=mean(marks),passed=graded.length?graded.filter(x=>x.mark>=5).length/graded.length*100:null;
 const absent=groups.reduce((n,g)=>n+Object.values(g.att||{}).reduce((a,d)=>a+Object.values(d||{}).filter(v=>v==='F').length,0),0);
 const rows=groups.map(g=>'<tr><td>'+safe(g.name)+'</td><td>'+g.students.length+'</td><td>'+fmt(gp(g,'all'))+'</td><td>'+g.cols.length+'</td><td>'+g.lessons.length+'</td></tr>').join('');
 const low=graded.filter(x=>x.mark<5).sort((a,b)=>a.mark-b.mark);
 byId('app').innerHTML=globalNav('informes')+head('Informes','Visión conjunta del progreso académico de todas tus clases',btn('Exportar CSV','export-global-report','',true))+'<div class="docentia-dashboard-kpis"><div class="docentia-dash-kpi"><span>Clases</span><strong>'+groups.length+'</strong></div><div class="docentia-dash-kpi"><span>Alumnado</span><strong>'+students.length+'</strong></div><div class="docentia-dash-kpi"><span>Media general</span><strong>'+(overall==null?'—':fmt(overall))+'</strong></div><div class="docentia-dash-kpi"><span>Aprobados</span><strong>'+(passed==null?'—':Math.round(passed)+'%')+'</strong></div></div><section class="suite-panel" style="margin-top:14px"><h3>Resumen por clase</h3><div class="wrap"><table class="suite-table"><thead><tr><th>Clase</th><th>Alumnado</th><th>Media</th><th>Columnas</th><th>Sesiones</th></tr></thead><tbody>'+(rows||'<tr><td colspan="5">Aún no hay clases.</td></tr>')+'</tbody></table></div></section><section class="suite-panel" style="margin-top:14px"><h3>Seguimiento del alumnado · '+low.length+'</h3><div class="wrap"><table class="suite-table"><thead><tr><th>Alumno/a</th><th>Clase</th><th>Media</th><th>Seguimiento</th></tr></thead><tbody>'+(low.map(x=>'<tr><td>'+safe(x.student.name)+'</td><td>'+safe(x.group.name)+'</td><td>'+fmt(x.mark)+'</td><td>'+safe(((x.group.profiles||{})[x.student.id]||{}).support?'Anotado':'Sin anotaciones')+'</td></tr>').join('')||'<tr><td colspan="4">No hay alumnado con media inferior a 5.</td></tr>')+'</tbody></table></div></section>';
}
function navigateGlobal(key){
 if(key==='examenes'){view='global-exams';globalExams();return}
 if(key==='settings'){view='settings';globalSettings();return}
 if(key==='horario'){view='horario-global';globalTimetable();return}
 if(key==='plan'){view='global-planner';globalPlanner();return}
 if(key==='recursos'){view='global-resources';globalResources();return}
 if(key==='informes'){view='global-reports';globalReports();return}
 if(key==='home'){view=null;S.v=null;renderApp();return}
 if(key==='classes'){view='classes';S.v=null;renderApp();return}
}
function head(title,sub,extra=''){return '<div class="suite-toolbar"><div><h2 class="suite-title">'+title+'</h2><p class="suite-sub">'+sub+'</p></div>'+extra+'</div>'}
function shell(g,body){const active=({plan:'plan',horario:'horario',recursos:'recursos',informes:'informes'})[view]||'classes';const groupColor=/^#[0-9a-fA-F]{6}$/.test(g.color||'')?g.color:'#183F39';return globalNav(active)+'<section class="class-banner" style="--group-color:'+groupColor+'"><div class="class-banner-meta"><button class="class-back" data-a="home">Mis clases</button><label class="class-color-control">Color del grupo <input id="class-color" type="color" value="'+groupColor+'" aria-label="Personalizar color del grupo"></label></div><div class="class-banner-main"><div class="class-avatar">'+safe((g.name||'C').trim().slice(0,1).toUpperCase())+'</div><div><h1>'+safe(g.name)+'</h1><p>'+g.students.length+' alumnos · '+g.cols.length+' actividades evaluables</p></div></div></section><div class="class-workspace"><aside class="class-rail"><div class="class-rail-title">ESPACIO DE CLASE</div>'+tabs()+'</aside><main class="class-content">'+body+'</main></div>'}
function profile(g,s){
 const p=g.profiles[s.id]||{},m=avg(g,s,'all');
 const dates=Object.keys(g.att||{}).filter(date=>{const code=(g.att[date]||{})[s.id];return code==='F'||code==='J'||code==='R'}).sort().reverse();
 const abs=dates.filter(date=>['F','J'].includes((g.att[date]||{})[s.id])).length,unjustified=dates.filter(date=>{const code=(g.att[date]||{})[s.id],info=(((g.attInfo||{})[date]||{})[s.id]||{});return (code==='F'||code==='J')&&!info.justified&&code!=='J'}).length,late=dates.filter(date=>(g.att[date]||{})[s.id]==='R').length;
 const attendanceRows=dates.map(date=>{const code=(g.att[date]||{})[s.id],info=(((g.attInfo||{})[date]||{})[s.id]||{}),justified=!!info.justified||code==='J';return '<tr><td>'+safe(new Date(date+'T12:00:00').toLocaleDateString('es-ES'))+'</td><td>'+(code==='R'?'Retraso':'Falta')+'</td><td>'+(justified?'<span class="att-status-yes">Justificada</span>':'<span class="att-status-no">No justificada</span>')+'</td><td>'+safe(info.note||'—')+'</td></tr>'}).join('');
 const rows=g.cols.map(c=>'<tr><td>'+safe(c.name)+'</td><td>'+c.ev+'ª</td><td>'+safe(fmt(val(g,s,c)))+'</td><td>'+c.w+'%</td></tr>').join('');
 const behaviorEntries=(g.behaviorLog||[]).filter(x=>x.studentId===s.id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
 const behaviorPositive=behaviorEntries.filter(x=>x.type==='positive').length,behaviorNegative=behaviorEntries.filter(x=>x.type==='negative').length;
 const behaviorRows=behaviorEntries.map(x=>'<tr><td>'+safe(new Date((x.date||'')+'T12:00:00').toLocaleDateString('es-ES'))+'</td><td><span class="'+(x.type==='positive'?'behavior-positive-text':'behavior-negative-text')+'">'+(x.type==='positive'?'Positivo':'Negativo')+'</span></td><td>'+safe(x.reason||'Motivo')+'</td><td>'+safe(x.note||'—')+'</td></tr>').join('');
 return head(safe(s.name),'Ficha individual · seguimiento académico',btn('← Volver al alumnado','back-students'))+
 '<div class="suite-grid"><section class="suite-panel"><h3>Situación académica</h3><div style="font-size:32px;font-weight:800">'+fmt(m)+'</div><p class="suite-sub">Media ponderada del curso</p><div class="suite-day"><span>Faltas totales</span><b>'+abs+'</b></div><div class="suite-day"><span>No justificadas</span><b>'+unjustified+'</b></div><div class="suite-day"><span>Retrasos</span><b>'+late+'</b></div></section><section class="suite-panel"><h3>Seguimiento personal</h3>'+area('Fortalezas y avances','p-strengths',p.strengths)+area('Aspectos a reforzar','p-support',p.support)+area('Observaciones del docente','p-notes',p.notes,true)+btn('Guardar ficha','save-profile','data-id="'+s.id+'"',true)+'</section></div><section class="suite-panel" style="margin-top:14px"><div class="behavior-section-heading"><div><h3>Seguimiento del aula</h3><p class="suite-sub">'+behaviorPositive+' positivos · '+behaviorNegative+' negativos</p></div><div class="suite-actions">'+btn('Registrar positivo','quick-behavior','data-id="'+s.id+'" data-type="positive"')+btn('Registrar negativo','quick-behavior','data-id="'+s.id+'" data-type="negative"')+'</div></div><div class="wrap"><table class="suite-table"><thead><tr><th>Fecha</th><th>Tipo</th><th>Motivo</th><th>Observación</th></tr></thead><tbody>'+(behaviorRows||'<tr><td colspan="4">Todavía no hay valoraciones registradas.</td></tr>')+'</tbody></table></div></section><section class="suite-panel" style="margin-top:14px"><h3>Historial de asistencia · '+dates.length+' registros</h3><div class="wrap"><table class="suite-table"><thead><tr><th>Fecha</th><th>Registro</th><th>Justificación</th><th>Observación</th></tr></thead><tbody>'+(attendanceRows||'<tr><td colspan="4">No hay faltas ni retrasos registrados.</td></tr>')+'</tbody></table></div></section><section class="suite-panel" style="margin-top:14px"><h3>Historial de calificaciones</h3><div class="wrap"><table class="suite-table"><thead><tr><th>Actividad</th><th>Evaluación</th><th>Nota</th><th>Peso</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>';
}
function programming(g){
 g.programming=g.programming||{context:{region:'Andalucía',stage:'ESO',course:'2',subject:'Matemáticas',year:(S.preferences||{}).academicYear||'2026/2027'},situations:[]};
 const p=g.programming;p.context=p.context||{};p.situations=p.situations||[];const c=p.context;
 const stages=[['Primaria','Educación Primaria'],['ESO','Educación Secundaria Obligatoria'],['Bachillerato','Bachillerato']];
 const courses=c.stage==='Primaria'?['1','2','3','4','5','6'].map(x=>[x,x+'º']):[['1','1.º'],['2','2.º'],['3','3.º'],['4','4.º']];
 const subjects=c.stage==='ESO'?['Matemáticas','Lengua Castellana y Literatura','Geografía e Historia','Biología y Geología','Física y Química','Inglés','Educación Física','Tecnología y Digitalización','Música','Educación Plástica, Visual y Audiovisual']:c.stage==='Primaria'?['Conocimiento del Medio Natural, Social y Cultural','Lengua Castellana y Literatura','Matemáticas','Lengua Extranjera','Educación Física','Educación Artística']:['Matemáticas','Lengua Castellana y Literatura','Inglés','Historia de España','Física','Química','Biología'];
 const rubrics=g.rub||[];
 const situations=p.situations.map((x,i)=>{x.activities=x.activities||[];const tasks=x.activities.map((a,j)=>{const col=(g.cols||[]).find(z=>z.id===a.columnId);const rub=rubrics.find(z=>z.id===a.rubricId);return '<article class="program-task"><div class="program-task-index">'+String(j+1).padStart(2,'0')+'</div><div class="program-task-main"><div class="program-task-title">'+safe(a.title)+'</div><div class="program-task-meta">'+safe(a.date||'Sin fecha')+' · '+(a.evaluable?'Evaluable':'Formativa')+(rub?' · Rúbrica: '+safe(rub.name):'')+(col?' · Columna vinculada':'')+'</div>'+(a.description?'<p>'+safe(a.description)+'</p>':'')+'</div><button class="program-remove" data-suite-action="delete-program-activity" data-id="'+safe(a.id)+'" data-situation-id="'+safe(x.id)+'">Eliminar</button></article>'}).join('');
 return '<article class="program-sa"><div class="program-sa-top"><div><span class="program-kicker">SITUACIÓN '+String(i+1).padStart(2,'0')+'</span><h3>'+safe(x.title)+'</h3></div><span class="program-status">'+safe(x.status||'En preparación')+'</span></div><p class="program-sa-description">'+safe(x.description||'Sin descripción todavía')+'</p><div class="program-sa-facts"><span>'+safe(x.start||'Sin fecha')+' — '+safe(x.end||'Sin fecha')+'</span><span>'+x.activities.length+' tareas</span><span>'+x.activities.filter(a=>a.evaluable).length+' evaluables</span></div>'+(x.product?'<div class="program-product"><small>PRODUCTO FINAL</small><div>'+safe(x.product)+'</div></div>':'')+'<div class="program-task-list">'+(tasks||'<p class="program-empty">Todavía no hay tareas. Añade la primera para empezar a construir esta situación.</p>')+'</div><details class="program-add-task"><summary>Añadir tarea o actividad</summary><div class="program-task-form"><div class="suite-form">'+field('Nombre de la tarea','pt-title','','text',false,'Ej. Diana de evaluación CF')+field('Fecha','pt-date',new Date().toISOString().slice(0,10),'date')+select('Tipo','pt-kind',[['formativa','Actividad formativa'],['evaluable','Tarea evaluable']],'evaluable')+select('Rúbrica vinculada','pt-rubric',[...(rubrics.length?[]:[['','Primero crea una rúbrica']]),...rubrics.map(r=>[r.id,r.name])],rubrics[0]?.id||'')+area('Descripción','pt-description','',true,'Qué hará el alumnado y qué evidencia recogerás')+'</div><p class="program-form-note">Las tareas evaluables requieren una rúbrica. Al guardarlas, DOCENTIA crea automáticamente una columna en Notas vinculada a ese instrumento. Las actividades formativas no generan calificación.</p><button class="p" data-suite-action="add-program-task" data-id="'+safe(x.id)+'">Guardar tarea</button></div></details><div class="program-sa-footer"><button data-suite-action="delete-program-situation" data-id="'+safe(x.id)+'">Eliminar situación</button></div></article>'}).join('');
 return '<section class="program-intro"><div><span class="program-kicker">PROGRAMACIÓN DIDÁCTICA</span><h2>De la situación de aprendizaje a la evaluación</h2><p>Organiza el curso en situaciones, diseña tareas y conecta las evaluables con tu cuaderno y tus rúbricas.</p></div><div class="program-count"><strong>'+p.situations.length+'</strong><span>situaciones</span></div></section>'+
 '<section class="program-context"><div class="program-section-heading"><div><span class="program-kicker">01 · CONTEXTO</span><h3>Tu currículo</h3></div><span class="program-source">Andalucía · LOMLOE</span></div><div class="suite-form">'+select('Comunidad autónoma','pr-region',[['Andalucía','Andalucía']],'Andalucía')+select('Etapa','pr-stage',stages,c.stage||'ESO')+select('Curso','pr-course',courses,c.course||'2')+select('Materia','pr-subject',subjects.map(x=>[x,x]),c.subject||'Matemáticas')+field('Curso académico','pr-year',c.year||'2026/2027')+'</div><button class="p" data-suite-action="save-program-context">Guardar contexto</button><p class="program-source-note">La Orden andaluza de 30 de mayo de 2023 establece en sus anexos los elementos curriculares por materia. La importación del catálogo oficial de criterios y saberes se incorporará tras validar cada paquete; no se mostrarán criterios inventados. <a href="https://www.juntadeandalucia.es/boja/2023/104/36" target="_blank" rel="noopener">Consultar BOJA</a></p></section>'+
 '<section class="program-situations"><div class="program-section-heading"><div><span class="program-kicker">02 · SECUENCIACIÓN</span><h3>Situaciones de aprendizaje</h3><p>El curso se construye aquí, una situación cada vez.</p></div></div><div class="program-create-sa"><h4>Nueva situación</h4><div class="suite-form">'+field('Título','pr-situation-title','','text',false,'Ej. SA1 · Arrancando motores')+field('Fecha de inicio','pr-situation-start',new Date().toISOString().slice(0,10),'date')+field('Fecha de fin','pr-situation-end','','date')+select('Estado','pr-situation-status',[['En preparación','En preparación'],['En curso','En curso'],['Finalizada','Finalizada']],'En preparación')+area('Reto o descripción','pr-situation-description','',true,'Qué reto resolverá el alumnado')+area('Producto final','pr-situation-product','',true,'Qué elaborará o presentará')+'</div><button class="p" data-suite-action="add-program-situation">Crear situación</button></div>'+(situations?'<div class="program-sa-list">'+situations+'</div>':'<div class="program-empty-state"><strong>Tu programación empieza aquí</strong><p>Crea una situación de aprendizaje y añade las tareas que la componen. Podrás decidir cuáles se califican y cuáles son actividades de práctica.</p></div>')+'</section>';
}

function students(g){
 if(studentId){const s=g.students.find(x=>x.id===studentId);if(s)return profile(g,s);studentId=null}
 const rows=g.students.map(s=>{const m=avg(g,s,'all'),p=g.profiles[s.id]||{};return '<div class="suite-student"><button data-suite-action="open-student" data-id="'+s.id+'">'+safe(s.name)+'<small>'+(p.support?'Seguimiento registrado':p.notes?'Con observaciones':'Sin observaciones')+'</small></button><div style="text-align:right"><b>'+fmt(m)+'</b><small>'+(m==null?'Sin notas':m<5?'Revisar progreso':'Media actual')+'</small></div></div>'}).join('');
 return head('Alumnado','Fichas individuales y seguimiento de cada estudiante')+'<section class="suite-panel"><h3>Lista de clase · '+g.students.length+' estudiantes</h3>'+(rows||'<div class="suite-empty">Añade alumnado desde Ajustes para crear sus fichas.</div>')+'</section>';
}

const DEFAULT_BEHAVIOR_REASONS=[
 {id:'positive-participation',type:'positive',label:'Participa en clase'},
 {id:'positive-effort',type:'positive',label:'Se esfuerza y mejora'},
 {id:'positive-exercises',type:'positive',label:'Resuelve ejercicios'},
 {id:'positive-help',type:'positive',label:'Ayuda a sus compañeros'},
 {id:'positive-homework',type:'positive',label:'Trae las tareas realizadas'},
 {id:'negative-interrupts',type:'negative',label:'Interrumpe la clase'},
 {id:'negative-notworking',type:'negative',label:'No trabaja en clase'},
 {id:'negative-material',type:'negative',label:'No trae el material'},
 {id:'negative-homework',type:'negative',label:'No realiza las tareas'},
 {id:'negative-disrespect',type:'negative',label:'Falta al respeto'}
];
let behaviorQuickStudent=null,behaviorQuickType='positive';
function behaviorReasons(){
 S.preferences=S.preferences||{};
 if(!Array.isArray(S.preferences.behaviorReasons))S.preferences.behaviorReasons=DEFAULT_BEHAVIOR_REASONS.map(x=>({...x}));
 return S.preferences.behaviorReasons;
}
function behavior(g){
 g.behaviorLog=g.behaviorLog||[];
 const reasons=behaviorReasons(),students=[...(g.students||[])].sort((a,b)=>a.name.localeCompare(b.name,'es'));
 const type=behaviorQuickType==='negative'?'negative':'positive';
 const selected=students.some(x=>x.id===behaviorQuickStudent)?behaviorQuickStudent:(students[0]?.id||'');
 const available=reasons.filter(x=>x.type===type);
 const positive=g.behaviorLog.filter(x=>x.type==='positive').length,negative=g.behaviorLog.filter(x=>x.type==='negative').length;
 const studentOptions=students.map(x=>'<option value="'+safe(x.id)+'" '+(x.id===selected?'selected':'')+'>'+safe(x.name)+'</option>').join('');
 const reasonOptions=available.map(x=>'<option value="'+safe(x.id)+'">'+safe(x.label)+'</option>').join('');
 const studentRows=students.map(st=>{
  const pos=g.behaviorLog.filter(x=>x.studentId===st.id&&x.type==='positive').length;
  const neg=g.behaviorLog.filter(x=>x.studentId===st.id&&x.type==='negative').length;
  return '<div class="behavior-student-row"><div class="behavior-student-name"><strong>'+safe(st.name)+'</strong><small>'+pos+' positivos · '+neg+' negativos</small></div><div class="behavior-student-actions"><button type="button" data-suite-action="quick-behavior" data-id="'+safe(st.id)+'" data-type="positive" class="behavior-positive-button">+ Positivo</button><button type="button" data-suite-action="quick-behavior" data-id="'+safe(st.id)+'" data-type="negative" class="behavior-negative-button">− Negativo</button></div></div>';
 }).join('');
 const history=[...g.behaviorLog].sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.createdAt||'').localeCompare(a.createdAt||'')).slice(0,60).map(entry=>{
  const st=students.find(x=>x.id===entry.studentId),label=entry.reason||reasons.find(x=>x.id===entry.reasonId)?.label||'Motivo eliminado';
  return '<article class="behavior-history-item"><div class="behavior-history-main"><strong>'+safe(st?.name||'Alumno eliminado')+'</strong><div class="behavior-history-meta"><span class="'+(entry.type==='positive'?'behavior-positive-text':'behavior-negative-text')+'">'+(entry.type==='positive'?'Positivo':'Negativo')+'</span> · '+safe(new Date((entry.date||'')+'T12:00:00').toLocaleDateString('es-ES'))+' · '+safe(label)+'</div>'+(entry.note?'<p>'+safe(entry.note)+'</p>':'')+'</div><button type="button" class="behavior-delete" data-suite-action="delete-behavior" data-id="'+safe(entry.id)+'" aria-label="Eliminar registro">Eliminar</button></article>';
 }).join('');
 const reasonRows=reasons.map(reason=>'<div class="behavior-reason-row"><span class="'+(reason.type==='positive'?'behavior-positive-text':'behavior-negative-text')+'">'+(reason.type==='positive'?'Positivo':'Negativo')+'</span><input id="bh-reason-'+safe(reason.id)+'" value="'+safe(reason.label)+'" aria-label="Nombre del motivo"><button type="button" data-suite-action="save-behavior-reason" data-id="'+safe(reason.id)+'">Guardar</button><button type="button" class="behavior-delete" data-suite-action="delete-behavior-reason" data-id="'+safe(reason.id)+'">Eliminar</button></div>').join('');
 return head('Seguimiento del aula','Registra la participación y el comportamiento sin mezclarlos con las calificaciones')+
 '<div class="behavior-summary"><div><strong>'+positive+'</strong><span>Positivos registrados</span></div><div><strong>'+negative+'</strong><span>Negativos registrados</span></div><div><strong>'+g.behaviorLog.length+'</strong><span>Registros en total</span></div></div>'+
 '<section class="suite-panel behavior-entry-panel"><h3>Nuevo registro</h3><p class="suite-sub">Anota una valoración en unos segundos. No modifica la nota académica.</p>'+
 '<div class="suite-form"><div class="suite-field"><label for="bh-student">Alumno/a</label><select id="bh-student">'+studentOptions+'</select></div>'+
 '<div class="suite-field"><label for="bh-type">Tipo de valoración</label><select id="bh-type"><option value="positive" '+(type==='positive'?'selected':'')+'>Positivo</option><option value="negative" '+(type==='negative'?'selected':'')+'>Negativo</option></select></div>'+
 '<div class="suite-field"><label for="bh-reason">Motivo</label><select id="bh-reason"><option value="">Selecciona un motivo</option>'+reasonOptions+'</select></div>'+
 '<div class="suite-field"><label for="bh-date">Fecha</label><input id="bh-date" type="date" value="'+new Date().toISOString().slice(0,10)+'"></div>'+
 '<div class="suite-field wide"><label for="bh-note">Observación (opcional)</label><textarea id="bh-note" placeholder="Añade un detalle si lo necesitas"></textarea></div></div>'+
 '<div class="suite-actions"><button type="button" class="p" data-suite-action="add-behavior" '+(!students.length?'disabled':'')+'>Guardar registro</button></div></section>'+
 '<section class="suite-panel" style="margin-top:14px"><div class="behavior-section-heading"><div><h3>Registro rápido por alumno</h3><p class="suite-sub">Selecciona positivo o negativo junto al nombre para preparar el registro.</p></div></div>'+
 (studentRows||'<div class="suite-empty">Añade alumnado desde Ajustes para empezar a registrar valoraciones.</div>')+'</section>'+
 '<section class="suite-panel" style="margin-top:14px"><h3>Motivos disponibles</h3><p class="suite-sub">Personaliza los motivos que aparecen al registrar una valoración. Los registros anteriores conservarán su descripción.</p>'+
 '<div class="behavior-reason-list">'+reasonRows+'</div><div class="behavior-add-reason"><div class="suite-field"><label for="bh-new-type">Tipo</label><select id="bh-new-type"><option value="positive">Positivo</option><option value="negative">Negativo</option></select></div><div class="suite-field"><label for="bh-new-label">Nuevo motivo</label><input id="bh-new-label" placeholder="Ej. Explica un procedimiento a la clase"></div><button type="button" class="p" data-suite-action="add-behavior-reason">Añadir motivo</button></div></section>'+
 '<section class="suite-panel" style="margin-top:14px"><h3>Historial reciente</h3><div class="behavior-history-list">'+(history||'<div class="suite-empty">Todavía no hay registros de seguimiento.</div>')+'</div></section>';
}

function planner(g){
 const rows=[...g.lessons].sort((a,b)=>a.date.localeCompare(b.date)).map(l=>'<div class="suite-item"><div class="suite-item-main"><b>'+safe(l.title)+'</b><div class="suite-item-meta">'+safe(l.date)+' · '+safe(l.status)+'</div><p class="suite-sub">'+safe(l.objective)+'</p></div><div class="suite-actions">'+btn('Editar','edit-lesson','data-id="'+l.id+'"')+btn('Eliminar','delete-lesson','data-id="'+l.id+'"')+'</div></div>').join('');
 return head('Planificador','Diseña sesiones y organiza el trabajo de clase')+'<div class="suite-grid"><section class="suite-panel"><h3>Nueva sesión</h3><div class="suite-form">'+field('Fecha','l-date',new Date().toISOString().slice(0,10),'date')+field('Título','l-title','','text',false,'Ej. Fracciones y decimales')+select('Estado','l-status',[['Planificada','Planificada'],['Preparada','Preparada'],['Realizada','Realizada']],'Planificada')+field('Duración (minutos)','l-duration','55','number')+area('Objetivo de aprendizaje','l-objective','',true)+area('Actividades y secuencia','l-activities','',true,'Inicio, desarrollo y cierre')+area('Materiales necesarios','l-materials','',true)+'</div>'+btn('Guardar sesión','add-lesson','',true)+'</section><section class="suite-panel"><h3>Sesiones del grupo</h3><div class="suite-list">'+(rows||'<div class="suite-empty">Todavía no hay sesiones planificadas.</div>')+'</div></section></div>';
}
function diary(g){
 const d=journalDate||new Date().toISOString().slice(0,10),e=g.journal[d]||{};
 return head('Diario de clase','Registra lo ocurrido en cada sesión, acuerdos e incidencias')+'<section class="suite-panel"><div class="suite-form">'+field('Fecha','j-date',d,'date')+field('Tema trabajado','j-topic',e.topic||'')+area('Desarrollo de la sesión','j-body',e.body||'',true)+area('Incidencias y observaciones','j-incidents',e.incidents||'',true)+area('Tareas para la próxima clase','j-homework',e.homework||'',true)+'</div>'+btn('Guardar entrada','save-journal','',true)+'</section><section class="suite-panel" style="margin-top:14px"><h3>Últimas entradas</h3><div class="suite-list">'+Object.keys(g.journal).sort().reverse().slice(0,8).map(date=>'<div class="suite-item"><div><b>'+date+'</b><div class="suite-item-meta">'+safe(g.journal[date].topic||'Sin título')+'</div></div>'+btn('Abrir','open-journal','data-date="'+date+'"')+'</div>').join('')+'</div></section>';
}
function timetable(g){
 const days=[['1','Lunes'],['2','Martes'],['3','Miércoles'],['4','Jueves'],['5','Viernes']],rows=[...g.timetable].sort((a,b)=>a.day-b.day||a.start.localeCompare(b.start));
 return head('Horario','Distribuye las sesiones semanales de este grupo')+'<div class="suite-grid"><section class="suite-panel"><h3>Añadir sesión</h3><div class="suite-form">'+select('Día','t-day',days,'1')+field('Inicio','t-start','09:00','time')+field('Fin','t-end','10:00','time')+field('Aula','t-room','','text',false,'Aula 12')+field('Materia / sesión','t-subject',g.name,'text',true)+'</div>'+btn('Añadir al horario','add-timetable','',true)+'</section><section class="suite-panel"><h3>Semana lectiva</h3>'+days.map(d=>'<div class="suite-day"><b>'+d[1]+'</b><div>'+(rows.filter(r=>String(r.day)===d[0]).map(r=>'<div class="suite-item"><div><b>'+safe(r.start)+'–'+safe(r.end)+'</b> · '+safe(r.subject)+'<div class="suite-item-meta">'+safe(r.room)+'</div></div>'+btn('×','delete-timetable','data-id="'+r.id+'"')+'</div>').join('')||'<span class="suite-sub">Sin sesiones</span>')+'</div></div>').join('')+'</section></div>';
}
function resources(g){
 const rows=g.resources.map(r=>'<div class="suite-item"><div class="suite-item-main"><b>'+safe(r.title)+'</b><div class="suite-item-meta">'+safe(r.type)+' · '+safe(r.notes)+'</div><a class="suite-link" href="'+safe(r.url)+'" target="_blank" rel="noopener noreferrer">'+safe(r.url)+'</a></div>'+btn('Eliminar','delete-resource','data-id="'+r.id+'"')+'</div>').join('');
 return head('Recursos','Centraliza enlaces, materiales y referencias del grupo')+'<div class="suite-grid"><section class="suite-panel"><h3>Añadir recurso</h3><div class="suite-form">'+field('Nombre','r-title','','text',true,'Presentación del tema 3')+field('Enlace','r-url','','url',true,'https://…')+select('Tipo','r-type',[['Enlace','Enlace'],['Vídeo','Vídeo'],['Documento','Documento'],['Actividad','Actividad'],['Otro','Otro']],'Enlace')+area('Descripción','r-notes','',true)+'</div>'+btn('Guardar recurso','add-resource','',true)+'</section><section class="suite-panel"><h3>Biblioteca · '+g.resources.length+'</h3><div class="suite-list">'+(rows||'<div class="suite-empty">Todavía no hay recursos guardados.</div>')+'</div></section></div>';
}
function reports(g){
 const list=g.students.map(s=>({s,m:avg(g,s,'all')})),graded=list.filter(x=>x.m!=null),meanGrade=mean(graded.map(x=>x.m)),passed=graded.length?graded.filter(x=>x.m>=5).length/graded.length*100:null,low=graded.filter(x=>x.m<5).sort((a,b)=>a.m-b.m),hist=[0,0,0,0,0];
 graded.forEach(x=>hist[Math.min(4,Math.floor(x.m/2))]++);
 const labels=['0–2','2–4','4–6','6–8','8–10'],mx=Math.max(1,...hist);
 const chart='<svg viewBox="0 0 520 190" style="width:100%;height:auto">'+hist.map((n,i)=>{const x=34+i*100,h=n/mx*118;return '<rect x="'+x+'" y="'+(145-h)+'" width="56" height="'+h+'" rx="7" fill="var(--g)"/><text x="'+(x+28)+'" y="'+(137-h)+'" text-anchor="middle" fill="var(--tx)" font-size="12">'+n+'</text><text x="'+(x+28)+'" y="168" text-anchor="middle" fill="var(--mu)" font-size="11">'+labels[i]+'</text>'}).join('')+'</svg>';
 return head('Informes y análisis','Indicadores académicos y detección temprana de necesidades')+'<div class="kpis"><div class="kpi"><b>'+fmt(meanGrade)+'</b><span>Media del grupo</span></div><div class="kpi"><b>'+(passed==null?'–':Math.round(passed)+'%')+'</b><span>Aprobados</span></div><div class="kpi"><b>'+(asis(g)==null?'–':Math.round(asis(g))+'%')+'</b><span>Asistencia registrada</span></div><div class="kpi"><b>'+graded.length+'/'+g.students.length+'</b><span>Alumnos con notas</span></div></div><div class="suite-grid"><section class="suite-panel"><h3>Distribución de calificaciones</h3>'+chart+'</section><section class="suite-panel"><h3>Actividad del grupo</h3><div class="suite-day"><span>Columnas</span><b>'+g.cols.length+'</b></div><div class="suite-day"><span>Rúbricas</span><b>'+g.rub.length+'</b></div><div class="suite-day"><span>Sesiones</span><b>'+g.lessons.length+'</b></div><div class="suite-day"><span>Recursos</span><b>'+g.resources.length+'</b></div></section></div><section class="suite-panel" style="margin-top:14px"><h3>Alumnado que puede necesitar apoyo · '+low.length+'</h3><div class="wrap"><table class="suite-table"><thead><tr><th>Alumno/a</th><th>Media</th><th>Seguimiento</th></tr></thead><tbody>'+(low.map(x=>'<tr><td>'+safe(x.s.name)+'</td><td>'+fmt(x.m)+'</td><td>'+safe((g.profiles[x.s.id]||{}).support?'Anotado':'Sin anotaciones')+'</td></tr>').join('')||'<tr><td colspan="3">No hay alumnos con media inferior a 5 entre las notas registradas.</td></tr>')+'</tbody></table></div><p class="suite-sub">Indicador orientativo; no sustituye la valoración profesional del docente.</p></section><div style="margin-top:14px">'+btn('Exportar informe CSV','export-report','',true)+'</div>';
}
function renderView(g){prep(g);let body=view==='alumnos'?students(g):view==='seguimiento'?behavior(g):view==='programacion'?programming(g):view==='plan'?planner(g):view==='diario'?diary(g):view==='horario'?timetable(g):view==='recursos'?resources(g):reports(g);byId('app').innerHTML=shell(g,body)}

function dashboard(){
 const groups=S.groups||[],students=groups.flatMap(g=>g.students||[]),averages=groups.flatMap(g=>g.students.map(s=>avg(g,s,'all'))).filter(v=>v!=null);
 const overall=averages.length?mean(averages):null,now=new Date(),today=now.toISOString().slice(0,10),day=((now.getDay()+6)%7)+1;
 const hour=now.getHours(),greeting=hour<13?'Buenos días':hour<20?'Buenas tardes':'Buenas noches';
 const dateLabel=now.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
 const prefs=S.preferences||{},academic=prefs.academicYear||'';
 const schedule=[...(S.scheduleItems||[]).filter(x=>+x.day===day).map(x=>({...x,groupName:(groups.find(g=>g.id===x.groupId)||{}).name||''})),...groups.flatMap(g=>(g.timetable||[]).filter(x=>+x.day===day).map(x=>({...x,title:x.subject,groupName:g.name,kind:'clase'})))].sort((a,b)=>(a.start||'').localeCompare(b.start||''));
 const lessons=groups.flatMap(g=>(g.lessons||[]).filter(l=>l.date>=today).map(l=>({...l,groupName:g.name}))).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
 const needs=groups.flatMap(g=>g.students.filter(s=>{const m=avg(g,s,'all');return m!=null&&m<5}).map(s=>({name:s.name,group:g.name,mark:avg(g,s,'all')}))).sort((a,b)=>a.mark-b.mark).slice(0,5);
 const monthDate=now.toLocaleDateString('es-ES',{month:'long',year:'numeric'});
 const scheduleHtml=schedule.length?schedule.map(x=>'<div class="docentia-dash-row"><div class="docentia-dash-time">'+safe(x.start)+'<br>'+safe(x.end)+'</div><div class="docentia-dash-row-main"><strong>'+safe(x.title||x.subject||'Clase')+'</strong><small>'+safe(x.groupName||x.kind||'Actividad')+(x.room?' · '+safe(x.room):'')+'</small></div></div>').join(''):'<div class="docentia-dash-empty">No tienes actividades registradas para hoy. Puedes consultar o completar tu horario.</div>';
 const lessonsHtml=lessons.length?lessons.map(x=>'<div class="docentia-dash-row"><div class="docentia-dash-time">'+new Date(x.date+'T12:00:00').toLocaleDateString('es-ES',{day:'2-digit',month:'short'})+'</div><div class="docentia-dash-row-main"><strong>'+safe(x.title)+'</strong><small>'+safe(x.groupName)+' · '+safe(x.status||'Planificada')+'</small></div></div>').join(''):'<div class="docentia-dash-empty">Todavía no hay sesiones futuras en el Planner.</div>';
 const groupHtml=groups.length?groups.map(g=>{const color=/^#[0-9a-fA-F]{6}$/.test(g.color||'')?g.color:'#397A70',marks=g.students.map(st=>avg(g,st,'all')).filter(v=>v!=null),bins=[0,0,0,0,0];marks.forEach(v=>bins[Math.min(4,Math.max(0,Math.floor(v/2)))]++);const max=Math.max(1,...bins),meanMark=gp(g,'all');return '<button class="docentia-group-card" data-a="open" data-id="'+safe(g.id)+'" style="--group-color:'+color+';border-color:'+color+';background:color-mix(in srgb,'+color+' 12%,var(--sf))"><strong>'+safe(g.name)+'</strong><small>'+g.students.length+' alumnos · '+g.cols.length+' actividades evaluables</small><b>'+(meanMark==null?'—':fmt(meanMark)+'/10')+'</b><div class="docentia-group-visual" aria-label="Distribución de notas">'+bins.map((n,i)=>'<span title="'+['0 a 2','2 a 4','4 a 6','6 a 8','8 a 10'][i]+'" style="height:'+Math.max(5,n/max*34)+'px;opacity:'+(n?0.95:0.18)+'"></span>').join('')+'</div><small class="docentia-group-foot">'+marks.length+' alumnos con calificaciones</small></button>'}).join(''):'<div class="docentia-dash-empty">Aún no has creado ningún grupo.</div>';
 const needsHtml=needs.length?needs.map(x=>'<div class="docentia-alert"><div><strong>'+safe(x.name)+'</strong><small>'+safe(x.group)+'</small></div><b>'+fmt(x.mark)+'</b></div>').join(''):'<div class="docentia-dash-empty">'+(averages.length?'No hay alumnado con media inferior a 5.':'Cuando registres calificaciones aparecerán aquí los avisos de seguimiento.')+'</div>';
 const demoExists=groups.some(g=>g.demoKey==='docentia-demo-educacion-fisica-v1');
 return '<div class="docentia-dashboard"><section class="docentia-welcome"><div><p class="eyebrow">Tu espacio docente</p><h1>'+greeting+(prefs.teacherName?' · '+safe(prefs.teacherName.split(' ')[0]):'')+'</h1><p>'+safe(prefs.schoolName||'Organiza tus clases, planifica tus sesiones y sigue la evolución de tu alumnado.')+'</p></div><div class="docentia-welcome-meta"><strong>'+safe(dateLabel)+'</strong>'+safe(academic?'Curso '+academic:monthDate)+'</div></section>'+
 '<section class="docentia-dashboard-kpis"><div class="docentia-dash-kpi"><span>Grupos activos</span><strong>'+groups.length+'</strong></div><div class="docentia-dash-kpi"><span>Alumnado</span><strong>'+students.length+'</strong></div><div class="docentia-dash-kpi"><span>Media general</span><strong>'+(overall==null?'—':fmt(overall)+'/10')+'</strong></div><div class="docentia-dash-kpi"><span>Sesiones por preparar</span><strong>'+groups.reduce((n,g)=>n+(g.lessons||[]).filter(l=>l.status!=='Realizada'&&l.date>=today).length,0)+'</strong></div></section>'+
 '<div class="docentia-dashboard-grid"><section class="docentia-dash-panel"><div class="docentia-dash-panel-head"><h2>Mi jornada · '+safe(now.toLocaleDateString('es-ES',{weekday:'long'}))+'</h2><button data-global-nav="horario">Ver horario</button></div><div class="docentia-dash-list">'+scheduleHtml+'</div></section><section class="docentia-dash-panel"><div class="docentia-dash-panel-head"><h2>Próximas sesiones</h2><button data-global-nav="plan">Abrir Planner</button></div><div class="docentia-dash-list">'+lessonsHtml+'</div></section></div>'+
 '<div class="docentia-dashboard-grid"><section class="docentia-dash-panel"><div class="docentia-dash-panel-head"><h2>Mis clases</h2><button data-global-nav="classes">Ver todas</button></div><div class="docentia-groups-grid">'+groupHtml+'</div></section><section class="docentia-dash-panel"><div class="docentia-dash-panel-head"><h2>Seguimiento del alumnado</h2><span class="suite-sub">Medias inferiores a 5</span></div>'+needsHtml+'</section></div>'+
 (!demoExists?'<section class="docentia-demo-strip"><div><strong>¿Quieres explorar DOCENTIA con datos de ejemplo?</strong><p>Añade varias clases ficticias de Educación Física, con alumnado, sesiones y evaluación mediante rúbricas. No se modificarán tus grupos actuales.</p></div><button class="p" data-suite-action="load-demo">Cargar ejemplos de Educación Física</button></section>':'')+
 '<section class="docentia-dash-panel"><div class="docentia-dash-panel-head"><h2>Accesos de trabajo</h2></div><div class="suite-actions">'+btn('Abrir Planner','global-planner')+btn('Mi horario','global-timetable')+btn('Recursos','global-resources')+btn('Informes','global-reports')+'</div></section></div>';
}


function globalClasses(){
 const groups=S.groups||[];
 const cards=groups.map(g=>{
  const color=/^#[0-9a-fA-F]{6}$/.test(g.color||'')?g.color:'#397A70';
  const marks=(g.students||[]).map(st=>avg(g,st,'all')).filter(v=>v!=null);
  const bins=[0,0,0,0,0];
  marks.forEach(v=>bins[Math.min(4,Math.max(0,Math.floor(v/2)))]++);
  const max=Math.max(1,...bins),meanMark=gp(g,'all');
  return '<button class="docentia-group-card" data-a="open" data-id="'+safe(g.id)+'" style="--group-color:'+color+';border-color:'+color+';background:color-mix(in srgb,'+color+' 12%,var(--sf))"><strong>'+safe(g.name)+'</strong><small>'+g.students.length+' alumnos · '+g.cols.length+' actividades evaluables</small><b>'+(meanMark==null?'—':fmt(meanMark)+'/10')+'</b><div class="docentia-group-visual" aria-label="Distribución de notas">'+bins.map((n,i)=>'<span title="'+['0 a 2','2 a 4','4 a 6','6 a 8','8 a 10'][i]+'" style="height:'+Math.max(5,n/max*34)+'px;opacity:'+(n?0.95:0.18)+'"></span>').join('')+'</div><small class="docentia-group-foot">'+marks.length+' alumnos con calificaciones</small></button>';
 }).join('');
 const total=groups.reduce((n,g)=>n+(g.students||[]).length,0);
 byId('app').innerHTML=globalNav('classes')+head('Mis clases','Consulta tus grupos y accede al espacio de trabajo de cada uno')+
 '<section class="docentia-dash-panel"><div class="docentia-dash-panel-head"><div><h2>Todos mis grupos</h2><p class="suite-sub">'+groups.length+' grupos · '+total+' alumnos</p></div></div>'+
 (groups.length?'<div class="docentia-groups-grid">'+cards+'</div>':'<div class="docentia-dash-empty">Todavía no has creado ningún grupo.</div>')+'</section>';
}

function decorate(){
 const app=byId('app');if(!app)return;
 const g=G();
 if(!g){
  const hero=app.querySelector('.hero');
  if(hero&&!app.querySelector('.docentia-global-nav'))app.innerHTML=globalNav('home')+dashboard();
  return;
 }
 prep(g);
 if(!app.querySelector('.docentia-global-nav')){
  const gh=app.querySelector('.gh');
  if(gh)gh.insertAdjacentHTML('beforebegin',globalNav('classes'));
  else app.insertAdjacentHTML('afterbegin',globalNav('classes'));
 }
 let tabsEl=app.querySelector('.suite-tabs');
 if(!tabsEl){
  const legacyNav=[...app.querySelectorAll('nav')].find(n=>!n.classList.contains('docentia-global-nav'));
  if(legacyNav){legacyNav.insertAdjacentHTML('afterend',tabs());legacyNav.remove();tabsEl=app.querySelector('.suite-tabs')}
 }
 if(!tabsEl){
  const gh=app.querySelector('.gh');
  if(gh)gh.insertAdjacentHTML('afterend',tabs());
  else app.insertAdjacentHTML('beforeend',tabs());
  tabsEl=app.querySelector('.suite-tabs');
 }
 let workspace=app.querySelector('.class-workspace');
 if(!workspace){
  workspace=document.createElement('div');
  workspace.className='class-workspace';
  app.appendChild(workspace);
 }
 let rail=workspace.querySelector('.class-rail');
 if(!rail){
  rail=document.createElement('aside');
  rail.className='class-rail';
  rail.innerHTML='<div class="class-rail-title">ESPACIO DE CLASE</div>';
  workspace.insertBefore(rail,workspace.firstChild);
 }
 let content=workspace.querySelector('.class-content');
 if(!content){
  content=document.createElement('main');
  content.className='class-content';
  workspace.appendChild(content);
 }
 if(tabsEl&&!rail.contains(tabsEl))rail.appendChild(tabsEl);
 const movable=[...app.children].filter(x=>
  x!==workspace&&!x.classList.contains('docentia-global-nav')&&!x.classList.contains('gh')
 );
 movable.forEach(x=>content.appendChild(x));
 if(!workspace.contains(rail)||!workspace.contains(content))workspace.append(rail,content);
}
function saveG(g){save();if(!CLOUD.ready)accountStatus('Guardado en este dispositivo.')}
function csv(name,rows){const data=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n'),blob=new Blob(['\ufeff'+data],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function loadDemoGroup(){
 const key='docentia-demo-educacion-fisica-v1';
 if(S.groups.some(x=>x.demoKey===key)){accountStatus('Los ejemplos de Educación Física ya están cargados.');return}
 const roster=[
  ['Lucía Romero','Hugo Martín','Sofía Sánchez','Mateo García','Valeria López','Daniel Torres','Carmen Ruiz','Pablo Navarro','Alba Molina','Marcos Ortega'],
  ['Irene Castro','Adrián Vega','Paula Jiménez','Mario León','Claudia Reyes','Diego Fuentes','Nerea Gil','Álvaro Cruz','Elena Rubio','Samuel Ortiz'],
  ['Noa Herrera','Leo Medina','Aitana Flores','Gabriel Santos','Vega Márquez','Bruno Cano','Marta Ríos','Eric Molina','Lara Peña','Iván Lozano']
 ];
 const defs=[
  {name:'1.º ESO A · Educación Física',color:'#397A70',room:'Pista exterior'},
  {name:'2.º ESO B · Educación Física',color:'#5276A5',room:'Gimnasio'},
  {name:'3.º ESO A · Educación Física',color:'#A66D45',room:'Pista polideportiva'}
 ];
 const rubricDefs=[
  {name:'Condición física y salud',crit:['Participación y esfuerzo | 2','Ejecución segura y autónoma | 2','Conocimiento de hábitos saludables | 1']},
  {name:'Habilidades motrices y deportivas',crit:['Control y ejecución técnica | 2','Toma de decisiones en el juego | 2','Aplicación de reglas | 1']},
  {name:'Cooperación y juego limpio',crit:['Colaboración con el equipo | 2','Respeto y resolución de conflictos | 2','Inclusión y apoyo a compañeros | 1']}
 ];
 const levels=[{n:'Inicial',v:2.5},{n:'En desarrollo',v:5},{n:'Adecuado',v:7.5},{n:'Avanzado',v:10}];
 const groups=defs.map((def,gi)=>{
  const students=roster[gi].map(name=>({id:uid(),name}));
  const rub=rubricDefs.map(r=>({id:uid(),name:r.name,crit:[...r.crit],lv:levels.map(x=>({...x}))}));
  const tasks=[
   {title:'Circuito de condición física',date:'2026-12-10',rubricIndex:0,weight:30,description:'Circuito por estaciones: resistencia, fuerza, velocidad y movilidad. Registro del esfuerzo y autorregulación.'},
   {title:'Juegos de invasión: balonmano',date:'2026-12-15',rubricIndex:1,weight:35,description:'Aplicación de pase, recepción, ocupación de espacios y toma de decisiones en situaciones reducidas.'},
   {title:'Reto cooperativo por equipos',date:'2026-12-18',rubricIndex:2,weight:35,description:'Resolución de retos motores colectivos con reparto de roles, comunicación, inclusión y respeto de las normas.'}
  ];
  const cols=tasks.map(t=>({id:uid(),name:t.title,w:t.weight,max:10,ev:2,rub:rub[t.rubricIndex].id}));
  const grades={},rv={};rub.forEach(r=>rv[r.id]={});
  students.forEach((st,si)=>tasks.forEach((task,ti)=>{
   const mark=Math.min(9.8,Math.round((5.1+((si*7+gi*3+ti*4)%45)/10)*10)/10);
   grades[st.id+'_'+cols[ti].id]=mark;
   const level=Math.max(1,Math.min(4,Math.round(mark/2.5)));
   rv[rub[ti].id][st.id]=[level,Math.max(1,Math.min(4,level+(si%3===0?1:0))),Math.max(1,Math.min(4,level-(si%4===0?1:0)))];
  }));
  const programming={context:{region:'Andalucía',stage:'ESO',course:String(gi+1),subject:'Educación Física',year:'2026/2027'},situations:[
   {id:uid(),title:'Nos ponemos en marcha',start:'2026-12-09',end:'2026-12-18',status:'En curso',description:'Mejorar la condición física desde la práctica segura, la autorregulación del esfuerzo y el conocimiento del propio cuerpo.',product:'Plan personal de mejora y registro de condición física.',criteria:['Participación activa','Autorregulación del esfuerzo','Hábitos saludables'],activities:[
    {id:uid(),title:tasks[0].title,date:tasks[0].date,description:tasks[0].description,type:'Tarea evaluable',evaluable:true,rubricId:rub[0].id,columnId:cols[0].id},
    {id:uid(),title:'Diario de actividad y sensaciones',date:'2026-12-11',description:'Anotar esfuerzo percibido, recuperación y propuestas de mejora.',type:'Actividad formativa',evaluable:false,rubricId:null,columnId:null}]},
   {id:uid(),title:'Jugamos, cooperamos y convivimos',start:'2027-01-11',end:'2027-02-05',status:'En preparación',description:'Participar en juegos y deportes colectivos tomando decisiones, respetando las reglas y favoreciendo la inclusión.',product:'Encuentro de juegos modificados diseñado por el alumnado.',criteria:['Ejecución de habilidades motrices','Toma de decisiones','Cooperación y juego limpio'],activities:[
    {id:uid(),title:tasks[1].title,date:tasks[1].date,description:tasks[1].description,type:'Tarea evaluable',evaluable:true,rubricId:rub[1].id,columnId:cols[1].id},
    {id:uid(),title:tasks[2].title,date:tasks[2].date,description:tasks[2].description,type:'Tarea evaluable',evaluable:true,rubricId:rub[2].id,columnId:cols[2].id}]}
  ]};
  const att={};['2026-12-01','2026-12-03','2026-12-04','2026-12-07'].forEach((date,di)=>{att[date]={};students.forEach((st,si)=>{att[date][st.id]=(si+di*2)%19===0?'F':(si+di)%23===0?'R':'A'})});
  const group={id:uid(),name:def.name,demoKey:key,isDemo:true,color:def.color,students,cols,grades,att,rub,rv,programming,plan:{c:5,r:2,s:{}},profiles:{},lessons:[
   {id:uid(),date:'2026-12-10',title:'Circuito de condición física',status:'Preparada',duration:55,objective:'Explorar la condición física y reconocer la intensidad del esfuerzo propio.',activities:'Calentamiento general; circuito por estaciones; vuelta a la calma; autoevaluación del esfuerzo.',materials:'Conos, colchonetas, cronómetros y fichas de registro.'},
   {id:uid(),date:'2026-12-15',title:'Iniciación al balonmano',status:'Planificada',duration:55,objective:'Aplicar pase, recepción y ocupación de espacios en juegos reducidos.',activities:'Activación con balón; tareas por parejas; situaciones 3 contra 3; reflexión final.',materials:'Balones blandos, petos y porterías pequeñas.'},
   {id:uid(),date:'2026-12-18',title:'Reto cooperativo',status:'Planificada',duration:55,objective:'Resolver retos motores mediante cooperación y comunicación.',activities:'Equipos heterogéneos; retos con normas adaptadas; coevaluación y puesta en común.',materials:'Aros, cuerdas, conos y bancos suecos.'}
  ],journal:{
   '2026-12-03':{topic:'Evaluación inicial de la condición física',body:'Se realizaron tareas de movilidad, coordinación y resistencia adaptadas al nivel del grupo. Se explicó la importancia de respetar los ritmos individuales.',incidents:'Conviene ofrecer alternativas de intensidad en las estaciones.',homework:'Traer ropa deportiva y registrar una actividad física realizada fuera del centro.'},
   '2026-12-07':{topic:'Pases y desmarques',body:'Práctica progresiva de pase y recepción, primero por parejas y después en juegos reducidos. Se trabajó la ocupación de espacios libres.',incidents:'Se reforzó la participación equilibrada y el respeto de turnos.',homework:'Pensar una regla que facilite la participación de todo el equipo.'}
  },resources:[
   {id:uid(),title:'Consejo COLEF · Recursos profesionales',url:'https://www.consejo-colef.es/',type:'Referencia',notes:'Información profesional relacionada con la Educación Física.'},
   {id:uid(),title:'INTEF · Recursos educativos',url:'https://intef.es/recursos-educativos/',type:'Material',notes:'Repositorio de recursos educativos para adaptar a las sesiones.'}
  ],timetable:[
   {id:uid(),day:1,start:'09:00',end:'10:00',room:def.room,subject:'Educación Física'},
   {id:uid(),day:2,start:'11:00',end:'12:00',room:def.room,subject:'Educación Física'},
   {id:uid(),day:4,start:'10:00',end:'11:00',room:def.room,subject:'Educación Física'}
  ]};
  students.forEach((st,si)=>{group.profiles[st.id]={strengths:si%2===0?'Participa con iniciativa y mantiene una actitud colaborativa.':'Muestra disposición para aprender y mejorar sus habilidades motrices.',support:si%5===0?'Ofrecer una adaptación progresiva de la intensidad y reforzar la confianza.':'',notes:'Datos ficticios de demostración; no corresponden a una persona real.'};group.plan.s[Math.floor(si/5)+'_'+(si%5)]=st.id});
  return group;
 });
 S.groups.push(...groups);save();window.render();
 accountStatus('Se han añadido tres clases ficticias de Educación Física. Tus grupos y datos anteriores siguen intactos.');
}
function action(a,el){
 let g=G(),id=el.dataset.id;if(g)prep(g);
 if(a==='add-exam'){
  const group=(S.groups||[]).find(x=>x.id===valIn('ex-group')),title=valIn('ex-title'),date=valIn('ex-date');
  if(!group){accountStatus('Selecciona la clase a la que pertenece el examen.');return}
  if(!title||!date){accountStatus('Indica el nombre y la fecha del examen.');return}
  const weight=Math.max(0,Math.min(100,+valIn('ex-weight')||0)),max=Math.max(.1,parseFloat(valIn('ex-max').replace(',','.'))||10),evaluation=Math.max(1,Math.min(3,+valIn('ex-evaluation')||1));
  const rubricValue=valIn('ex-rubric'),rubricId=rubricValue&&rubricValue.includes('::')?rubricValue.split('::')[1]:null,rubricGroup=rubricValue&&rubricValue.includes('::')?rubricValue.split('::')[0]:null;
  if(rubricId&&rubricGroup!==group.id){accountStatus('La rúbrica debe pertenecer a la misma clase del examen.');return}
  if(rubricId&&!group.rub.some(r=>r.id===rubricId)){accountStatus('La rúbrica seleccionada ya no está disponible.');return}
  group.exams=group.exams||[];const examId=uid(),columnId=uid();
  group.cols.push({id:columnId,name:title,w:weight,max,ev:evaluation,rub:rubricId||undefined,examId});
  group.exams.push({id:examId,title,date,time:valIn('ex-time'),duration:Math.max(0,+valIn('ex-duration')||0),evaluation,weight,max,contents:valIn('ex-contents'),rubricId,columnId,status:'Programado',createdAt:new Date().toISOString()});
  saveG(group);globalExams();accountStatus('Examen programado y columna creada en Notas.');return;
 }
 if(a==='exam-status'){const group=(S.groups||[]).find(x=>x.id===el.dataset.groupId);const exam=group?.exams?.find(x=>x.id===id);if(!exam)return;exam.status=el.dataset.status;saveG(group);globalExams();return}
 if(a==='delete-exam'){const group=(S.groups||[]).find(x=>x.id===el.dataset.groupId);if(!group||!confirm('Se eliminará el examen y su columna asociada de Notas. ¿Continuar?'))return;const exam=group.exams.find(x=>x.id===id);group.exams=group.exams.filter(x=>x.id!==id);if(exam?.columnId)group.cols=group.cols.filter(c=>c.id!==exam.columnId);saveG(group);globalExams();return}
 if(a==='load-demo'){loadDemoGroup();return}
 if(a==='add-global-lesson'){const group=(S.groups||[]).find(x=>x.id===valIn('gp-group'));const title=valIn('gp-title');if(!group){accountStatus('Selecciona la clase a la que pertenece la sesión.');return}if(!title){accountStatus('Escribe un título para la sesión.');return}prep(group);group.lessons.push({id:uid(),date:valIn('gp-date'),title,status:valIn('gp-status'),duration:+valIn('gp-duration')||55,objective:valIn('gp-objective'),activities:valIn('gp-activities'),materials:valIn('gp-materials')});saveG(group);globalPlanner();return}
 if(a==='open-global-lesson'){const target=(S.groups||[]).find(x=>x.id===el.dataset.groupId);if(!target)return;S.v=target.id;view='plan';renderView(target);return}
 if(a==='delete-global-lesson'){const target=(S.groups||[]).find(x=>x.id===el.dataset.groupId);if(!target||!confirm('¿Eliminar esta sesión?'))return;target.lessons=(target.lessons||[]).filter(x=>x.id!==id);saveG(target);globalPlanner();return}
 if(a==='add-global-resource'){const target=(S.groups||[]).find(x=>x.id===valIn('gr-group')),title=valIn('gr-title'),url=valIn('gr-url');if(!target){accountStatus('Selecciona la clase a la que pertenece el recurso.');return}if(!title||!url){accountStatus('Indica el nombre y el enlace.');return}try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw 0}catch(e){accountStatus('Introduce una URL http o https válida.');return}prep(target);target.resources.push({id:uid(),title,url,type:valIn('gr-type'),notes:valIn('gr-notes')});saveG(target);globalResources();return}
 if(a==='delete-global-resource'){const target=(S.groups||[]).find(x=>x.id===el.dataset.groupId);if(!target)return;target.resources=(target.resources||[]).filter(x=>x.id!==id);saveG(target);globalResources();return}
 if(a==='export-global-report'){csv('DOCENTIA-informe-global.csv',[['Clase','Alumno/a','Media'],...(S.groups||[]).flatMap(group=>group.students.map(st=>[group.name,st.name,avg(group,st,'all')]))]);return}
 if(a==='save-preferences'){S.preferences=S.preferences||{};S.preferences.teacherName=valIn('pref-teacher');S.preferences.schoolName=valIn('pref-school');S.preferences.academicYear=byId('pref-year')?valIn('pref-year'):(S.preferences.academicYear||'2026/2027');S.preferences.startDate=byId('pref-start')?valIn('pref-start'):(S.preferences.startDate||'2026-09-01');S.preferences.endDate=byId('pref-end')?valIn('pref-end'):(S.preferences.endDate||'2027-08-31');saveG(g);globalSettings();accountStatus('Configuración guardada.');return}
 if(a==='backup-all'){const box=byId('global-backup');if(box)box.value=JSON.stringify(cloudData(),null,2);return}
 if(a==='select-backup'){byId('global-backup')?.select();return}
 if(a==='restore-backup'){const file=byId('global-restore')?.files?.[0];if(!file){accountStatus('Selecciona primero un archivo JSON.');return}if(!confirm('La restauración sustituirá los datos actuales. ¿Has guardado una copia de seguridad y quieres continuar?'))return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(String(reader.result||''));if(!data||!Array.isArray(data.groups))throw new Error('invalid');localStorage.setItem('docentia-pre-restore-backup-'+Date.now(),JSON.stringify(cloudData()));S=data;init(S);save();view=null;window.render();accountStatus('Copia restaurada. Se ha conservado una copia previa en este dispositivo.')}catch(err){accountStatus('El archivo no contiene una copia DOCENTIA válida.')}};reader.readAsText(file);return}
 if(a==='toggle-theme'){const root=document.documentElement,dark=root.dataset.theme==='dark';root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('docentia-theme',root.dataset.theme)}catch(e){}return}
 if(a==='open-account'){if(typeof openAccount==='function')openAccount();return}
 if(a==='save-program-context'){g.programming=g.programming||{situations:[]};g.programming.context={region:valIn('pr-region'),stage:valIn('pr-stage'),course:valIn('pr-course'),subject:valIn('pr-subject'),year:valIn('pr-year')};saveG(g);renderView(g);accountStatus('Contexto curricular guardado.');return}
 if(a==='add-program-situation'){const title=valIn('pr-situation-title');if(!title){accountStatus('Escribe un título para la situación de aprendizaje.');return}g.programming=g.programming||{context:{},situations:[]};g.programming.situations=g.programming.situations||[];g.programming.situations.push({id:uid(),title,start:valIn('pr-situation-start'),end:valIn('pr-situation-end'),status:valIn('pr-situation-status'),description:valIn('pr-situation-description'),product:valIn('pr-situation-product'),activities:[],criteria:[],createdAt:new Date().toISOString()});saveG(g);renderView(g);accountStatus('Situación de aprendizaje creada.');return}
 if(a==='add-program-task'){
  const situation=(g.programming?.situations||[]).find(x=>x.id===id);if(!situation)return;
  const title=valIn('pt-title');if(!title){accountStatus('Escribe el nombre de la tarea.');return}
  const evaluable=valIn('pt-kind')==='evaluable',rubricId=valIn('pt-rubric')||null;
  if(evaluable&&!rubricId){accountStatus('Una tarea evaluable necesita una rúbrica. Crea o selecciona una en la sección Rúbricas.');return}
  if(evaluable&&!g.rub.some(r=>r.id===rubricId)){accountStatus('La rúbrica seleccionada ya no está disponible.');return}
  let columnId=null;
  if(evaluable){const col={id:uid(),name:title,w:20,max:10,ev:curEv(),rub:rubricId};g.cols.push(col);columnId=col.id}
  situation.activities=situation.activities||[];
  situation.activities.push({id:uid(),title,date:valIn('pt-date'),description:valIn('pt-description'),type:evaluable?'Tarea evaluable':'Actividad formativa',evaluable,rubricId,columnId,createdAt:new Date().toISOString()});
  saveG(g);renderView(g);accountStatus(evaluable?'Tarea creada, vinculada a su rúbrica y añadida a Notas.':'Actividad formativa creada.');return;
 }
 if(a==='delete-program-situation'){if(!confirm('¿Eliminar esta situación y sus actividades?'))return;g.programming.situations=(g.programming.situations||[]).filter(x=>x.id!==id);saveG(g);renderView(g);return}
 if(a==='delete-program-activity'){const situation=(g.programming?.situations||[]).find(x=>x.id===el.dataset.situationId);if(!situation)return;situation.activities=(situation.activities||[]).filter(x=>x.id!==id);saveG(g);renderView(g);return}

 if(a==='quick-behavior'){behaviorQuickStudent=id;behaviorQuickType=el.dataset.type==='negative'?'negative':'positive';view='seguimiento';renderView(g);return}
 if(a==='add-behavior'){
  const studentIdValue=valIn('bh-student'),type=valIn('bh-type'),reasonId=valIn('bh-reason'),date=valIn('bh-date')||new Date().toISOString().slice(0,10);
  const student=g.students.find(x=>x.id===studentIdValue),reason=behaviorReasons().find(x=>x.id===reasonId&&x.type===type);
  if(!student){accountStatus('Selecciona un alumno.');return}
  if(!reason){accountStatus('Selecciona un motivo para el registro.');return}
  g.behaviorLog=g.behaviorLog||[];
  g.behaviorLog.push({id:uid(),studentId:student.id,type,reasonId:reason.id,reason:reason.label,note:valIn('bh-note'),date,createdAt:new Date().toISOString()});
  behaviorQuickStudent=student.id;behaviorQuickType=type;saveG(g);renderView(g);accountStatus('Registro guardado.');return;
 }
 if(a==='add-behavior-reason'){
  const label=valIn('bh-new-label'),type=valIn('bh-new-type');
  if(!label){accountStatus('Escribe el nombre del motivo.');return}
  const reasons=behaviorReasons();
  if(reasons.some(x=>x.type===type&&x.label.toLocaleLowerCase('es')===label.toLocaleLowerCase('es'))){accountStatus('Ese motivo ya existe.');return}
  reasons.push({id:uid(),type,label});saveG(g);renderView(g);accountStatus('Motivo añadido.');return;
 }
 if(a==='save-behavior-reason'){
  const reason=behaviorReasons().find(x=>x.id===id),label=byId('bh-reason-'+id)?.value.trim();
  if(!reason||!label){accountStatus('Escribe un nombre válido para el motivo.');return}
  if(behaviorReasons().some(x=>x.id!==id&&x.type===reason.type&&x.label.toLocaleLowerCase('es')===label.toLocaleLowerCase('es'))){accountStatus('Ya existe otro motivo con ese nombre.');return}
  reason.label=label;saveG(g);renderView(g);accountStatus('Motivo actualizado.');return;
 }
 if(a==='delete-behavior-reason'){
  const reason=behaviorReasons().find(x=>x.id===id);if(!reason)return;
  if(!confirm('Se quitará este motivo de los disponibles. Los registros anteriores se conservarán. ¿Continuar?'))return;
  S.preferences.behaviorReasons=behaviorReasons().filter(x=>x.id!==id);saveG(g);renderView(g);return;
 }
 if(a==='delete-behavior'){
  if(!confirm('¿Eliminar esta valoración del historial?'))return;
  g.behaviorLog=(g.behaviorLog||[]).filter(x=>x.id!==id);saveG(g);renderView(g);return;
 }

 if(a==='open-student'){studentId=id;view='alumnos';renderView(g);return}
 if(a==='back-students'){studentId=null;view='alumnos';renderView(g);return}
 if(a==='save-profile'){const p=g.profiles[id]||{};p.strengths=valIn('p-strengths');p.support=valIn('p-support');p.notes=valIn('p-notes');g.profiles[id]=p;saveG(g);accountStatus('Ficha guardada.');return}
 if(a==='add-lesson'){const title=valIn('l-title');if(!title){accountStatus('Escribe un título para la sesión.');return}g.lessons.push({id:uid(),date:valIn('l-date'),title,status:valIn('l-status'),duration:+valIn('l-duration')||55,objective:valIn('l-objective'),activities:valIn('l-activities'),materials:valIn('l-materials')});saveG(g);renderView(g);return}
 if(a==='edit-lesson'){const l=g.lessons.find(x=>x.id===id);if(!l)return;const title=prompt('Título de la sesión',l.title);if(title===null)return;l.title=title.trim()||l.title;const status=prompt('Estado: Planificada, Preparada o Realizada',l.status);if(status!==null)l.status=status;saveG(g);renderView(g);return}
 if(a==='delete-lesson'){if(!confirm('¿Eliminar esta sesión?'))return;g.lessons=g.lessons.filter(x=>x.id!==id);saveG(g);renderView(g);return}
 if(a==='save-journal'){const d=valIn('j-date')||new Date().toISOString().slice(0,10);g.journal[d]={topic:valIn('j-topic'),body:valIn('j-body'),incidents:valIn('j-incidents'),homework:valIn('j-homework')};journalDate=d;saveG(g);renderView(g);return}
 if(a==='open-journal'){journalDate=el.dataset.date;view='diario';renderView(g);return}
 if(a==='add-timetable'){const start=valIn('t-start'),end=valIn('t-end'),subject=valIn('t-subject');if(!start||!end||!subject){accountStatus('Completa materia y horas.');return}if(end<=start){accountStatus('La hora de fin debe ser posterior al inicio.');return}g.timetable.push({id:uid(),day:+valIn('t-day'),start,end,room:valIn('t-room'),subject});saveG(g);renderView(g);return}
 if(a==='delete-timetable'){g.timetable=g.timetable.filter(x=>x.id!==id);saveG(g);renderView(g);return}
  if(a==='add-schedule'){const start=valIn('s-start'),end=valIn('s-end'),title=valIn('s-title');if(!title||!start||!end){accountStatus('Completa el nombre y el tramo horario.');return}if(end<=start){accountStatus('La hora de fin debe ser posterior al inicio.');return}S.scheduleItems=S.scheduleItems||[];S.scheduleItems.push({id:uid(),kind:valIn('s-kind'),groupId:valIn('s-group')||null,title,day:+valIn('s-day'),start,end,room:valIn('s-room'),color:/^#[0-9a-fA-F]{6}$/.test(valIn('s-color'))?valIn('s-color'):'#22A06B'});save();globalTimetable();return}
 if(a==='delete-schedule'){if(!confirm('¿Eliminar esta actividad del horario?'))return;S.scheduleItems=(S.scheduleItems||[]).filter(x=>x.id!==id);save();globalTimetable();return}
 if(a==='print-timetable'){window.print();return}
 if(a==='add-resource'){const title=valIn('r-title'),url=valIn('r-url');if(!title||!url){accountStatus('Indica el nombre y el enlace.');return}try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw 0}catch(e){accountStatus('Introduce una URL http o https válida.');return}g.resources.push({id:uid(),title,url,type:valIn('r-type'),notes:valIn('r-notes')});saveG(g);renderView(g);return}
 if(a==='delete-resource'){g.resources=g.resources.filter(x=>x.id!==id);saveG(g);renderView(g);return}
 if(a==='export-report'){csv('DOCENTIA-informe-'+g.name.replace(/[^a-z0-9]+/gi,'-')+'.csv',[['Alumno/a','Media','Faltas','Retrasos','Aspectos a reforzar'],...g.students.map(s=>[s.name,avg(g,s,'all'),Object.values(g.att).filter(d=>d[s.id]==='F').length,Object.values(g.att).filter(d=>d[s.id]==='R').length,(g.profiles[s.id]||{}).support||''])]);return}
 if(a==='global-resources'){navigateGlobal('recursos');return}
 if(a==='global-reports'){navigateGlobal('informes');return}
 if(a==='global-planner'){navigateGlobal('plan');return}
 if(a==='global-timetable'){navigateGlobal('horario');return}
}
document.addEventListener('click',e=>{const global=e.target.closest('[data-global-nav]');if(global){e.preventDefault();e.stopImmediatePropagation();const details=global.closest('details');if(details)details.open=false;navigateGlobal(global.dataset.globalNav);return}const section=e.target.closest('[data-settings-section]');if(section){S.preferences=S.preferences||{};S.preferences.settingsSection=section.dataset.settingsSection;globalSettings();return}const t=e.target.closest('[data-suite-tab]');if(t){e.preventDefault();e.stopImmediatePropagation();const g=G();studentId=null;journalDate='';if(['res','notas','rub','asist','plano','aj'].includes(t.dataset.suiteTab)){S.tab=t.dataset.suiteTab;view=null;window.render();return}view=t.dataset.suiteTab;renderView(g);return}const a=e.target.closest('[data-suite-action]');if(a){e.preventDefault();e.stopImmediatePropagation();action(a.dataset.suiteAction,a)}},true);
document.addEventListener('change',e=>{if(e.target.id==='bh-type'){behaviorQuickType=e.target.value==='negative'?'negative':'positive';const group=G();if(group)renderView(group);return}if(e.target.id==='class-color'){const g=G(),color=e.target.value;if(g&&/^#[0-9a-fA-F]{6}$/.test(color)){g.color=color;saveG(g);const banner=byId('app')?.querySelector('.class-banner');if(banner)banner.style.setProperty('--group-color',color);accountStatus('Color del grupo guardado.')}return}if(e.target.id==='j-date'){journalDate=e.target.value;const g=G();renderView(g)}});
const originalRender=render;
function renderApp(){
 const app=byId('app');if(!app)return;
 if(view==='settings'){globalSettings();return}
 if(view==='global-exams'){globalExams();return}
 if(view==='horario-global'){globalTimetable();return}
 if(view==='global-planner'){globalPlanner();return}
 if(view==='global-resources'){globalResources();return}
 if(view==='global-reports'){globalReports();return}
 if(view==='classes'){globalClasses();return}
 if(!G()){app.innerHTML=globalNav('home')+dashboard();return}
 originalRender();decorate();
}
window.render=function(){if(G())view=null;studentId=null;journalDate='';renderApp()};
document.addEventListener('DOMContentLoaded',()=>renderApp(),{once:true});
renderApp();
})();
