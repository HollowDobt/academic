const themeButton=document.getElementById('theme');
const systemDark=matchMedia('(prefers-color-scheme: dark)');
const icons={
 system:'M7.5 2c-1.79 1.15-3 3.18-3 5.5s1.21 4.35 3.03 5.5C4.46 13 2 10.54 2 7.5A5.5 5.5 0 0 1 7.5 2m11.57 1.5 1.43 1.43L4.93 20.5 3.5 19.07zm-6.18 2.43L11.41 5 9.97 6l.42-1.7L9 3.24l1.75-.12.58-1.65L12 3.1l1.73.03-1.35 1.13zm-3.3 3.61-1.16-.73-1.12.78.34-1.32-1.09-.83 1.36-.09.45-1.29.51 1.27 1.36.03-1.05.87zM19 13.5a5.5 5.5 0 0 1-5.5 5.5c-1.22 0-2.35-.4-3.26-1.07l7.69-7.69c.67.91 1.07 2.04 1.07 3.26m-4.4 6.58 2.77-1.15-.24 3.35zm4.33-2.7 1.15-2.77 2.2 2.54zm1.15-4.96-1.14-2.78 3.34.24zM9.63 18.93l2.77 1.15-2.53 2.19z',
 dark:'m17.75 4.09-2.53 1.94.91 3.06-2.63-1.81-2.63 1.81.91-3.06-2.53-1.94L12.44 4l1.06-3 1.06 3zm3.5 6.91-1.64 1.25.59 1.98-1.7-1.17-1.7 1.17.59-1.98L15.75 11l2.06-.05L18.5 9l.69 1.95zm-2.28 4.95c.83-.08 1.72 1.1 1.19 1.85-.32.45-.66.87-1.08 1.27C15.17 23 8.84 23 4.94 19.07c-3.91-3.9-3.91-10.24 0-14.14.4-.4.82-.76 1.27-1.08.75-.53 1.93.36 1.85 1.19-.27 2.86.69 5.83 2.89 8.02a9.96 9.96 0 0 0 8.02 2.89m-1.64 2.02a12.08 12.08 0 0 1-7.8-3.47c-2.17-2.19-3.33-5-3.49-7.82-2.81 3.14-2.7 7.96.31 10.98 3.02 3.01 7.84 3.12 10.98.31',
 light:'m3.55 19.09 1.41 1.41 1.8-1.79-1.42-1.42M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6c0-3.32-2.69-6-6-6m8 7h3v-2h-3m-2.76 7.71 1.8 1.79 1.41-1.41-1.79-1.8M20.45 5l-1.41-1.4-1.8 1.79 1.42 1.42M13 1h-2v3h2M6.76 5.39 4.96 3.6 3.55 5l1.79 1.81zM1 13h3v-2H1m12 9h-2v3h2'
};
const labels={system:'Follow System',light:'Light Mode',dark:'Dark Mode'};
let themePref='system';
try{const saved=localStorage.getItem('hollow-theme');if(saved in icons)themePref=saved}catch{}
function updateTheme(){
 document.documentElement.dataset.preference=themePref;
 document.documentElement.dataset.theme=themePref==='system'?(systemDark.matches?'dark':'light'):themePref;
 document.getElementById('theme-path').setAttribute('d',icons[themePref]);
 themeButton.setAttribute('aria-label',labels[themePref]+' — switch theme');
 themeButton.title=labels[themePref];
 try{localStorage.setItem('hollow-theme',themePref)}catch{}
}
systemDark.addEventListener('change',()=>{if(themePref==='system')updateTheme()});
themeButton.addEventListener('click',()=>{themePref={system:'dark',dark:'light',light:'system'}[themePref];updateTheme()});
updateTheme();


// Structured academic content. All personal data lives in profile.js.
const profile = window.hollowProfile;
const byId = id => document.getElementById(id);
const make = (tag, className, value) => {
 const node = document.createElement(tag);
 if (className) node.className = className;
 if (value !== undefined && value !== null) node.textContent = value;
 return node;
};
// Only the configured Markdown parser supplies HTML; identity and dates stay text.
const makeInline = (tag, className, value) => {
 const node = make(tag, className);
 node.innerHTML = window.hollowMarkdown.renderInline(value);
 return node;
};
const makeDescription = (className, value, tag = 'div') => {
 const node = make(tag, ['markdown-body', className].filter(Boolean).join(' '));
 node.innerHTML = window.hollowMarkdown.render(value);
 return node;
};
const validItems = entries => Array.isArray(entries) ? entries.filter(e => e && typeof e.title === 'string' && e.title.trim()) : [];
const strings = values => Array.isArray(values) ? values.filter(x => typeof x === 'string' && x.trim()) : [];
const period = item => [item.start, item.end].filter(Boolean).join(' – ') || item.year || item.date || '';
function setSection(key, visible) {
 const section = byId(key);
 if (section) section.hidden = !visible;
 const nav = document.querySelector('.primary-nav a[href="#' + key + '"]');
 if (nav) nav.hidden = !visible;
}
function setIdentity(identity) {
 if (!identity) return;
 if (identity.displayName) {
  const name = byId('profile-name');
  name.textContent = identity.displayName;
  name.dataset.nameSize = identity.displayName.length > 28 ? 'extra' : identity.displayName.length > 18 ? 'long' : 'normal';
  document.title = identity.displayName + ' — Academic homepage';
  document.querySelector('meta[name="description"]').content = 'Academic homepage of ' + identity.displayName + '.';
 }
 const alias = byId('profile-alias');
 alias.textContent = identity.alias || '';
 alias.hidden = !identity.alias || identity.alias === identity.displayName;
 const affiliation = byId('profile-affiliation');
 if (Array.isArray(identity.affiliation)) {
  affiliation.replaceChildren(...strings(identity.affiliation).flatMap((line, i) =>
   i ? [make('br'), document.createTextNode(line)] : [document.createTextNode(line)]));
 }
 if (identity.portrait) {
  const portrait = byId('profile-portrait');
  portrait.src = identity.portrait;
  portrait.alt = identity.portrait.includes('placeholder') ? 'Profile photo placeholder' : (identity.displayName || 'Profile') + ' — portrait';
 }
 if (identity.copyrightName || identity.displayName)
  byId('site-footer').textContent = 'Copyright © ' + new Date().getFullYear() + ' ' + (identity.copyrightName || identity.displayName);
 if (identity.links) for (const anchor of document.querySelectorAll('[data-profile-link]')) {
  const key = anchor.dataset.profileLink, value = identity.links[key];
  anchor.hidden = !value;
  if (!value) anchor.removeAttribute('href');
  else anchor.href = key === 'email' && !value.startsWith('mailto:') ? 'mailto:' + value : value;
 }
}
function addLinks(parent, links, className = 'entry-links') {
 if (!Array.isArray(links)) return;
 const items = links.filter(l => l && typeof l.label === 'string' && l.label.trim() && typeof l.url === 'string' && l.url.trim());
 if (!items.length) return;
 const row = make('div', className);
 for (const item of items) {
  const link = make('a', '', item.label.trim());
  link.href = item.url.trim();
  row.append(link);
 }
 parent.append(row);
}
// Figures keep the complete image visible, including plots and engineering diagrams.
const figurePlaceholder = 'assets/research-placeholder.svg';
function researchFigure(source, alt, caption, inline = false) {
 const figure = make('figure', 'research-figure' + (inline ? ' inline-figure' : ''));
 const frame = make('div', 'research-figure-frame');
 const image = make('img');
 const placeholder = !source;
 image.src = source || figurePlaceholder;
 image.alt = placeholder ? 'Research image placeholder' : (alt || 'Research figure');
 image.loading = 'lazy';
 image.decoding = 'async';
 if (placeholder) frame.append(image);
 else {
  const link = make('a', 'figure-link');
  link.href = source;
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', 'View full-size image: ' + image.alt);
  link.append(image);
  frame.append(link);
  image.addEventListener('error', () => {
   link.replaceWith(image);
   image.src = figurePlaceholder;
   image.alt = 'Research image unavailable';
  }, { once: true });
 }
 figure.append(frame);
 if (caption) figure.append(makeInline('figcaption', '', caption));
 return figure;
}
function addBlocks(parent, blocks) {
 if (!Array.isArray(blocks)) return;
 for (const block of blocks) {
  if (typeof block === 'string' && block.trim()) parent.append(makeDescription('', block));
  else if (block?.image && typeof block.image === 'string') parent.append(researchFigure(block.image, block.alt, block.caption, true));
  else if (block?.heading) parent.append(makeInline('h4', '', block.heading));
  else if (Array.isArray(block?.items)) {
   const list = make('ul');
   for (const item of strings(block.items)) list.append(makeDescription('', item, 'li'));
   parent.append(list);
  }
 }
}
function addDetails(parent, item) {
 const blocks = typeof item.detail === 'string' ? [item.detail] : item.detail;
 if (!Array.isArray(blocks) || !blocks.length) return;
 const disclosure = make('details');
 disclosure.append(makeInline('summary', '', item.detailTitle || 'Details'));
 const body = make('div', 'expanded');
 addBlocks(body, blocks);
 disclosure.append(body);
 parent.append(disclosure);
}
function renderAbout(p) {
 const about = typeof p.about === 'string' ? [p.about] : p.about;
 if (Array.isArray(about)) byId('about-content').replaceChildren(...strings(about).map(t => makeDescription('', t)));
 if (Array.isArray(p.interests)) {
  const interests = p.interests.map(item => typeof item === 'string' ? { title: item } : item)
   .filter(item => item && typeof item.title === 'string' && item.title.trim());
  byId('interest-block').hidden = !interests.length;
  byId('interest-list').replaceChildren(...interests.map(item => {
   const row = make('li');
   if (!item.detail) {
    row.append(makeInline('span', 'interest-plain', item.title));
    return row;
   }
   const disclosure = make('details');
   disclosure.append(makeInline('summary', '', item.title), makeDescription('interest-detail', item.detail));
   row.append(disclosure);
   return row;
  }));
 }
}
function renderTimeline(key, entries) {
 if (!Array.isArray(entries)) return;
 const items = validItems(entries), list = byId(key + '-timeline');
 setSection(key, items.length);
 list.replaceChildren(...items.map(item => {
  const row = make('li', 'timeline-entry');
  row.append(make('div', 'timeline-date', period(item)));
  const content = make('div', 'timeline-content');
  content.append(makeInline('h3', '', item.title));
  const subtitle = item.subtitle;
  if (subtitle) content.append(makeInline('p', 'timeline-subtitle', subtitle));
  if (item.location) content.append(makeInline('p', 'timeline-location', item.location));
  if (item.advisor) content.append(makeInline('p', 'timeline-location', 'Advisor: ' + item.advisor));
  if (item.summary) content.append(makeDescription('timeline-description', item.summary));
  if (strings(item.details).length) {
   const details = make('ul', 'timeline-details');
   for (const detail of strings(item.details)) details.append(makeDescription('', detail, 'li'));
   content.append(details);
  }
  addLinks(content, item.links);
  row.append(content);
  return row;
 }));
}
function researchEntry(item) {
 const article = make('article', 'entry research-entry');
 const header = make('div', 'research-header');
 header.append(makeInline('h3', 'research-title', item.title));
 if (period(item)) header.append(make('span', 'year research-date', period(item)));
 const supervisor = typeof item.supervisor === 'string' ? item.supervisor.trim() : '';
 const place = typeof item.place === 'string' ? item.place.trim() : '';
 if (supervisor) header.append(makeInline('p', 'meta research-supervisor', 'Supervisor: ' + supervisor));
 if (place) header.append(makeInline('p', 'meta research-place', place));
 article.append(header);
 const withFigure = item.image !== false;
 const body = make('div', 'research-body' + (withFigure ? ' with-figure' : ''));
 if (withFigure) body.append(researchFigure(item.image, item.imageAlt || item.title, item.imageCaption));
 const content = make('div', 'entry-content');
 if (item.summary) content.append(makeDescription('', item.summary));
 if (strings(item.details).length) {
  const list = make('ul', 'entry-bullets');
  for (const detail of strings(item.details)) list.append(makeDescription('', detail, 'li'));
  content.append(list);
 }
 addLinks(content, item.links, 'entry-links research-links');
 body.append(content);
 article.append(body);
 return article;
}
function workEntry(item, publication = false) {
 const article = make('article', 'entry' + (item.image ? ' illustrated-entry' : ''));
 if (item.image) {
  const image = make('img', 'entry-image');
  image.src = item.image;
  image.alt = item.imageAlt || item.title;
  image.loading = 'lazy';
  article.append(image);
 }
 const content = make('div', 'entry-content');
 const titleRow = make('div', 'entry-header');
 titleRow.append(makeInline('h3', '', item.title));
 if (period(item)) titleRow.append(make('span', 'year', period(item)));
 content.append(titleRow);
 if (publication && item.authors) {
  content.append(makeInline('p', 'authors', Array.isArray(item.authors) ? item.authors.join(', ') : item.authors));
 }
 const meta = publication ? [item.venue, item.status] : [item.subtitle, item.status, item.location];
 if (meta.some(Boolean)) content.append(makeInline('p', 'meta', meta.filter(Boolean).join(' · ')));
 if (item.advisor) content.append(makeInline('p', 'meta', 'Advisor: ' + item.advisor));
 if (item.summary) content.append(makeDescription('', item.summary));
 if (strings(item.details).length) {
  const list = make('ul', 'entry-bullets');
  for (const detail of strings(item.details)) list.append(makeDescription('', detail, 'li'));
  content.append(list);
 }
 addLinks(content, item.links);
 addDetails(content, item);
 article.append(content);
 return article;
}
function renderWork(key, entries, publication = false) {
 if (!Array.isArray(entries)) return;
 const items = validItems(entries);
 setSection(key, items.length);
 byId(key + '-list').replaceChildren(...items.map(item => key === 'research' ? researchEntry(item) : workEntry(item, publication)));
}
function renderNews(entries) {
 if (!Array.isArray(entries)) return;
 const items = entries.filter(e => e && typeof e.text === 'string' && e.text.trim());
 setSection('news', items.length);
 byId('news-list').replaceChildren(...items.map(item => {
  const row = make('li', 'news-entry');
  row.append(make('span', 'news-date', item.date || ''));
  const content = makeDescription('news-content', item.text);
  addLinks(content, item.links);
  row.append(content);
  return row;
 }));
}
function renderActivities(p) {
 const groups = [['Talks & presentations', p.talks], ['Teaching & mentoring', p.teaching], ['Academic service', p.service]];
 const visible = groups.map(([name, items]) => [name, validItems(items)]).filter(([, items]) => items.length);
 setSection('activities', visible.length);
 byId('activities-content').replaceChildren(...visible.map(([name, items]) => {
  const group = make('div', 'activity-group');
  group.append(make('h3', '', name));
  for (const item of items) group.append(workEntry(item));
  return group;
 }));
}
// Demonstrative placeholders are replaced in full as soon as real records exist.
const sampleAwards = [
 { title: 'Example: Academic scholarship', issuer: 'Awarding institution',
   distinction: 'Scholarship level', start: 'Sep 2025', end: 'Jun 2026' },
 { title: 'Example: Competition award', issuer: 'Competition name',
   distinction: 'Prize', start: 'Nov 2025' }
];
function renderAwards(entries) {
 const items = validItems(entries);
 setSection('awards', true);
 byId('awards-list').replaceChildren(...(items.length ? items : sampleAwards).map(item => {
  const row = make('li', 'award-entry');
  const heading = make('div', 'award-heading');
  const primary = make('div', 'award-primary');
  primary.append(makeInline('span', 'award-title', item.title));
  const distinction = [item.subtitle, item.distinction].filter(Boolean).join(' · ');
  if (distinction) primary.append(makeInline('p', 'award-meta', distinction));
  heading.append(primary);
  const date = period(item) || item.awarded;
  const provenance = make('div', 'award-provenance');
  if (date) provenance.append(make('span', 'award-date', date));
  if (item.issuer) provenance.append(makeInline('p', 'award-meta award-issuer', item.issuer));
  if (item.awarded && item.awarded !== date)
   provenance.append(make('p', 'award-meta', 'Awarded ' + item.awarded));
  if (provenance.childElementCount) heading.append(provenance);
  row.append(heading);
  if (item.summary) row.append(makeDescription('award-description', item.summary));
  if (strings(item.details).length) {
   const list = make('ul', 'award-details');
   for (const detail of strings(item.details)) list.append(makeDescription('', detail, 'li'));
   row.append(list);
  }
  addLinks(row, item.links);
  return row;
 }));
}
if (profile) {
 setIdentity(profile.identity);
 renderAbout(profile);
 renderNews(profile.news);
 renderWork('publications', profile.publications, true);
 // Accept older configurations where projects and honors were separate arrays.
 renderWork('research', [...(profile.research || []), ...(profile.projects || [])]);
 for (const key of ['education', 'experience']) renderTimeline(key, profile[key]);
 renderAwards(profile.awards ?? profile.honors ?? []);
 renderActivities(profile);
}

const masthead=document.querySelector('.masthead');
const links=[...document.querySelectorAll('.primary-nav a:not([hidden])')];
const sections=links.map(a=>a.hash?document.querySelector(a.hash):null);
if(sections.length && sections.every(Boolean)){
let destination=null,settleTimer=0,scheduled=false;
function activate(section){
 links.forEach((a,i)=>{const active=sections[i]===section;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 const activeLink=links.find(a=>a.classList.contains('active'));
 const nav=activeLink?.parentElement;
 if(nav && nav.scrollWidth>nav.clientWidth){
  const ar=activeLink.getBoundingClientRect(),nr=nav.getBoundingClientRect();
  if(ar.left<nr.left)nav.scrollLeft-=nr.left-ar.left+6;
  else if(ar.right>nr.right)nav.scrollLeft+=ar.right-nr.right+6;
 }
}
function releaseDestination(){clearTimeout(settleTimer);destination=null}
function scheduleRelease(){clearTimeout(settleTimer);settleTimer=setTimeout(releaseDestination,180)}
function handleAnchor(){
 const target=sections.find(s=>'#'+s.id===location.hash);
 if(target){destination=target;activate(target);scheduleRelease()}
}
function updateReading(){
 scheduled=false;
 masthead.classList.toggle('scrolled',window.scrollY>0);
 if(destination){activate(destination);scheduleRelease();return}
 if(window.scrollY<=1){activate(sections[0]);return}
 const readingLine=Math.max(masthead.getBoundingClientRect().bottom+70,Math.min(260,window.innerHeight*.28));
 let current=sections[0];
 for(const section of sections)if(section.getBoundingClientRect().top<=readingLine)current=section;
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)current=sections[sections.length-1];
 activate(current);
}
function scheduleReading(){if(!scheduled){scheduled=true;requestAnimationFrame(updateReading)}}
links.forEach((a,i)=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 destination=sections[i];activate(destination);scheduleRelease();
}));
window.addEventListener('hashchange',handleAnchor);
window.addEventListener('scroll',scheduleReading,{passive:true});
window.addEventListener('resize',scheduleReading);
window.addEventListener('wheel',releaseDestination,{passive:true});
window.addEventListener('touchstart',releaseDestination,{passive:true});
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))releaseDestination()});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',scheduleReading));
handleAnchor();
updateReading();
}else{
 window.addEventListener('scroll',()=>masthead.classList.toggle('scrolled',window.scrollY>0),{passive:true});
}
