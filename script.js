
const slides=document.querySelectorAll('.slide');
let atual=0;
setInterval(()=>{
slides[atual].classList.remove('active');
atual=(atual+1)%slides.length;
slides[atual].classList.add('active');
},3500);

let n=0;
setInterval(()=>{
n+=Math.floor(Math.random()*5);
document.getElementById('numero').innerText=n;
},1200);
