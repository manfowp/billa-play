window.billaStatus=message=>{if(!/players$/.test(message))window.gillaBoot?.note(String(message));};
const report=error=>{console.error(error);window.gillaBoot?.note(String(error?.message||error).slice(0,140));};
addEventListener('error',e=>report(e.error||e.message));
addEventListener('unhandledrejection',e=>report(e.reason));
