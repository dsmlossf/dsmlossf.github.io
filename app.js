'use strict';
const {editions,extras,organizers}=window.GNBG_CONTENT;
const records=new Map([...editions,...extras,...organizers].map(record=>[record.id,record]));
const grid=document.getElementById('edition-grid');
document.querySelector('.edition-count').textContent=String(editions.length).padStart(2,'0');
for(const entry of editions){
 const tile=document.createElement('button');tile.className='edition-tile';tile.dataset.open=entry.id;tile.dataset.category=entry.category;tile.style.setProperty('--tile-accent',entry.color);tile.setAttribute('aria-label',`${entry.name} ${entry.year}: read the competition overview`);
 const art=document.createElement('span');art.className='tile-art';
 const img=document.createElement('img');img.src=entry.image;img.alt='';img.loading='lazy';art.append(img);
 const meta=document.createElement('span');meta.className='tile-topline';
 const year=document.createElement('span');year.textContent=entry.year;
 const status=document.createElement('span');status.className='tile-status';status.textContent=entry.status;meta.append(year,status);
 const content=document.createElement('span');content.className='tile-content';
 const name=document.createElement('strong');name.textContent=entry.name;
 const title=document.createElement('span');title.className='tile-title';title.textContent=entry.title;
 const footer=document.createElement('span');footer.className='tile-footer';
 const tag=document.createElement('span');tag.textContent=entry.tag;
 const more=document.createElement('span');more.className='more-circle';more.setAttribute('aria-hidden','true');more.textContent='+';footer.append(tag,more);content.append(name,title,footer);tile.append(art,meta,content);grid.append(tile);
}
const organizerGrid=document.getElementById('organizer-grid');
for(const person of organizers){
 const tile=document.createElement('button');tile.className='organizer-tile';tile.dataset.open=person.id;tile.style.setProperty('--person-accent',person.color);tile.setAttribute('aria-label',person.name+': read the organizer profile');
 const portrait=document.createElement('span');portrait.className='organizer-photo';
 if(person.image){const img=document.createElement('img');img.src=person.image;img.alt='';img.loading='lazy';portrait.append(img);}else{portrait.classList.add('initials-portrait');const initials=document.createElement('span');initials.textContent=person.initials;portrait.append(initials);}
 const body=document.createElement('span');body.className='organizer-body';
 const role=document.createElement('span');role.className='organizer-role';role.textContent=person.tag;
 const name=document.createElement('strong');name.textContent=person.name;
 const affiliation=document.createElement('span');affiliation.className='organizer-affiliation';affiliation.textContent=person.affiliation;
 const scope=document.createElement('span');scope.className='organizer-scope';scope.textContent=person.scope;
 const more=document.createElement('span');more.className='organizer-more';more.textContent='View profile';
 body.append(role,name,affiliation,scope,more);tile.append(portrait,body);organizerGrid.append(tile);
}

const search=document.getElementById('search');let filter='all';
function filterEditions(){let visible=0;const query=search.value.trim().toLowerCase();for(const tile of grid.children){const entry=records.get(tile.dataset.open);const text=[entry.year,entry.name,entry.title,entry.description,entry.tag,entry.venue].join(' ').toLowerCase();tile.hidden=!(filter==='all'||filter===entry.category)||!text.includes(query);if(!tile.hidden)visible++;}document.getElementById('empty-state').hidden=visible!==0;document.getElementById('search-status').textContent=`Showing ${visible} of ${editions.length} competition editions.`;}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(other=>{other.classList.toggle('active',other===button);other.setAttribute('aria-pressed',String(other===button));});filterEditions();}));
search.addEventListener('input',filterEditions);
document.getElementById('reset-search').addEventListener('click',()=>{search.value='';document.querySelector('[data-filter="all"]').click();search.focus();});
const dialog=document.getElementById('overview');let opener=null;
function openOverview(id,trigger){const entry=records.get(id);if(!entry)return;opener=trigger||document.activeElement;dialog.style.setProperty('--dialog-accent',entry.color);dialog.className=entry.portrait?'portrait-dialog':entry.logo?'logo-dialog':'';document.getElementById('overview-title').textContent=entry.year?`${entry.name} · ${entry.year}`:entry.name;document.getElementById('overview-tag').textContent=entry.year?entry.venue+' · '+entry.tag:entry.tag;document.getElementById('overview-subtitle').textContent=entry.title;document.getElementById('overview-description').textContent=entry.description;
 const art=document.getElementById('overview-art');art.replaceChildren();if(entry.image){const img=document.createElement('img');img.src=entry.image;img.alt=entry.portrait?entry.name:entry.logo?entry.name+' logo':'';art.append(img);}else{const mark=document.createElement('span');mark.textContent=entry.initials||(id==='future'?'+':entry.name);mark.className='dialog-monogram';art.append(mark);}
 const facts=document.getElementById('overview-facts');facts.replaceChildren();for(const [label,value]of entry.facts||[]){const pair=document.createElement('div'),term=document.createElement('dt'),definition=document.createElement('dd');term.textContent=label;definition.textContent=value;pair.append(term,definition);facts.append(pair);}
 const features=document.getElementById('overview-features');features.replaceChildren();features.hidden=!entry.features?.length;for(const feature of entry.features||[]){const li=document.createElement('li');li.textContent=feature;features.append(li);}
 const links=document.getElementById('overview-links');links.replaceChildren();for(const [i,link]of entry.links.entries()){const anchor=document.createElement('a');anchor.className='button '+(i===0?'primary':'secondary');anchor.href=link.url;anchor.textContent=link.label;if(link.url.startsWith('https://')){anchor.target='_blank';anchor.rel='noopener noreferrer';}links.append(anchor);}document.getElementById('external-note').hidden=!entry.links.some(link=>link.url.startsWith('https://'));
 dialog.showModal();document.body.classList.add('modal-open');dialog.scrollTop=0;document.getElementById('close-dialog').focus();
}
document.addEventListener('click',event=>{const trigger=event.target.closest('[data-open]');if(trigger)openOverview(trigger.dataset.open,trigger);});
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');opener?.focus();});
document.addEventListener('keydown',event=>{if(event.key==='/'&&!dialog.open&&!event.metaKey&&!event.ctrlKey&&!event.altKey&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){event.preventDefault();search.focus();}});
filterEditions();
