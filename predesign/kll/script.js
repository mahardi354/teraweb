(function(){
var b=document.querySelector('.burger'),m=document.querySelector('.menu');
if(b){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var hero=document.querySelector('.hero');
document.querySelectorAll('.sw button').forEach(function(btn){
btn.addEventListener('click',function(){
document.querySelectorAll('.sw button').forEach(function(x){x.setAttribute('aria-pressed','false')});
btn.setAttribute('aria-pressed','true');
hero.style.setProperty('--c',btn.dataset.c);
});});
var pg=document.getElementById('pgrid');
if(pg){var pc=document.getElementById('pcount'),n=0,T=24;
function build(){pg.innerHTML='';n=0;pc.textContent='Belum ada yang pecah';
for(var i=0;i<T;i++){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Pecahkan bubble');
b.addEventListener('click',function(){if(this.classList.contains('done'))return;this.classList.add('done');n++;pc.textContent=n===T?'Semua pecah. Puas?':n+' dari '+T+' bubble pecah'});pg.appendChild(b)}}
build();document.getElementById('preset').addEventListener('click',build);
var cs=['#2b7fd4','#2e9e5b','#d6343c','#f08a24'];
document.querySelectorAll('.sw button').forEach(function(x){x.addEventListener('click',function(){pg.style.setProperty('--k',x.dataset.c)})});}
var f=document.getElementById('waform');
if(f){f.addEventListener('submit',function(e){
e.preventDefault();
var d=new FormData(f);
var t='Halo Kemasan Laris Lancar, saya '+d.get('nama')+'.\nKebutuhan: '+d.get('kebutuhan')+'\nPerkiraan jumlah: '+(d.get('jumlah')||'-')+'\nPesan: '+(d.get('pesan')||'-');
window.open('https://wa.me/6285782888185?text='+encodeURIComponent(t),'_blank','noopener');
});}
})();
