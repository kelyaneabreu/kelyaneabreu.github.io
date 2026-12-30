{
document.getElementById('subDisc').innerHTML=linksMenu();
const TITULO=document.title;
const CV={formacao:'Formação acadêmica',orientacoes:'Orientações',bancas:'Bancas',projetos:'Projetos',publicacoes:'Publicações',pesquisa:'Pesquisa','pesquisa-mtsk':'Conhecimento especializado do professor (MTSK)','pesquisa-historia':'História da Matemática','pesquisa-variedades':'Variedades abelianas'};
let D=null;const dOk=fetch(R+'dados/curriculo.json').then(r=>r.json()).then(j=>{D=j;}).catch(()=>{});
const views=['home','cv','sobre'];
const marcar=r=>{for(const a of document.querySelectorAll('#mainnav a'))a.dataset.r===r?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')};
function show(){
 if(irParaDisciplina())return;
 const h=location.hash.slice(1);
 let v='home';
 if(CV[h]){v='cv';renderCV(h);document.title=CV[h]+' – Profa. Kelyane';}
 else if(h==='sobre'){v='sobre';document.getElementById('sobreHead').innerHTML=ph({t:'Sobre a professora',tag:'Perfil e contato'});document.title='Sobre – Profa. Kelyane';}
 else document.title=h==='disciplinas'?'Disciplinas – Profa. Kelyane':TITULO;
 for(const x of views)document.getElementById('view-'+x).hidden=x!==v;
 marcar(h);navSet(false);
 if(h==='disciplinas')document.getElementById('disciplinas').scrollIntoView({behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});
}
/* página de disciplina: o conteúdo já vem no HTML; só é refeito se disciplinas.js tiver mudado depois */
/* a seção de listas vem recolhida: abre quando alguém chega por #listas */
const abrirListas=h=>{if(h==='#listas')document.getElementById('lists').open=true};
function showDisciplina(){
 const el=document.getElementById('view-course'),t=document.createElement('template');
 t.innerHTML=course(PAGINA);
 if(t.innerHTML.trim()!==el.innerHTML.trim()){el.replaceChildren(t.content);const s=location.hash&&document.getElementById(location.hash.slice(1));if(s)s.scrollIntoView({behavior:'instant'});}
 marcar(PAGINA);bind();abrirListas(location.hash);window.addEventListener('hashchange',()=>abrirListas(location.hash));
 for(const a of el.querySelectorAll('.pbtns a[href^="#"]'))a.addEventListener('click',e=>{e.preventDefault();history.pushState(null,'',a.hash);abrirListas(a.hash);document.getElementById(a.hash.slice(1)).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
}
const navBtn=document.getElementById('navBtn'),side=document.getElementById('side');
const navSet=o=>{side.classList.toggle('open',o);navBtn.setAttribute('aria-expanded',o)};
for(const b of document.querySelectorAll('.abre'))b.addEventListener('click',()=>{const o=b.parentElement.classList.toggle('aberto');b.setAttribute('aria-expanded',o)});
navBtn.addEventListener('click',()=>navSet(!side.classList.contains('open')));
const nrm=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const me=t=>esc(t).replace(/(ABREU, K(?:ELYANE)?\.?(?: ?B\.)?)/g,'<b>$1</b>');
const pdfBtn=(u,txt)=>u?`<a class="chip pri" href="${esc(u)}" target="_blank" rel="noopener">${txt||'PDF'}</a>`:'';
const doiBtn=d=>d?`<a class="chip" href="https://doi.org/${esc(d)}" target="_blank" rel="noopener">DOI</a>`:'';
const byYear=(arr,f)=>{const g={};for(const x of arr)(g[x.ano]??=[]).push(x);return Object.keys(g).sort((a,b)=>b-a).map(y=>`<h3 class="yr">${y}</h3>`+g[y].map(f).join('')).join('')};
const head=(t,p,nums)=>ph({t,tag:'Currículo acadêmico',d:p,chips:nums?nums.map(([n,l])=>`<b>${n}</b> ${l}`):null})+'<div class="pf ib">';
const sit=s=>`<span class="tagx${/execu|andamento/i.test(s)?' on':''}">${esc(s)}</span>`;
function renderCV(k){
 const el=document.getElementById('view-cv');
 if(!D){el.innerHTML='<section class="band"><div class="wrap"><p class="note">Carregando…</p></div></section>';dOk.then(()=>{if(location.hash.slice(1)===k)el.innerHTML=D?PG[k]()+'</div>':'<section class="band"><div class="wrap"><p class="note">Não foi possível carregar os dados.</p></div></section>';bindCV(k);});return;}
 el.innerHTML=PG[k]()+'</div>';bindCV(k);
}

const RS={
 mtsk:{t:'Conhecimento especializado do professor (MTSK)',menu:'Conhecimento do professor (MTSK)',cor:'#1f6f5c',fig:'',figcap:'',sigla:'MTSK',curto:'Formação de professores que ensinam Matemática, no PROFMAT',
  d:'Pesquisa sobre o conhecimento que o professor mobiliza ao ensinar Matemática, com o modelo MTSK, e sobre a formação continuada de professores.',
  texto:['Investigo o conhecimento especializado do professor que ensina Matemática a partir do modelo MTSK (<i>Mathematics Teacher’s Specialised Knowledge</i>), proposto por pesquisadores da Universidade de Huelva, na Espanha. O modelo organiza esse conhecimento em dois domínios, o conhecimento matemático (MK) e o conhecimento didático do conteúdo (PCK), e coloca as crenças do professor sobre a Matemática e sobre o seu ensino e aprendizagem no centro.','No PROFMAT, uso o MTSK para planejar e analisar tarefas e oficinas de formação continuada com professores que ensinam Matemática, sobretudo nos anos iniciais do Ensino Fundamental e no âmbito do pensamento algébrico.'],
  extra:`<div class="sec"><h2>Os subdomínios do modelo</h2><div class="rgrid"><div><h3>Conhecimento matemático (MK)</h3><ul><li><b>KoT</b> – conhecimento dos tópicos</li><li><b>KSM</b> – conhecimento da estrutura da Matemática</li><li><b>KPM</b> – conhecimento da prática matemática</li></ul></div><div><h3>Conhecimento didático do conteúdo (PCK)</h3><ul><li><b>KMT</b> – conhecimento do ensino de Matemática</li><li><b>KFLM</b> – conhecimento das características da aprendizagem de Matemática</li><li><b>KMLS</b> – conhecimento dos parâmetros de aprendizagem de Matemática</li></ul></div></div><p class="note">Referência: CARRILLO-YAÑEZ, J. et al. The mathematics teacher’s specialised knowledge (MTSK) model. <i>Research in Mathematics Education</i>, v. 20, n. 3, p. 236–253, 2018.</p></div>`,
  pub:/conhecimento especializado|pensamento algébrico|formação continuada|formação docente/i, proj:/conhecimento especializado|formação continuada/i, ori:/conhecimento especializado|pensamento algébrico/i, apr:null},
 historia:{t:'História da Matemática',menu:'História da Matemática',cor:'#8a4b14',simb:'historia',fig:'img/pesq_historia.svg',figcap:'Funções nos livros didáticos, antes e durante a Matemática Moderna',curto:'Livros didáticos e o conceito de função no Brasil',
  d:'Pesquisa sobre a história do ensino de Matemática no Brasil, com foco nos livros didáticos e no conceito de função.',
  texto:['Estudo a história do ensino de Matemática no Brasil a partir dos livros didáticos, observando como os conceitos foram apresentados aos estudantes ao longo do tempo. O foco tem sido o conceito de função, no período anterior ao Movimento da Matemática Moderna e durante ele.','A linha começou no meu trabalho de conclusão da licenciatura, na UFPB, sob orientação do professor Eduardo Gonçalves dos Santos, com quem sigo em parceria, e continua em projetos de pesquisa e em orientações na UFERSA.'],
  extra:'',
  pub:/livros didáticos|Matemática Moderna|histór/i, proj:/livros didáticos|Matemática Moderna/i, ori:/histór/i, form:/Licenciatura/, apr:null},
 variedades:{t:'Variedades abelianas',menu:'Variedades abelianas',cor:'#3b4f8f',simb:'variedades',fig:'img/pesq_variedades.svg',figcap:'Um toro complexo como quociente de ℂ por um reticulado',curto:'Geometria Algébrica: mapas de Abel-Prym e jacobianas',
  d:'Geometria Algébrica: variedades abelianas complexas, jacobianas de curvas e mapas de Abel-Prym.',
  texto:['Variedades abelianas complexas são toros complexos que podem ser mergulhados em um espaço projetivo. O exemplo central é a jacobiana de uma curva algébrica, que guarda boa parte da geometria da curva.','Na tese de doutorado, defendida na UFF em 2019 sob orientação da professora Juliana Coelho, estudei mapas de Abel-Prym generalizados, que levam uma curva em subvariedades abelianas da sua jacobiana associadas a componentes isotípicas. Hoje coordeno o projeto de pesquisa “Introdução a variedades abelianas” na UFERSA.'],
  extra:`<div class="sec"><h2>Notas e minicurso</h2><div class="item"><div><div class="t">Introdução às variedades abelianas complexas</div><div class="m">Notas e minicurso na UFF (fevereiro de 2025), com Juliana Coelho · versões, programa e aulas na página da professora Juliana</div></div><div class="acts"><a class="chip pri" href="https://sites.google.com/site/julianacoelhouff/pesquisa/variedades-abelianas-complexas" target="_blank" rel="noopener">Abrir página</a></div></div></div>`,
  pub:/Abel-Prym|Bézout/i, proj:/variedades abelianas|Seminários de Álgebra/i, ori:null, form:/Dout/, apr:/Abel-Prym|Bézout/i}
};
const R_pub=x=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m">${me(x.autores)} · <i>${esc(x.veiculo)}</i>${x.det?', '+esc(x.det):''} · ${x.ano}</div></div><div class="acts">${pdfBtn(x.pdf)}${doiBtn(x.doi)}</div></div>`;
function rPage(id){const r=RS[id],P=D.publicacoes,Pj=D.projetos,O=D.orientacoes;
 const pubs=[...P.artigos,...P.capitulos,...P.resumos].filter(x=>r.pub.test(x.titulo));
 const aprs=r.apr?P.apresentacoes.filter(x=>r.apr.test(x.titulo)):[];
 const projs=[...Pj.pesquisa_coordena.map(x=>[x,'Coordenadora']),...Pj.pesquisa_participa.map(x=>[x,x.funcao||'Colaboradora']),...Pj.extensao_coordena.map(x=>[x,'Coordenadora']),...Pj.extensao_participa.map(x=>[x,'Colaboradora'])].filter(([x])=>r.proj.test(x.titulo));
 const oris=r.ori?[...O.mestrado.map(x=>[x,'Mestrado (PROFMAT)']),...O.graduacao.map(x=>[x,'Graduação'])].filter(([x])=>r.ori.test(x.titulo||'')):[];
 const form=r.form?D.formacao.filter(f=>r.form.test(f.nivel)):[];
 const sec=(t,h)=>h?`<div class="sec"><h2>${t}</h2>${h}</div>`:'';
 return ph({t:r.t,tag:'Pesquisa',cor:r.cor,fig:r.fig,figcap:r.figcap,d:esc(r.d),chips:[pubs.length&&`<b>${pubs.length}</b> publicaç${pubs.length>1?'ões':'ão'}`,projs.length&&`<b>${projs.length}</b> projeto${projs.length>1?'s':''}`,oris.length&&`<b>${oris.length}</b> orientaç${oris.length>1?'ões':'ão'}`].filter(Boolean)})+`<div class="pf ib"><section class="band cv" style="--c:${r.cor}"><div class="wrap">
 <div class="sec rtext">${r.texto.map(t=>`<p>${t}</p>`).join('')}</div>${r.extra}
 ${sec('Formação',form.map(f=>`<div class="item"><div><div class="t">${esc(f.titulo)}</div><div class="m">${esc(f.nivel)} · ${esc(f.inst)} · orientação de ${esc(f.orientador)}${f.data?' · '+esc(f.data):''}</div></div><div class="acts">${pdfBtn(f.pdf,/Dout/.test(f.nivel)?'Tese':'TCC')}</div></div>`).join(''))}
 ${sec('Publicações',pubs.map(R_pub).join(''))}
 ${sec('Apresentações',aprs.map(x=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m">${x.com?'Com '+esc(x.com)+' · ':''}${esc(x.evento)} · ${x.ano}</div></div></div>`).join(''))}
 ${sec('Projetos',projs.map(([x,f])=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m"><span class="tagx">${esc(f)}</span>${esc(x.sit||'')}${x.coord&&f!=='Coordenadora'?' · coordenação: '+esc(x.coord):''}</div></div></div>`).join(''))}
 ${sec('Orientações',oris.map(([x,n])=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m"><b>${esc(x.aluno)}</b> · ${n} · ${x.ano}</div></div></div>`).join(''))}
 <p class="note"><a href="#pesquisa">← Todas as linhas de pesquisa</a> · <a href="#publicacoes">Lista completa de publicações</a></p>
 </div></section>`;}
const rCards=()=>Object.entries(RS).map(([k,r])=>`<div class="drow" style="--c:${r.cor}"><a class="th" href="#pesquisa-${k}" aria-hidden="true" tabindex="-1">${r.simb?`<img src="img/simbolos/${r.simb}.svg" alt="" width="64" height="64">`:`<span class="sig">${r.sigla}</span>`}</a><div><h3><a href="#pesquisa-${k}">${esc(r.t)}</a></h3><p>${esc(r.curto)}</p></div><div class="lk"><a href="#pesquisa-${k}">Ver</a></div></div>`).join('');
if(!PAGINA){document.getElementById('dlist').innerHTML=linhasDisc();document.getElementById('rlist').innerHTML=rCards();}
const PG={
 pesquisa:()=>head('Pesquisa','Três linhas de pesquisa: a formação de professores que ensinam Matemática, a História da Matemática e do seu ensino, e a Geometria Algébrica.').replace('Currículo acadêmico','Pesquisa')+`<section class="band cv"><div class="wrap"><div class="dlist">${rCards()}</div><p class="note"><a href="#publicacoes">Lista completa de publicações</a> · <a href="#projetos">Projetos</a></p></div></section>`,
 'pesquisa-mtsk':()=>rPage('mtsk'),
 'pesquisa-historia':()=>rPage('historia'),
 'pesquisa-variedades':()=>rPage('variedades'),
 formacao:()=>head('Formação acadêmica','Graduação, mestrado e doutorado em Matemática, com os trabalhos completos para download.')+`<section class="band cv"><div class="wrap"><ol class="tl">${D.formacao.map(f=>`<li><div class="per">${esc(f.periodo)}${f.data?' · defesa em '+esc(f.data):''}</div><h2>${esc(f.nivel)}</h2><div class="m">${esc(f.inst)}</div><p class="ttl">${esc(f.titulo)}</p><div class="m">Orientação: <b>${esc(f.orientador)}</b>${f.area?' · Área: '+esc(f.area):''}${f.bolsa?' · Bolsista '+esc(f.bolsa):''}</div><div class="acts">${pdfBtn(f.pdf,(/Dout/.test(f.nivel)?'Tese':/Mest/.test(f.nivel)?'Dissertação':'TCC')+` (PDF${f.paginas?', '+f.paginas+' p.':''})`)}</div></li>`).join('')}</ol></div></section>`,
 orientacoes:()=>{const o=D.orientacoes,and=(o.mestrado_andamento||[]).length+(o.graduacao_andamento||[]).length;
  const row=x=>`<div class="item num" data-q="${esc(nrm(x.aluno+' '+(x.titulo||'')+' '+x.curso))}"><div><div class="t">${esc(x.titulo||'Dissertação em andamento')}</div><div class="m"><b>${esc(x.aluno)}</b> · ${esc(x.curso)}${x.inicio?' · ingresso em '+x.inicio:''}</div></div></div>`;
  return head('Orientações','Dissertações do PROFMAT e trabalhos de conclusão de curso de graduação.',[[o.mestrado.length,'dissertações concluídas'],[o.graduacao.length,'TCCs concluídos'],[and,'em andamento']])+`<section class="band cv"><div class="wrap">
  <div class="sec"><h2>Em andamento</h2>${(o.mestrado_andamento||[]).length?`<div class="numl"><h3 class="yr">Mestrado (PROFMAT)</h3>${o.mestrado_andamento.map(row).join('')}</div>`:''}${(o.graduacao_andamento||[]).length?`<div class="numl"><h3 class="yr">Graduação</h3>${o.graduacao_andamento.map(row).join('')}</div>`:''}</div>
  <div class="sec"><h2>Concluídas</h2><input class="cvsearch" id="cvq" type="search" placeholder="Buscar por aluno ou tema" aria-label="Buscar orientações"><div id="cvl"><div class="numl"><h3 class="yr">Dissertações de mestrado (PROFMAT)</h3>${o.mestrado.map(x=>row(x).replace('</b> ·',`</b> · ${x.ano} ·`)).join('')}</div><div class="numl"><h3 class="yr">Trabalhos de conclusão de curso</h3>${o.graduacao.map(x=>row(x).replace('</b> ·',`</b> · ${x.ano} ·`)).join('')}</div></div><p class="note" id="cvn" hidden>Nada encontrado.</p></div></div></section>`;},
 bancas:()=>{const B=D.bancas,tipos=['Mestrado','Especialização','Graduação','Concurso público'];
  return head('Bancas','Participação em bancas de defesa de trabalhos de conclusão e de concursos públicos.',tipos.map(t=>[B.filter(b=>b.tipo===t).length,t==='Concurso público'?'concursos':t==='Mestrado'?'de mestrado':t==='Graduação'?'de graduação':'de especialização']))+`<section class="band cv"><div class="wrap">
  <div class="chips" role="group" aria-label="Filtrar por tipo"><button type="button" data-t="" aria-pressed="true">Todas (${B.length})</button>${tipos.map(t=>`<button type="button" data-t="${t}" aria-pressed="false">${t}</button>`).join('')}</div>
  <input class="cvsearch" id="cvq" type="search" placeholder="Buscar por candidato ou tema" aria-label="Buscar bancas">
  <div id="cvl" class="numl">${byYear(B,b=>`<div class="item num" data-t="${esc(b.tipo)}" data-q="${esc(nrm((b.aluno||'')+' '+b.titulo+' '+b.inst))}"><div><div class="t">${esc(b.titulo)}</div><div class="m"><span class="tagx">${esc(b.tipo)}</span>${b.aluno?'<b>'+esc(b.aluno)+'</b> · ':''}${esc(b.inst)}</div></div></div>`)}</div><p class="note" id="cvn" hidden>Nada encontrado.</p></div></section>`;},
 projetos:()=>{const P=D.projetos;
  const card=(x,role,c)=>`<article class="pcard" style="--c:${c}"><div>${role?`<span class="tagx role">${esc(role)}</span>`:''}${sit(x.sit)}</div><div class="t">${esc(x.titulo)}</div><div class="m">${x.coord?'Coordenação: '+esc(x.coord)+' · ':''}${x.anos?esc(x.anos)+' · ':x.ano?x.ano+' · ':''}${x.tipo?esc(x.tipo)+' · ':''}${esc(x.cod||'SIGAA')}</div>${x.atividades?`<details><summary>${x.atividades.length} atividades</summary><ul>${x.atividades.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></details>`:''}</article>`;
  const grp=(t,arr,c)=>`<div class="sec"><h2>${t}</h2><div class="pcards">${arr.join('')}</div></div>`;
  const pesq=[...P.pesquisa_coordena.map(x=>card(x,'Coordenadora','#7a4a2a')),...P.pesquisa_participa.map(x=>card(x,x.funcao||'Colaboradora','#7a4a2a'))];
  const ext=[...P.extensao_coordena.map(x=>card(x,'Coordenadora','#008060')),...P.extensao_participa.map(x=>card(x,'Colaboradora','#008060'))];
  const ens=[...P.ensino_monitoria_coordena.map(x=>card({...x,titulo:'Monitoria – '+x.titulo,cod:'Projeto de monitoria'},'Coordenadora','#d66e00')),...P.ensino_acoes_coordena.map(x=>card(x,'Coordenadora','#d66e00'))];
  const ativos=[...P.pesquisa_coordena,...P.pesquisa_participa,...P.extensao_coordena,...P.extensao_participa,...P.ensino_monitoria_coordena].filter(x=>/execu/i.test(x.sit)).length;
  return head('Projetos','Projetos de pesquisa, extensão e ensino registrados no SIGAA da UFERSA.',[[pesq.length,'de pesquisa'],[ext.length,'de extensão'],[ens.length,'de ensino'],[ativos,'em execução']])+`<section class="band cv"><div class="wrap">${grp('Pesquisa',pesq)}${grp('Extensão',ext)}${grp('Ensino',ens)}</div></section>`;},
 publicacoes:()=>{const P=D.publicacoes;
  const pub=x=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m">${me(x.autores)} · <i>${esc(x.veiculo)}</i>${x.det?', '+esc(x.det):''} · ${x.ano}</div></div><div class="acts">${pdfBtn(x.pdf)}${doiBtn(x.doi)}</div></div>`;
  return head('Publicações','Artigos, capítulos de livro e trabalhos em eventos. Os PDFs disponíveis são de acesso aberto.',[[P.artigos.length,'artigos'],[P.capitulos.length,'capítulos'],[P.resumos.length+P.apresentacoes.length,'trabalhos em eventos']])+`<section class="band cv"><div class="wrap">
  <div class="sec"><h2>Artigos em periódicos</h2>${P.artigos.map(pub).join('')}</div>
  <div class="sec"><h2>Capítulos de livro</h2>${P.capitulos.map(pub).join('')}</div>
  <div class="sec"><h2>Resumos em anais de eventos</h2>${P.resumos.map(pub).join('')}</div>
  <div class="sec"><h2>Apresentações de trabalho</h2>${P.apresentacoes.map(x=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m">${x.com?'Com '+esc(x.com)+' · ':''}${esc(x.evento)} · ${x.ano}</div></div></div>`).join('')}</div>
  <div class="sec"><h2>Organização de eventos</h2>${P.organizacao.map(x=>`<div class="item"><div><div class="t">${esc(x.titulo)}</div><div class="m">${x.ano}</div></div></div>`).join('')}</div>
  <p class="note">Lista completa no <a href="${esc(D.links.lattes)}">Currículo Lattes</a>.</p></div></section>`;}
};
function bindCV(k){
 const el=document.getElementById('view-cv'),q=el.querySelector('#cvq');if(!q)return;let tipo='';
 const run=()=>{const t=nrm(q.value.trim());let n=0;
  for(const it of el.querySelectorAll('#cvl .item')){const ok=(!t||it.dataset.q.includes(t))&&(!tipo||it.dataset.t===tipo);it.hidden=!ok;n+=ok;}
  for(const h3 of el.querySelectorAll('#cvl h3')){let s=h3.nextElementSibling,vis=false;while(s&&s.tagName!=='H3'){if(!s.hidden)vis=true;s=s.nextElementSibling;}h3.hidden=!vis;}
  el.querySelector('#cvn').hidden=n>0;};
 q.addEventListener('input',run);
 for(const b of el.querySelectorAll('.chips button'))b.addEventListener('click',()=>{tipo=b.dataset.t;for(const x of el.querySelectorAll('.chips button'))x.setAttribute('aria-pressed',x===b);run();});
}
function bind(){
 const el=document.getElementById('view-course');
 const todas=el.querySelector('#abrirTodas');
 todas.addEventListener('click',()=>{const o=todas.getAttribute('aria-pressed')!=='true';todas.setAttribute('aria-pressed',o);todas.textContent=o?'Fechar todas':'Abrir todas';for(const u of el.querySelectorAll('[data-unit]'))u.open=o;});
 const q=el.querySelector('#q'),qn=el.querySelector('#qn');
 q.addEventListener('input',()=>{
  const t=q.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');let n=0;
  for(const u of el.querySelectorAll('[data-unit]')){let vis=0;for(const r of u.querySelectorAll('.row')){const ok=!t||r.dataset.q.normalize('NFD').replace(/[̀-ͯ]/g,'').includes(t);r.hidden=!ok;vis+=ok;}u.hidden=!vis;u.open=t?vis>0:todas.getAttribute('aria-pressed')==='true';n+=vis;}
  for(const r of el.querySelectorAll('#lists .row')){const ok=!t||r.dataset.q.normalize('NFD').replace(/[̀-ͯ]/g,'').includes(t);r.hidden=!ok;}
  {const l=el.querySelector('#lists'),v=[...l.querySelectorAll('.row')].some(r=>!r.hidden);l.open=!!t&&v;}el.querySelector('#none').hidden=n>0;qn.textContent=t?`${n} aula${n===1?'':'s'}`:'';
 });
}
const SITE='https://kelyaneabreu.github.io/'+(PAGINA?PAGINA+'/':'');
const toast=t=>{const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)};
document.getElementById('shareBtn').addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:document.title,url:SITE});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(SITE);toast('Link copiado: '+SITE)}catch(e){toast(SITE)}});
const qrDlg=document.getElementById('qrDlg');let qrDone=false;
document.getElementById('qrBtn').addEventListener('click',()=>{if(!qrDone&&window.QRCode){new QRCode(document.getElementById('qrbox'),{text:SITE,width:220,height:220,colorDark:'#3e2518',colorLight:'#ffffff'});qrDone=true}else if(!window.QRCode&&!qrDone){document.getElementById('qrbox').textContent='Não foi possível gerar o código agora.'}if(qrDlg.showModal)qrDlg.showModal();else qrDlg.setAttribute('open','')});
document.getElementById('qrClose').addEventListener('click',()=>qrDlg.close());
qrDlg.addEventListener('click',e=>{if(e.target===qrDlg)qrDlg.close()});
if(PAGINA)showDisciplina();else{window.addEventListener('hashchange',show);show();}
}
