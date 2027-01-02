(function(){
var root=document.documentElement.dataset.root||'';
// search
var q=document.getElementById('q'),r=document.getElementById('r'),idx=null;
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'')}
function load(){if(idx)return Promise.resolve();return fetch(root+'assets/search.json').then(function(x){return x.json()}).then(function(j){idx=j.map(function(e){return{n:norm(e[0]),t:e[0],k:e[1],u:e[2]}})})}
if(q){q.addEventListener('focus',function(){load()});
q.addEventListener('input',function(){load().then(function(){var s=norm(q.value.trim());r.textContent='';if(s.length<2){r.hidden=true;return}
var h=idx.filter(function(e){return e.n.indexOf(s)>=0}).sort(function(a,b){return(a.n.indexOf(s)?1:0)-(b.n.indexOf(s)?1:0)||a.n.length-b.n.length}).slice(0,14);
h.forEach(function(e){var li=document.createElement('li'),a=document.createElement('a'),m=document.createElement('small');a.href=root+e.u;a.textContent=e.t;m.textContent=e.k;a.appendChild(m);li.appendChild(a);r.appendChild(li)});
if(!h.length){var li=document.createElement('li');li.textContent='Nothing found. Try a shorter word.';li.style.padding='8px';r.appendChild(li)}r.hidden=false})});
q.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=r.querySelector('a');if(a)location.href=a.href}if(e.key==='Escape')r.hidden=true});
document.addEventListener('click',function(e){if(!e.target.closest('.search'))r.hidden=true})}
// map markers
document.querySelectorAll('.map').forEach(function(m){var tip;m.addEventListener('click',function(e){var b=e.target.closest('.mk');if(tip){tip.remove();tip=null}
document.querySelectorAll('.on').forEach(function(x){x.classList.remove('on')});if(!b)return;b.classList.add('on');
tip=document.createElement('div');tip.className='tip';tip.textContent=b.getAttribute('aria-label');tip.style.left=Math.min(82,Math.max(18,parseFloat(b.style.left)))+'%';tip.style.top=b.style.top;if(parseFloat(b.style.top)<14)tip.style.transform='translate(-50%,60%)';m.appendChild(tip);
var li=document.getElementById(b.dataset.for);if(li)li.classList.add('on')})});
// pokedex filter
var g=document.getElementById('dex');if(g){var n=document.getElementById('dn'),t=document.getElementById('dt'),c=document.getElementById('dc');
var f=function(){var s=norm(n.value),y=t.value,k=0;g.querySelectorAll('a').forEach(function(a){var ok=(!s||norm(a.dataset.n).indexOf(s)>=0)&&(!y||a.dataset.t.split(' ').indexOf(y)>=0);a.hidden=!ok;a.style.display=ok?'':'none';if(ok)k++});c.textContent=k+' shown'};n.addEventListener('input',f);t.addEventListener('change',f)}
// items filter
var il=document.getElementById('items');if(il){var iN=document.getElementById('dn'),iT=document.getElementById('dt'),iC=document.getElementById('dc');
var iF=function(){var s=norm(iN.value),y=iT.value,k=0;[].forEach.call(il.children,function(a){var ok=(!s||norm(a.dataset.n).indexOf(s)>=0)&&(!y||a.dataset.t===y);a.hidden=!ok;if(ok)k++});iC.textContent=k+' shown'};iN.addEventListener('input',iF);iT.addEventListener('change',iF)}
// feedback
var fb=document.getElementById('fb');if(fb){var text=function(){var d=new FormData(fb);return'Version: '+d.get('ver')+'\nWhat kind: '+d.get('kind')+'\nWhere in the game: '+(d.get('where')||'-')+'\nPlaying on: '+(d.get('emu')||'-')+'\n\n'+d.get('what')};
fb.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(fb);window.open(fb.dataset.issues+'?title='+encodeURIComponent(d.get('kind')+': '+(d.get('where')||'general'))+'&body='+encodeURIComponent(text()),'_blank','noopener')});
document.getElementById('copy').addEventListener('click',function(){var o=document.getElementById('fbm');if(!fb.reportValidity())return;navigator.clipboard.writeText(text()).then(function(){o.textContent='Copied. Paste it in a comment on the Facebook post.'},function(){o.textContent='Your browser blocked copying. Select the text and copy it by hand.'})})}
})();
