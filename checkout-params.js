(() => {
 'use strict';
 const keys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','xcod','fbclid'];
 const selector='a[data-checkout],a[data-page-params],a.main-plan-button,a.offer-button,a.sticky-access__button';
 function copyPageParams(link){
  if(!link?.getAttribute)return;
  const href=link.getAttribute('href');
  if(!href||href.startsWith('#'))return;
  let url;
  try{url=new URL(href,location.href);}catch{return;}
  if(!['http:','https:'].includes(url.protocol))return;
  const page=new URLSearchParams(location.search);
  keys.forEach(key=>{const value=page.get(key);if(value)url.searchParams.set(key,value);});
  if(link.href!==url.href)link.href=url.href;
 }
 function scan(root){
  if(root.nodeType!==1)return;
  if(root.matches(selector))copyPageParams(root);
  root.querySelectorAll(selector).forEach(copyPageParams);
 }
 window.copyPageParams=copyPageParams;
 document.querySelectorAll(selector).forEach(copyPageParams);
 // Window capture runs before the existing document navigation handlers.
 window.addEventListener('click',event=>{
  const link=event.target.closest?.(selector);
  if(link)copyPageParams(link);
 },true);
 new MutationObserver(changes=>changes.forEach(change=>{
  if(change.type==='attributes'){
   if(change.target.matches(selector))copyPageParams(change.target);
  }else change.addedNodes.forEach(scan);
 })).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href','data-checkout','data-page-params']});
})();
