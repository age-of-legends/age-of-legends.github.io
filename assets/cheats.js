(function(){
// Action Replay v3: the emulator undoes this scramble with the same four numbers.
var S=[0x7AA9648F,0x7FAE6994,0xC0EFAAD5,0x42712C57];
function hex(n){return('0000000'+(n>>>0).toString(16).toUpperCase()).slice(-8)}
function enc(a,b){var r=0;for(var i=0;i<32;i++){r=(r+0x9E3779B9)>>>0;
a=(a+((((b<<4)>>>0)+S[0]>>>0)^((b+r)>>>0)^(((b>>>5)+S[1])>>>0)))>>>0;
b=(b+((((a<<4)>>>0)+S[2]>>>0)^((a+r)>>>0)^(((a>>>5)+S[3])>>>0)))>>>0}return hex(a)+' '+hex(b)}
function patch(addr,half,slot){return[enc(0,((0x18000000+0x02000000*slot)|((addr-0x08000000)>>1))>>>0),enc(half,0)]}
function wild(a,n){return[].concat(patch(a,0x2400|n>>8,0),patch(a+4,0x0224,1),patch(a+6,0x3400|n&255,2),patch(a+8,0x000d,3)).join('\n')}
if(typeof module!=='undefined'){module.exports=wild;return}
var sp=document.getElementById('sp'),out=document.getElementById('c-wild');
function show(){out.textContent=wild(+sp.dataset.a,+sp.value)}sp.addEventListener('change',show);show();
document.querySelectorAll('.cp').forEach(function(b){b.addEventListener('click',function(){navigator.clipboard.writeText(document.getElementById(b.dataset.c).textContent).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)},function(){b.textContent='Select it and copy by hand'})})})
})();
