// Gera a página de cada disciplina (calculo-1/index.html etc.), o sitemap.xml e
// os trechos prontos da página inicial, a partir de index.html e disciplinas.js.
// Uso, na pasta do site:  node gerar-paginas.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const RAIZ=path.dirname(fileURLToPath(import.meta.url));
const SITE='https://kelyaneabreu.github.io/';
const ler=f=>fs.readFileSync(path.join(RAIZ,f),'utf8');
const gravar=(f,t)=>{fs.mkdirSync(path.dirname(path.join(RAIZ,f)),{recursive:true});fs.writeFileSync(path.join(RAIZ,f),t);console.log('gerado',f);};
const entre=(html,marca,novo)=>{
 const a=`<!--${marca}-->`,b=`<!--/${marca}-->`,i=html.indexOf(a),j=html.indexOf(b);
 if(i<0||j<i)throw new Error(`index.html: não achei ${a} … ${b}`);
 return html.slice(0,i+a.length)+novo+html.slice(j);
};
const D=vm.runInNewContext(ler('disciplinas.js')+';({C,sorted,esc,course,linksMenu,linhasDisc,raiz:r=>{R=r}})');

// página inicial: menu e lista de disciplinas já prontos no HTML
let inicio=ler('index.html').replace(/\r\n/g,'\n');
D.raiz('');
inicio=entre(inicio,'menu',D.linksMenu());
inicio=entre(inicio,'lista',D.linhasDisc());
gravar('index.html',inicio);

// uma página por disciplina
D.raiz('../');
for(const [k,c] of D.sorted){
 const url=SITE+k+'/',titulo=`${c.nome}: notas de aula, slides e listas – Profa. Kelyane Abreu`;
 const desc=`${c.nome} (UFERSA): notas de aula em PDF, ${c.aulas.length} aulas em slides e ${c.listas.length} listas de exercícios com respostas. ${c.desc}`;
 const e=D.esc;
 let h=entre(inicio,'meta',`
<title>${e(titulo)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Profa. Kelyane Abreu">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${e(c.nome)} – notas, slides e listas">
<meta property="og:description" content="${e(c.desc)}">
<meta property="og:image" content="${SITE}img/previa/${k}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(c.nome)}, Profa. Kelyane Abreu">
<meta name="twitter:card" content="summary_large_image">
`);
 h=entre(h,'conteudo','\n@@CONTEUDO@@\n');
 h=h.replace('<html lang="pt-BR">',`<html lang="pt-BR" data-disciplina="${k}">`)
  .replace(/(href|src)="(#|\.\/|img\/|site\.|disciplinas\.js|favicon\.|apple-touch)/g,(m,a,b)=>`${a}="../${b==='./'?'':b}`);
 h=entre(h,'menu',D.linksMenu().replace(`data-r="${k}"`,`data-r="${k}" aria-current="page"`));
 h=h.replace('id="qrUrl">kelyaneabreu.github.io<',`id="qrUrl">kelyaneabreu.github.io/${k}<`);
 h=h.replace('@@CONTEUDO@@',()=>`<main id="view-course" class="view">${D.course(k)}</main>`);
 gravar(`${k}/index.html`,h);
}

gravar('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...D.sorted.map(([k])=>k+'/')].map(p=>`<url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`);
