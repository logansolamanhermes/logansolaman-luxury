(function(){
var grid=document.getElementById('grid'),tabs=document.getElementById('tabs'),search=document.getElementById('search'),count=document.getElementById('count');
var ws=document.getElementById('ws'),wsName=document.getElementById('wsName'),wsDesc=document.getElementById('wsDesc'),wsFields=document.getElementById('wsFields'),wsOut=document.getElementById('wsOut'),wsMedia=document.getElementById('wsMedia');
var cat='all',q='',current=null;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pretty(n){return n.replace(/_/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase()})}
tabs.innerHTML='<button data-cat="all" class="tab on">All 50</button>'+window.CATS.map(function(c){return '<button data-cat="'+c.id+'" class="tab">'+esc(c.name.title?c.name:c.name.toLowerCase().replace(/\b\w/g,function(x){return x.toUpperCase()}))+'</button>'}).join('');
tabs.addEventListener('click',function(e){var b=e.target.closest('[data-cat]');if(!b)return;cat=b.dataset.cat;tabs.querySelectorAll('.tab').forEach(function(t){t.classList.toggle('on',t===b)});render()});
search.addEventListener('input',function(){q=search.value.toLowerCase();render()});
document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==search&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==='Escape')close()});
function render(){
 var list=window.TOOLS.filter(function(t){return (cat==='all'||t.cat===cat)&&(!q||(t.name+' '+t.desc).toLowerCase().includes(q))});
 count.textContent=list.length+' of '+window.TOOLS.length+' tools — everything runs in your browser.';
 grid.innerHTML=list.map(function(t){var c=window.CATS.find(function(x){return x.id===t.cat});
  return '<button class="tool" data-id="'+t.id+'"><span class="eyebrow">'+esc(c?c.name:'')+'</span><h3>'+esc(pretty(t.name))+'</h3><p>'+esc(t.desc)+'</p></button>'}).join('')||'<p class="sub">No tools match.</p>';
}
grid.addEventListener('click',function(e){var b=e.target.closest('[data-id]');if(b)open(b.dataset.id)});
function fieldHtml(f){
 var lab='<label>'+esc(f.label.title?f.label:f.label)+'</label>';
 if(f.type==='area')return '<div class="fld">'+lab+'<textarea name="'+f.k+'" rows="5" placeholder="'+esc(f.ph||'')+'"></textarea></div>';
 if(f.type==='select')return '<div class="fld">'+lab+'<select name="'+f.k+'">'+(f.opts||[]).map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'</select></div>';
 if(f.type==='check')return '<div class="fld"><label><input type="checkbox" name="'+f.k+'"> '+esc(f.label)+'</label></div>';
 if(f.type==='file')return '<div class="fld">'+lab+'<input type="file" name="'+f.k+'" accept="'+esc(f.accept||'')+'"></div>';
 return '<div class="fld">'+lab+'<input type="'+(f.type==='number'?'number':f.type==='date'?'date':'text')+'" name="'+f.k+'" placeholder="'+esc(f.ph||'')+'" step="any"></div>';
}
function open(id){current=window.TOOLS.find(function(t){return t.id===id});if(!current)return;
 wsName.textContent=pretty(current.name);wsDesc.textContent=current.desc;
 wsFields.innerHTML=(current.fields||[]).map(fieldHtml).join('');wsOut.textContent='';wsMedia.innerHTML='';
 document.getElementById('wsCopy').hidden=true;document.getElementById('wsDownload').hidden=true;
 ws.hidden=false;document.body.style.overflow='hidden';}
function close(){ws.hidden=true;document.body.style.overflow=''}
document.getElementById('wsClose').addEventListener('click',close);
ws.addEventListener('click',function(e){if(e.target===ws)close()});
document.getElementById('wsRun').addEventListener('click',async function(){
 if(!current)return;var vals={};
 for(var f of (current.fields||[])){var el=wsFields.elements[f.k];if(!el)continue;
  vals[f.k]=f.type==='check'?el.checked:f.type==='file'?el.files[0]:el.value;}
 try{var r=await current.run(vals);
  if(r&&typeof r==='object'){
   wsOut.textContent=r.summary||r.text||JSON.stringify(r,null,2);
   if(r.html)wsMedia.innerHTML=r.html;
   if(r.download){var dl=document.getElementById('wsDownload');var first=Array.isArray(r.download)?r.download[0]:r.download;
    dl.href=URL.createObjectURL(new Blob([first.content],{type:'text/plain'}));dl.download=first.name||'download.txt';dl.hidden=false;
    if(Array.isArray(r.download)&&r.download.length>1)wsOut.textContent+='\n('+r.download.length+' files generated; first offered for download.)';}
  }else wsOut.textContent=String(r);
  document.getElementById('wsCopy').hidden=!wsOut.textContent;
 }catch(err){wsOut.textContent='Please check your inputs — '+err.message}
});
document.getElementById('wsCopy').addEventListener('click',function(){navigator.clipboard&&navigator.clipboard.writeText(wsOut.textContent);this.textContent='Copied';var b=this;setTimeout(function(){b.textContent='Copy'},1500)});
render();
})();
