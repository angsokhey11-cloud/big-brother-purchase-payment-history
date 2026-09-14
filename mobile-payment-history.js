/* BIG BROTHER — Purchase Payment History Mobile V1 */
(function(){
'use strict';
function q(s,r=document){return r.querySelector(s)}
function qa(s,r=document){return Array.from(r.querySelectorAll(s))}
function make(tag,cls,html){const el=document.createElement(tag);if(cls)el.className=cls;if(html!==undefined)el.innerHTML=html;return el}
function markRows(){
  const body=document.getElementById('tbody');
  if(!body)return;
  qa(':scope>tr',body).forEach(tr=>{
    const cells=tr.children;
    tr.classList.toggle('bb-empty',cells.length===1&&cells[0]?.hasAttribute('colspan'));
  });
}
function init(){
  const page=q('.page');
  const summary=q('.summary');
  if(!page||!summary)return;

  const head=make('div','bb-mobile-head');
  head.innerHTML='<div><h1>Purchase Payment History</h1><p>Supplier payment records · Secure Supabase</p></div><span class="bb-secure">SECURE</span>';
  page.insertBefore(head,summary);

  const cards=qa(':scope>.card',page);
  const filterCard=cards[0];
  const listCard=cards[1];
  if(filterCard)filterCard.classList.add('bb-status-card');
  if(listCard)listCard.classList.add('bb-payment-list');

  const toolbar=make('div','bb-mobile-toolbar');
  const filterBtn=make('button','bb-filter-btn','☰ Filters');
  const refresh=document.getElementById('refreshBtn');
  if(refresh)refresh.classList.add('bb-refresh-btn');
  toolbar.appendChild(filterBtn);
  if(refresh)toolbar.appendChild(refresh);
  summary.insertAdjacentElement('afterend',toolbar);

  const filters=q('.filters');
  const overlay=make('div','bb-filter-overlay');
  overlay.id='bbPurchasePaymentFilterOverlay';
  const sheet=make('div','bb-filter-sheet');
  const sheetHead=make('div','bb-filter-sheet-head','<strong>Filter Payments</strong><button type="button" class="bb-filter-sheet-close">×</button>');
  sheet.appendChild(sheetHead);
  if(filters)sheet.appendChild(filters);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);

  const close=()=>overlay.classList.remove('show');
  filterBtn.addEventListener('click',()=>overlay.classList.add('show'));
  q('.bb-filter-sheet-close',sheet)?.addEventListener('click',close);
  overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
  filters?.addEventListener('change',()=>setTimeout(close,80));

  const body=document.getElementById('tbody');
  if(body)new MutationObserver(markRows).observe(body,{childList:true,subtree:true});
  markRows();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
