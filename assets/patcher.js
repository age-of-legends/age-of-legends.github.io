// Applies a BPS patch in the browser. The player's ROM never leaves their device.
(function(){
var T=null;function crc(b,n){if(!T){T=new Uint32Array(256);for(var i=0;i<256;i++){var c=i;for(var k=0;k<8;k++)c=c&1?(c>>>1)^0xEDB88320:c>>>1;T[i]=c>>>0}}
var x=0xFFFFFFFF;for(var j=0;j<n;j++)x=T[(x^b[j])&255]^(x>>>8);return(x^0xFFFFFFFF)>>>0}
function u32(b,o){return(b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]<<24)>>>0}
function apply(src,p){var o=4,out,op=0,sr=0,tr=0,end=p.length-12;function v(){var d=0,s=1;for(;;){var x=p[o++];d+=(x&127)*s;if(x&128)return d;s*=128;d+=s}}
if(String.fromCharCode(p[0],p[1],p[2],p[3])!=='BPS1')throw Error('The patch file did not download properly. Reload the page and try again.');
var ss=v(),ts=v(),ms=v();o+=ms;if(src.length!==ss||crc(src,ss)!==u32(p,end))throw Error('That is not a clean copy of Pokémon Emerald (USA, Europe). It has to be the original, unpatched 16 MB .gba file.');
out=new Uint8Array(ts);while(o<end){var d=v(),a=d&3,l=Math.floor(d/4)+1,i;
if(a===0){out.set(src.subarray(op,op+l),op);op+=l}else if(a===1){out.set(p.subarray(o,o+l),op);o+=l;op+=l}
else{var z=v();z=z&1?-Math.floor(z/2):z/2;if(a===2){sr+=z;out.set(src.subarray(sr,sr+l),op);sr+=l;op+=l}else{tr+=z;for(i=0;i<l;i++)out[op++]=out[tr++]}}}
if(crc(out,ts)!==u32(p,end+4))throw Error('Something went wrong while patching. Reload the page and try again.');return out}
window.AoLPatch=apply;
var d=document.getElementById('drop');if(!d)return;var inp=document.getElementById('rom'),msg=document.getElementById('msg'),bar=document.getElementById('bar');
function say(t,bad){msg.textContent=t;msg.className=bad?'bad':''}
function getPatch(){return fetch(d.dataset.patch).then(function(r){if(!r.ok)throw Error('The patch could not be downloaded. Check your connection and try again.');
if(!r.body||!window.DecompressionStream)throw Error('This browser is too old for the built-in patcher. Update it, or use the patch file further down.');return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}).then(function(b){return new Uint8Array(b)})}
function go(f){if(!f)return;if(/\.(zip|7z|rar)$/i.test(f.name)){say('That is a zipped file. Unzip it first, then choose the .gba file inside.',true);return}
bar.hidden=false;say('Downloading the patch…');inp.disabled=true;
Promise.all([f.arrayBuffer(),getPatch()]).then(function(a){say('Building your game…');return new Promise(function(ok){setTimeout(function(){ok(a)},60)})}).then(function(a){var out=apply(new Uint8Array(a[0]),a[1]),u=URL.createObjectURL(new Blob([out],{type:'application/octet-stream'})),l=document.createElement('a');l.href=u;l.download=d.dataset.name;document.body.appendChild(l);l.click();
say('Done. '+d.dataset.name+' is in your downloads. Open it in your emulator.');l.textContent='Save it again';l.className='btn';msg.after(l)}).catch(function(e){say(e.message,true)}).finally(function(){bar.hidden=true;inp.disabled=false;inp.value=''})}
inp.addEventListener('change',function(){go(inp.files[0])});['dragover','dragenter'].forEach(function(e){d.addEventListener(e,function(x){x.preventDefault();d.classList.add('over')})});d.addEventListener('dragleave',function(){d.classList.remove('over')});d.addEventListener('drop',function(e){e.preventDefault();d.classList.remove('over');go(e.dataTransfer.files[0])});
})();
