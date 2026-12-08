/* DOCENTIA · módulos ampliados del cuaderno */
(function(){
'use strict';
let view=null,studentId=null,journalDate='';
const byId=id=>document.getElementById(id);
const safe=v=>esc(v==null?'':String(v));
const valIn=id=>byId(id)?.value?.trim()||'';
function prep(g){g.profiles=g.profiles||{};g.lessons=g.lessons||[];g.journal=g.journal||{};g.resources=g.resources||[];g.timetable=g.timetable||[];g.students.forEach(s=>g.profiles[s.id]=g.profiles[s.id]||{notes:'',strengths:'',support:''})}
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
css.push('#app .docentia-global-nav{display:flex;gap:5px;overflow-x:auto;padding:0 0 14px;margin:0 0 18px;border-bottom:1px solid var(--bd)}','#app .docentia-global-nav button{white-space:nowrap;border:0;background:transparent;color:var(--mu);font-weight:700;padding:9px 13px;min-height:38px;border-radius:9px;font-size:13px}','#app .docentia-global-nav button.active{background:color-mix(in srgb,var(--g) 11%,var(--sf));color:var(--g)}','#app .docentia-settings{display:grid;grid-template-columns:210px minmax(0,1fr);gap:18px}','#app .docentia-settings-menu{display:flex;flex-direction:column;gap:4px;position:sticky;top:12px}','#app .docentia-settings-menu button{text-align:left;border:0;background:transparent;color:var(--mu);padding:11px 13px;border-radius:9px}','#app .docentia-settings-menu button.active{background:var(--sf2);color:var(--g);font-weight:800}','#app .docentia-settings-content{min-width:0}@media(max-width:700px){#app .docentia-settings{grid-template-columns:1fr}#app .docentia-settings-menu{position:static;flex-direction:row;overflow-x:auto}}');const st=document.createElement('style');st.textContent=css.join('');document.head.appendChild(st);
function field(label,id,value='',type='text',wide=false,placeholder=''){return '<div class="suite-field '+(wide?'wide':'')+'"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" value="'+safe(value)+'" placeholder="'+safe(placeholder)+'"></div>'}
function area(label,id,value='',wide=false,placeholder=''){return '<div class="suite-field '+(wide?'wide':'')+'"><label for="'+id+'">'+label+'</label><textarea id="'+id+'" placeholder="'+safe(placeholder)+'">'+safe(value)+'</textarea></div>'}
function select(label,id,opts,value){return '<div class="suite-field"><label for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map(o=>'<option value="'+o[0]+'" '+(String(o[0])===String(value)?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>'}
function btn(label,action,attrs='',primary=false){return '<button type="button" '+(primary?'class="p" ':'')+'data-suite-action="'+action+'" '+attrs+'>'+label+'</button>'}
const nav=[['res','Resumen'],['notas','Notas'],['rub','Rúbricas'],['asist','Asistencia'],['plano','Plano'],['alumnos','Alumnado'],['plan','Planificador'],['diario','Diario'],['horario','Horario'],['recursos','Recursos'],['informes','Informes'],['aj','Ajustes']];
function tabs(){return '<div class="suite-tabs">'+nav.map(t=>'<button data-suite-tab="'+t[0]+'" class="'+((view||S.tab)===t[0]?'active':'')+'">'+t[1]+'</button>').join('')+'</div>'}
const globalItems=[['home','Inicio'],['classes','Clases'],['plan','Planner'],['horario','Horario'],['recursos','Recursos'],['informes','Informes'],['settings','Configuración']];
function globalNav(active){return '<div class="docentia-global-nav" aria-label="Navegación principal">'+globalItems.map(x=>'<button type="button" data-global-nav="'+x[0]+'" class="'+(active===x[0]?'active':'')+'">'+x[1]+'</button>').join('')+'</div>'}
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
function navigateGlobal(key){
 if(key==='settings'){view='settings';globalSettings();return}
 if(key==='home'||key==='classes'){view=null;S.v=null;window.render();return}
 const g=G()||S.groups[0];if(!g){accountStatus('Crea primero una clase para acceder a esta sección.');return}
 S.v=g.id;view=key;studentId=null;journalDate='';renderView(g);
}
function head(title,sub,extra=''){return '<div class="suite-toolbar"><div><h2 class="suite-title">'+title+'</h2><p class="suite-sub">'+sub+'</p></div>'+extra+'</div>'}
function shell(g,body){return '<div class="gh"><div><button data-a="home">← Inicio</button><h1>'+safe(g.name)+'</h1></div></div>'+tabs()+body}
function profile(g,s){
 const p=g.profiles[s.id]||{},m=avg(g,s,'all'),abs=Object.values(g.att).filter(d=>d[s.id]==='F').length,late=Object.values(g.att).filter(d=>d[s.id]==='R').length;
 const rows=g.cols.map(c=>'<tr><td>'+safe(c.name)+'</td><td>'+c.ev+'ª</td><td>'+safe(fmt(val(g,s,c)))+'</td><td>'+c.w+'%</td></tr>').join('');
 return head(safe(s.name),'Ficha individual · seguimiento académico',btn('← Volver al alumnado','back-students'))+
 '<div class="suite-grid"><section class="suite-panel"><h3>Situación académica</h3><div style="font-size:32px;font-weight:800">'+fmt(m)+'</div><p class="suite-sub">Media ponderada del curso</p><div class="suite-day"><span>Faltas</span><b>'+abs+'</b></div><div class="suite-day"><span>Retrasos</span><b>'+late+'</b></div></section><section class="suite-panel"><h3>Seguimiento personal</h3>'+area('Fortalezas y avances','p-strengths',p.strengths)+area('Aspectos a reforzar','p-support',p.support)+area('Observaciones del docente','p-notes',p.notes,true)+btn('Guardar ficha','save-profile','data-id="'+s.id+'"',true)+'</section></div><section class="suite-panel" style="margin-top:14px"><h3>Historial de calificaciones</h3><div class="wrap"><table class="suite-table"><thead><tr><th>Actividad</th><th>Evaluación</th><th>Nota</th><th>Peso</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>';
}
function students(g){
 if(studentId){const s=g.students.find(x=>x.id===studentId);if(s)return profile(g,s);studentId=null}
 const rows=g.students.map(s=>{const m=avg(g,s,'all'),p=g.profiles[s.id]||{};return '<div class="suite-student"><button data-suite-action="open-student" data-id="'+s.id+'">'+safe(s.name)+'<small>'+(p.support?'Seguimiento registrado':p.notes?'Con observaciones':'Sin observaciones')+'</small></button><div style="text-align:right"><b>'+fmt(m)+'</b><small>'+(m==null?'Sin notas':m<5?'Revisar progreso':'Media actual')+'</small></div></div>'}).join('');
 return head('Alumnado','Fichas individuales y seguimiento de cada estudiante')+'<section class="suite-panel"><h3>Lista de clase · '+g.students.length+' estudiantes</h3>'+(rows||'<div class="suite-empty">Añade alumnado desde Ajustes para crear sus fichas.</div>')+'</section>';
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
function renderView(g){prep(g);let body=view==='alumnos'?students(g):view==='plan'?planner(g):view==='diario'?diary(g):view==='horario'?timetable(g):view==='recursos'?resources(g):reports(g);byId('app').innerHTML=shell(g,body)}
function decorate(){const app=byId('app');if(!app)return;const g=G();if(g){prep(g);const n=app.querySelector('nav');if(n&&!n.dataset.suite){n.dataset.suite='1';n.insertAdjacentHTML('afterend',tabs());n.remove()}}else{const hero=app.querySelector('.hero');if(hero&&!app.querySelector('[data-suite-action="global-planner"]'))hero.insertAdjacentHTML('beforeend','<div class="suite-actions" style="margin:12px 0 18px">'+btn('Planificador docente','global-planner')+btn('Horario de grupo','global-timetable')+'</div>')}}
function saveG(g){save();if(!CLOUD.ready)accountStatus('Guardado en este dispositivo.')}
function csv(name,rows){const data=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n'),blob=new Blob(['\ufeff'+data],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function action(a,el){
 let g=G(),id=el.dataset.id;if(g)prep(g);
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
 if(a==='add-resource'){const title=valIn('r-title'),url=valIn('r-url');if(!title||!url){accountStatus('Indica el nombre y el enlace.');return}try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw 0}catch(e){accountStatus('Introduce una URL http o https válida.');return}g.resources.push({id:uid(),title,url,type:valIn('r-type'),notes:valIn('r-notes')});saveG(g);renderView(g);return}
 if(a==='delete-resource'){g.resources=g.resources.filter(x=>x.id!==id);saveG(g);renderView(g);return}
 if(a==='export-report'){csv('DOCENTIA-informe-'+g.name.replace(/[^a-z0-9]+/gi,'-')+'.csv',[['Alumno/a','Media','Faltas','Retrasos','Aspectos a reforzar'],...g.students.map(s=>[s.name,avg(g,s,'all'),Object.values(g.att).filter(d=>d[s.id]==='F').length,Object.values(g.att).filter(d=>d[s.id]==='R').length,(g.profiles[s.id]||{}).support||''])]);return}
 if(a==='global-planner'||a==='global-timetable'){const first=S.groups[0];if(!first){accountStatus('Crea un grupo antes de empezar.');return}S.v=first.id;view=a==='global-planner'?'plan':'horario';renderView(first);return}
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-suite-tab]');if(t){e.preventDefault();e.stopImmediatePropagation();const g=G();studentId=null;journalDate='';if(['res','notas','rub','asist','plano','aj'].includes(t.dataset.suiteTab)){S.tab=t.dataset.suiteTab;window.render();return}view=t.dataset.suiteTab;renderView(g);return}const a=e.target.closest('[data-suite-action]');if(a){e.preventDefault();e.stopImmediatePropagation();action(a.dataset.suiteAction,a)}},true);
document.addEventListener('change',e=>{if(e.target.id==='j-date'){journalDate=e.target.value;const g=G();renderView(g)}});
const observer=new MutationObserver(()=>{if(!view)decorate()});observer.observe(byId('app'),{childList:true});
const originalRender=render;window.render=function(){view=null;studentId=null;journalDate='';originalRender();decorate()};
setTimeout(decorate,0);
})();
