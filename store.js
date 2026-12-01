function enable(root){root.querySelectorAll('[data-controls]').forEach(el=>{el.hidden=false})}
enable(document);
document.addEventListener('shopify:section:load',e=>enable(e.target));
document.addEventListener('click',e=>{
 const selected=e.target.closest('[data-filter]'),group=selected?.closest('[data-hosts]');
 if(!group)return;
 group.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===selected)));
 let n=0;group.querySelectorAll('[data-guide]').forEach(g=>{g.hidden=selected.dataset.filter!=='all'&&g.dataset.guide!==selected.dataset.filter;if(!g.hidden)n++});
 group.querySelector('[data-status]').textContent=n+(n===1?' guide':' guides');
});
