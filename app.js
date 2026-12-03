'use strict';
const {sample,categories}=window.cafeMenu;
const nav=document.querySelector('#categories'), sections=document.querySelector('#sections');
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
let active=-1;
function render(){
 nav.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i-1===active));});
 sections.replaceChildren();
 categories.forEach((c,i)=>{if(active!==-1&&active!==i)return;const card=el('section','card');card.style.animationDelay=`${Math.min(i,5)*65}ms`;const head=el('div','sectionhead');const icon=el('span','symbol',c.icon);icon.setAttribute('aria-hidden','true');const title=el('div');title.append(el('h3','',c.name),el('small','count',`${c.items.length} selections`));head.append(icon,title);card.append(head);c.items.forEach(([name,price])=>{const row=el('div','item');row.append(el('span','name',name),el('span','dots'),el('span','price',`₹${price}`));card.append(row);});sections.append(card);});
}
['✦ All Menu',...categories.map(c=>c.name)].forEach((name,i)=>{const b=el('button','',name);b.type='button';b.addEventListener('click',()=>{active=i-1;render();});nav.append(b);});
document.querySelector('#notice').textContent=sample?'SAMPLE MENU · Prices are illustrative, not confirmed.':'';
document.querySelector('#year').textContent=new Date().getFullYear();render();
