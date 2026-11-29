window.billaPass=async()=>'';
window.billaStatus=message=>{if(!/players$/.test(message))window.gillaBoot?.note(String(message));};
for(const d of document.querySelectorAll('dialog'))d.remove();
addEventListener('unhandledrejection',e=>{console.error(e.reason);window.gillaBoot?.note(String(e.reason?.message||e.reason).slice(0,120));});
