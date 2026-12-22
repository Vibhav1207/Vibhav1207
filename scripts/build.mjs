import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root,'assets');
fs.mkdirSync(out,{recursive:true});
const username = 'Vibhav1207';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const write=(name,s)=>fs.writeFileSync(path.join(out,name+'.svg'),s);
const palette=['#301c20','#743127','#b74428','#fa6a26','#ffb43c'];
const defs = `<defs>
 <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb33c"/><stop offset=".4" stop-color="#ef4738"/><stop offset="1" stop-color="#ff792d"/></linearGradient>
 <linearGradient id="hot"><stop stop-color="#ffb938"/><stop offset=".55" stop-color="#ff8031"/><stop offset="1" stop-color="#fa453d"/></linearGradient>
 <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#251619"/><stop offset=".42" stop-color="#141014"/><stop offset="1" stop-color="#211414"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#fa4c29" stop-opacity=".22"/><stop offset="1" stop-color="#fa4c29" stop-opacity="0"/></radialGradient>
 <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <style>text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}.mono{font-family:ui-monospace,Consolas,monospace}.muted{fill:#baaaa9}.title{fill:#fff4ef;font-weight:700}.accent{fill:#ff9b39}@media(prefers-reduced-motion:reduce){.pulse,.cursor,.wave{animation:none!important}}@keyframes blink{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}.cursor{animation:blink 1.4s step-end infinite}@keyframes pulse{50%{opacity:.55}}.pulse{animation:pulse 3s ease-in-out infinite}@keyframes flow{to{stroke-dashoffset:-120}}.wave{animation:flow 7s linear infinite}</style>
 </defs>`;
function svg(w,h,body,label){return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${defs}${body}</svg>`;}
const t=(x,y,s,size=17,opts='')=>`<text x="${x}" y="${y}" font-size="${size}" ${opts.includes('fill="') ? '' : 'fill="#fff4ef"'} ${opts}>${esc(s)}</text>`;
function panel(x,y,w,h){return `<rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" rx="18" fill="url(#panel)" stroke="url(#edge)" stroke-width="1.3"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="16" fill="none" stroke="#ff7840" stroke-opacity=".12"/><ellipse cx="${x+w-90}" cy="${y+h-12}" rx="95" ry="12" fill="url(#halo)"/>`;}
const line=(x,y,x2)=>`<path d="M${x} ${y}H${x2}" stroke="#774238" stroke-opacity=".6"/>`;
function heading(x,y,title,icon){return t(x,y,icon,23,'fill="#ff9b39"')+t(x+35,y,title,22,'font-weight="700"');}
const chip=(x,y,w,label)=>`<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="#391f20" stroke="#ad492e"/>`+t(x+w/2,y+19,label,13,'text-anchor="middle" fill="#ffd7bc" font-weight="600"');

let waves='';
for(let i=0;i<11;i++)waves+=`<path d="M-30 ${150+i*5} C140 ${230-i*7} 400 ${30+i*10} 640 ${140+i*5} S910 ${240-i*8} 1030 ${175+i*5}" fill="none" stroke="${i%2?'#ff9d36':'#e84635'}" stroke-opacity="${.08+i*.014}" stroke-width="1.1" stroke-dasharray="18 12" class="wave"/>`;
write('header',svg(1000,280,`<rect width="1000" height="280" rx="23" fill="#100d13"/>
<ellipse cx="865" cy="204" rx="260" ry="160" fill="url(#halo)"/>
${waves}
<g opacity=".98">
<path d="M695 229H969" stroke="#ff7433" stroke-width="2" stroke-opacity=".5"/>
<rect x="713" y="48" width="240" height="153" rx="12" fill="#130e15" stroke="url(#hot)" stroke-width="2"/>
<rect x="724" y="59" width="218" height="130" rx="6" fill="#20161b" stroke="#53302b"/>
<circle cx="738" cy="70" r="3" fill="#ff563a"/><circle cx="748" cy="70" r="3" fill="#ffaa39"/><circle cx="758" cy="70" r="3" fill="#74514b"/>
<path d="M794 110L774 128L794 146M867 110L887 128L867 146M842 103L818 153" stroke="url(#hot)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>
<path d="M713 201H953L978 222H685Z" fill="#2b1b20" stroke="#f4773e" stroke-width="1.5"/><path d="M685 222H978" stroke="#ffb23d" stroke-width="2"/>
<rect x="790" y="211" width="88" height="5" rx="2" fill="#6b3b32"/>
</g>
${t(38,49,'>_  vibhav@github:~$ whoami',16,'class="mono" fill="#ffab57"')}
<text x="36" y="118" font-size="61" font-weight="800" font-style="italic" fill="#fff7f0">Vibhav <tspan fill="url(#hot)">Patel</tspan></text>
${t(39,157,'Full Stack Web Developer',26,'font-weight="600"')}
${t(39,188,'Cloud & Infrastructure',20,'class="muted"')}
<rect x="39" y="210" width="4" height="29" rx="2" fill="#ff853b"/>
${t(52,230,'Building digital experiences.',18,'class="mono"')}
<rect x="364" y="214" width="10" height="20" rx="1" fill="#ffaf3c" class="cursor"/>
<path d="M0 278H1000" stroke="url(#hot)" stroke-width="3"/>`,'Vibhav Patel, Full Stack Web Developer — Cloud and Infrastructure'));

let body=panel(0,0,492,234)+panel(508,0,492,234);
body+=heading(23,37,'About me','◇')+line(23,50,470);
['I’m Vibhav, a Computer Science student','and full-stack web developer. I enjoy','designing clean interfaces and building','reliable applications, from idea to production.'].forEach((s,i)=>body+=t(24,85+i*29,s,18));
body+=chip(24,190,110,'Web design')+chip(142,190,112,'Engineering')+chip(262,190,101,'Deployment');
body+=heading(530,37,'Tech stack','▱')+line(530,50,976);
const rows=[['Frontend',['HTML','CSS','JavaScript']],['Backend',['Flask','REST APIs']],['Database',['PostgreSQL']],['Cloud & tools',['AWS','Linux','Nginx','Git']]];
rows.forEach(([label,items],i)=>{const y=63+i*41;body+=t(530,y+19,label,15,'font-weight="600" fill="#ffb183"');let x=655;items.forEach(item=>{const w=Math.max(54,item.length*7.6+20);body+=chip(x,y,w,item);x+=w+7;});});
body+=panel(0,250,1000,128)+heading(23,289,'Currently focused on','◎')+line(23,300,976);
const focus=[['Full-stack web apps',25],['System design',277],['Cloud & deployment',506],['DSA & problem solving',754]];
focus.forEach(([s,x])=>{body+=`<circle cx="${x+5}" cy="338" r="4.5" fill="#ff9b39" class="pulse"/>`+t(x+17,344,s,15);});
write('profile',svg(1000,378,body,'About me, technology stack and current focus'));

let project=panel(0,0,1000,178)+heading(22,37,'Selected work','↗')+line(22,50,978);
project+=t(24,83,'Techfest IIT Bombay — Hospitality Management System',23,'font-weight="700"')+t(24,112,'Production web platform for accommodation, room allocation, QR check-in and operations.',17,'class="muted"');
let px=24;for(const [label,w] of [['Flask',70],['PostgreSQL',104],['AWS',62],['Google Sheets',126],['Nginx',70],['Gunicorn',88]]){project+=chip(px,132,w,label);px+=w+8;}
project+=`<circle cx="903" cy="146" r="5" fill="#ff9b39" class="pulse"/>`+t(916,151,'Deployed',13,'fill="#ffc17a"');
write('work',svg(1000,178,project,'Selected work: Techfest IIT Bombay hospitality system'));

async function fetchGitHub(){
 const token=process.env.GITHUB_TOKEN;
 if(!token)throw new Error('Missing GITHUB_TOKEN');
 async function gql(query,variables){
  const response=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'ember-profile'},body:JSON.stringify({query,variables})});
  const json=await response.json();if(!response.ok||json.errors?.length)throw new Error('GitHub query failed: '+JSON.stringify(json.errors??response.status));return json.data;
 }
 const q=`query($login:String!,$after:String){user(login:$login){followers{totalCount} repositories(ownerAffiliations:OWNER,privacy:PUBLIC,first:100,after:$after){totalCount nodes{stargazerCount} pageInfo{hasNextPage endCursor}} contributionsCollection{totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
 let after=null, data, stars=0;
 do {const r=await gql(q,{login:username,after});if(!r.user)throw new Error('User not found');data=r.user;stars+=data.repositories.nodes.reduce((sum,r)=>sum+r.stargazerCount,0);after=data.repositories.pageInfo.hasNextPage?data.repositories.pageInfo.endCursor:null;}while(after);
 return {followers:data.followers.totalCount,repos:data.repositories.totalCount,stars,commits:data.contributionsCollection.totalCommitContributions,calendar:data.contributionsCollection.contributionCalendar,updated:new Date().toISOString().slice(0,10)};
}
function streak(weeks){const days=weeks.flatMap(w=>w.contributionDays).sort((a,b)=>a.date.localeCompare(b.date));let i=days.length-1,n=0;if(days[i]?.contributionCount===0)i--;for(;i>=0&&days[i].contributionCount>0;i--)n++;return n;}
let data=null;
if(!process.argv.includes('--offline')) data=await fetchGitHub();
const num=n=>n==null?'—':n.toLocaleString('en-US');
let metrics=panel(0,0,1000,108);
const items=[['☆','Stars',data?.stars],['▱','Public repositories',data?.repos],['♧','Followers',data?.followers],['⌘','Commits · past year',data?.commits]];
items.forEach(([icon,label,value],i)=>{const x=24+i*250;metrics+=t(x,47,icon,26,'fill="#ff9c39"')+t(x+42,48,num(value),30,'font-weight="750"')+t(x+42,77,label,14,'class="muted"');if(i<3)metrics+=`<path d="M${x+225} 25v58" stroke="#634039"/>`;});
write('metrics',svg(1000,108,metrics,'GitHub metrics: stars, public repositories, followers, commits'));

let activity=panel(0,0,1000,223)+heading(22,37,'Contribution activity','⌘')+line(22,50,978);
const weeks=data?.calendar.weeks||[];
const levels=['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE'];
for(let c=0;c<Math.max(53,weeks.length);c++){
 const week=weeks[c];for(let r=0;r<7;r++){
  const day=week?.contributionDays.find(d=>new Date(d.date+'T00:00:00Z').getUTCDay()===r);
  const fill=day?palette[Math.max(0,levels.indexOf(day.contributionLevel))]:'#25191b';
  activity+=`<rect x="${25+c*12.7}" y="${70+r*13}" width="10" height="10" rx="2" fill="${fill}"${day?'':' stroke="#3d2728" stroke-width=".5"'}>${day?'<title>'+esc(day.date+': '+day.contributionCount+' contributions')+'</title>':''}</rect>`;
 }
}
activity+=`<rect x="25" y="68" width="2" height="92" fill="#ffb43c" opacity=".6"><animate attributeName="x" values="25;694;25" dur="12s" repeatCount="indefinite"/></rect>`;
activity+=t(25,183,data?num(data.calendar.totalContributions)+' contributions in the past year':'Run the GitHub workflow to load your live contribution data.',data?15:14,'class="muted"');
activity+=t(25,206,data?'Updated '+data.updated+' · GitHub public contribution data':'GitHub Actions · refreshes every six hours.',12,'class="muted"');
activity+=`<path d="M720 65v142" stroke="#744238"/><circle cx="856" cy="116" r="43" stroke="#47252a" stroke-width="6" fill="none"/><circle cx="856" cy="116" r="43" stroke="url(#hot)" stroke-width="6" stroke-linecap="round" fill="none" stroke-dasharray="180 90" transform="rotate(-90 856 116)" class="pulse"/>`;
activity+=t(856,125,data?num(streak(weeks)):'—',32,'font-weight="800" text-anchor="middle"')+t(856,181,'Current streak',16,'font-weight="600" text-anchor="middle"')+t(856,201,'days',12,'class="muted" text-anchor="middle"');
write('activity',svg(1000,223,activity,'GitHub contribution heatmap and current streak'));
