// Licht, Szenen und Clips der Startseite. Ohne JavaScript steht alles sofort sichtbar da.
const R=matchMedia('(prefers-reduced-motion:reduce)').matches,D=document,L=[...D.querySelectorAll('.licht i')],SZ=[...D.querySelectorAll('.szene')],k=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
if(!R)D.documentElement.classList.add('js');
function bild(){const h=innerHeight;SZ.forEach((s,i)=>{const o=s.getBoundingClientRect().top;if(!R&&i){s.style.setProperty('--hell',k(-o/h,-.55,.12).toFixed(3));s.style.setProperty('--wort',k(-o/h,.02,.3).toFixed(3))}if(i)L[i].style.opacity=k(-o/h,-1,-.15).toFixed(3)})}
addEventListener('scroll',()=>requestAnimationFrame(bild),{passive:true});addEventListener('resize',bild);bild();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('da')),{threshold:.2});D.querySelectorAll('.app figure,.app .text').forEach(e=>io.observe(e));
// Clip läuft nur im Bild. Der Knopf hält ihn an, bis man ihn wieder startet; mit „Bewegung reduzieren“ startet er nie von selbst.
const vi=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!v.steht){v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.35});
D.querySelectorAll('video').forEach(v=>{const b=v.parentNode.querySelector('.halt'),zeig=()=>{b.textContent=v.paused?b.dataset.an:b.dataset.aus};v.steht=R;b.hidden=false;zeig();v.addEventListener('play',zeig);v.addEventListener('pause',zeig);b.addEventListener('click',()=>{v.steht=!v.paused;v.steht?v.pause():v.play()});vi.observe(v)});
// Das Standbild des Clips erst holen, wenn er bald ins Bild kommt.
const sb=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.poster=e.target.dataset.standbild;sb.unobserve(e.target)}}),{rootMargin:'150% 0px'});D.querySelectorAll('video[data-standbild]').forEach(v=>sb.observe(v));
