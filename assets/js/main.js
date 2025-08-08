
// Simple helpers and fake toasts
function $(sel, root=document){ return root.querySelector(sel); }
function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }
function toast(msg){
  const el = document.createElement('div');
  el.textContent = msg;
  el.style.position='fixed'; el.style.bottom='20px'; el.style.left='50%'; el.style.transform='translateX(-50%)';
  el.style.background='#0f1730'; el.style.border='1px solid #224'; el.style.padding='10px 14px'; el.style.borderRadius='10px'; el.style.color='#cfe3ff';
  el.style.boxShadow='0 6px 20px rgba(0,0,0,.35)'; el.style.zIndex=9999;
  document.body.appendChild(el);
  setTimeout(()=>{ el.remove(); }, 2000);
}
