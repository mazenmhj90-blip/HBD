// Theme constants
const COLORS = {
  bordo: '#800020',
  pink: '#f8c8dc',
  cream: '#fff5e6',
  gold: '#d4af37',
};

// Typewriter content
const LETTER_TEXT = `Bugün, Allah’ın dünyamıza bir nimet olarak gönderdiği gün ve yollarımızın kesiştiği için O’na sonsuz şükürler olsun. Seninle geçirdiğim her an bir hazine, vereceğin her gülümseme kalbimi aydınlatıyor ve paylaşacağımız her kahkaha hayatı en güzel rüya gibi hissettiriyor. Sen benim ilham kaynağım, güvenli yerim, neşem ve Allah’ın bana verdiği en değerli armağansın.

Bana ne kadar değerli olduğunu bilmeni istiyorum. Hayatıma varlığınla renkler getirdin, Allah’ın izniyle seninle her an daha özel olacak. Nezaketin, gücün, kahkahan ve kalbin… hepsi her geçen gün sana daha çok bağlanmamı sağlıyor.

Bu özel günde, Allah’tan hayatını mutluluk, sağlık ve bereketle doldurmasını diliyorum. Kalbinde tuttuğun her hayalin gerçekleşmesini, tüm dualarının kabul olmasını ve yüzündeki her gülümsemenin Allah’ın rahmetiyle çevrili olmasını temenni ediyorum.

Doğum günün mübarek olsun, sevgilim. Allah’ın izniyle hayatın, sana göre olduğun kadar güzel, huzurlu ve bereketli olsun. 💖🌹✨`;

// Elements
const pageGate = document.getElementById('page-gate');
const pageLetter = document.getElementById('page-letter');
const pageCake = document.getElementById('page-cake');
const pageFinal = document.getElementById('page-final');
const pageNo = document.getElementById('page-no');
const typewriterEl = document.getElementById('typewriter');
const btnNext = document.getElementById('btn-next');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const catEl = document.getElementById('cat');
const btnToLetter = document.getElementById('btn-to-letter');
const btnNoYes = document.getElementById('btn-no-yes');
const wishEl = document.getElementById('wish');
const particlesLayer = document.getElementById('particles');
const music = document.getElementById('bg-music');
const herNameSpan = document.getElementById('her-name');

let cakeTimeline;
let flamesOn = false;
let candlesExtinguished = false;
let totalCandles = 0;
let extinguishedCount = 0;

// Utility: sleep
const wait = (ms) => new Promise((res)=>setTimeout(res, ms));

// 1) Floating hearts & sparkles
function spawnParticles(){
  const total = 26;
  for(let i=0;i<total;i++){
    const p = document.createElement('div');
    const isHeart = Math.random() > 0.4;
    p.className = 'particle ' + (isHeart? 'heart':'spark');
    const size = isHeart? 10+Math.random()*16 : 4+Math.random()*8;
    p.style.width = p.style.height = size + 'px';
    p.style.left = Math.random()*100 + 'vw';
    p.style.top = Math.random()*100 + 'vh';
    p.style.opacity = 0.35 + Math.random()*0.45;
    p.style.animationDuration = 6 + Math.random()*8 + 's';
    p.style.animationDelay = (-Math.random()*8) + 's';
    particlesLayer.appendChild(p);
  }
}

// Add particle styles dynamically (to keep CSS concise)
const particleStyle = document.createElement('style');
particleStyle.textContent = `
.particle{position:fixed;pointer-events:none;z-index:1;transform:translate(-50%,-50%)}
.heart{background: ${COLORS.pink};
  width:16px;height:16px;position:fixed;animation:floatUp linear infinite;}
.heart:before,.heart:after{content:"";position:absolute;width:100%;height:100%;background:${COLORS.pink};border-radius:50%}
.heart:before{left:-50%}
.heart:after{top:-50%}
.heart{transform:translate(-50%,-50%) rotate(45deg)}
.spark{background:radial-gradient(circle, #fff 0 30%, ${COLORS.gold} 45%, #0000 60%);border-radius:50%;animation:twinkle linear infinite}
@keyframes floatUp{0%{transform:translate(-50%,10vh) rotate(45deg)}100%{transform:translate(-50%,-110vh) rotate(45deg)}}
@keyframes twinkle{0%,100%{transform:translate(-50%,-50%) scale(.7);opacity:.3}50%{transform:translate(-50%,-52%) scale(1);opacity:.8}}
`;
document.head.appendChild(particleStyle);

// 2) Typewriter effect
async function typeLetter(text){
  typewriterEl.textContent = '';
  for(const ch of text){
    typewriterEl.textContent += ch;
    await wait(ch === '\n' ? 200 : 45 + Math.random()*40);
  }
}

// 3) Build cake and light candles
function setupCandles(){
  const wrap = document.querySelector('.candles');
  wrap.innerHTML = '';
  // Exactly 6 candles required
  const count = 6;
  totalCandles = count;
  extinguishedCount = 0;
  for(let i=0;i<count;i++){
    const c = document.createElement('div');
    c.className = 'candle';
    c.dataset.off = 'false';
    const waxTop = document.createElement('div'); waxTop.className = 'wax-top'; c.appendChild(waxTop);
    if(Math.random()>.5){ const drip = document.createElement('div'); drip.className = 'wax-drip'; c.appendChild(drip); }
    const flame = document.createElement('div');
    flame.className = 'flame';
    c.appendChild(flame);
    // Individual candle interaction
    c.addEventListener('click', ()=> extinguishSingleCandle(c));
    wrap.appendChild(c);
  }
}

function buildCakeTimeline(){
  const tl = gsap.timeline({defaults:{ease:'power2.out'}});
  tl.set('.plate',{scale:.7,opacity:0})
    .set(['.layer--base','.layer--mid','.layer--top','.frosting','.candles','.decor'],{opacity:0,y:30})
    .to('.plate',{scale:1,opacity:1,duration:.6})
    .to('.layer--base',{opacity:1,y:0,duration:.5}, '>-0.05')
    .to('.layer--mid',{opacity:1,y:0,duration:.5}, '>-0.10')
    .to('.layer--top',{opacity:1,y:0,duration:.5}, '>-0.10')
    .to('.frosting',{opacity:1,y:0,duration:.45}, '>-0.05')
    .to('.candles',{opacity:1,y:0,duration:.45})
    .to('.decor',{opacity:1,y:0,stagger:0.1,duration:.4})
    .add(()=>{ lightCandles(); setTimeout(rainDecor, 1000); });
  return tl;
}

function lightCandles(){
  document.querySelectorAll('.flame').forEach((f,i)=>{
    setTimeout(()=>{
      f.classList.add('is-on');
      gsap.fromTo(f,{scale:.85},{scale:1,repeat:-1,yoyo:true,duration:.6,ease:'sine.inOut'});
    }, i*180);
  });
  flamesOn = true;
}

function extinguishSingleCandle(candle){
  if(!flamesOn) return;
  if(candle.dataset.off === 'true') return; // already off
  candle.dataset.off = 'true';
  const flame = candle.querySelector('.flame');
  if(flame){ gsap.to(flame,{opacity:0,scale:.2,filter:'blur(2px)',duration:.35}); }
  // smoke puff
  const s = document.createElement('div');
  s.className = 'smoke';
  candle.appendChild(s);
  gsap.to(s,{opacity:.8, y:-26, scale:1.8, duration:.9, ease:'power1.out', onComplete:()=>{
    gsap.to(s,{opacity:0, y:-46, duration:.8, onComplete:()=>s.remove()});
  }});
  // sparkle burst for this candle
  try{
    const r = candle.getBoundingClientRect();
    confetti({
      particleCount: 12,
      spread: 40,
      origin: { x: (r.left + r.width/2)/window.innerWidth, y: (r.top + r.height/2)/window.innerHeight },
      colors: ['#800020','#f8c8dc','#d4af37','#ffffff']
    });
  }catch(e){}
  // check completion
  extinguishedCount += 1;
  if(extinguishedCount >= totalCandles){
    candlesExtinguished = true;
    gsap.to('#wish',{opacity:1,scale:1,duration:.6,ease:'back.out(1.7)'});
    setTimeout(triggerFinale, 1100);
  }
}

// 4) Finale: confetti + balloons + headline
function triggerFinale(){
  // Confetti burst
  try{
    const duration = 2.2 * 1000;
    const end = Date.now() + duration;
    (function frame(){
      confetti({particleCount: 6, angle: 60, spread: 55, origin: { x: 0 }});
      confetti({particleCount: 6, angle: 120, spread: 55, origin: { x: 1 }});
      if(Date.now() < end){ requestAnimationFrame(frame); }
    })();
  }catch(err){ /* confetti lib may not be loaded in offline previews */ }

  // Route to letter gate instead of final page
  pageCake.classList.remove('page--active');
  pageGate.classList.add('page--active');
  gsap.from('.envelope', {scale:.9, opacity:0, duration:.6, ease:'back.out(1.6)'});
}

// Event wiring
btnNext.addEventListener('click', async ()=>{
  // start music on first user gesture
  try{ await music.play(); }catch(e){ /* ignore autoplay blocks */ }

  pageLetter.classList.remove('page--active');
  pageCake.classList.add('page--active');

  // Ensure candles exist and timeline runs
  if(!cakeTimeline){ setupCandles(); cakeTimeline = buildCakeTimeline(); }
});

// Per-candle listeners added in setupCandles; remove global blowout handler

// Init on load
window.addEventListener('DOMContentLoaded', async ()=>{
  spawnParticles();
  // Start with cake view
  pageCake.classList.add('page--active');
  setupCandles();
  cakeTimeline = buildCakeTimeline();
  // Auto-adjust cake text scale if still wrapping (fallback)
  const cakeText = document.querySelector('.cake-number');
  if(cakeText){
    // shrink slightly on very small widths
    if(window.innerWidth < 360){
      document.documentElement.style.setProperty('--cake-scale','0.92');
    } else {
      document.documentElement.style.setProperty('--cake-scale','1');
    }
  }
  try{
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if(name){ herNameSpan.textContent = name; }
  }catch(e){ }
});

// Falling decorations after cake built
function rainDecor(){
  const stage = document.querySelector('.stage');
  const plate = document.querySelector('.plate');
  if(!stage || !plate) return;
  const stageRect = stage.getBoundingClientRect();
  const plateRect = plate.getBoundingClientRect();
  const variants = ['chip-heart','chip-star','chip-cherry'];
  for(let i=0;i<18;i++){
    const chip = document.createElement('div');
    const type = variants[Math.floor(Math.random()*variants.length)];
    chip.className = 'chip ' + type;
    const chipSize = 16;
    chip.style.width = chip.style.height = chipSize + 'px';
    // random x within plate bounds
    const leftPx = plateRect.left + Math.random() * Math.max(plateRect.width - chipSize, 0);
    chip.style.left = (leftPx - stageRect.left) + 'px';
    chip.style.top = (-30) + 'px';
    chip.style.opacity = 0;
    stage.appendChild(chip);
    const targetTop = (plateRect.top - stageRect.top - chipSize/2);
    gsap.to(chip,{opacity:1, duration:.1});
    gsap.to(chip,{
      top: targetTop + 'px',
      rotation: Math.random()*360,
      duration: 1.1 + Math.random()*0.6,
      ease:'bounce.out'
    });
  }
}

// Hook decor rain into timeline end
document.addEventListener('DOMContentLoaded', ()=>{
  // When candles appear, drop decor shortly after
  document.addEventListener('click', (e)=>{
    if(e.target.id === 'btn-next'){
      setTimeout(rainDecor, 1700);
    }
  }, {capture:true});
});

// Gate interactions
function showLetter(){
  pageGate.classList.remove('page--active');
  pageLetter.classList.add('page--active');
  // start music and typewriter
  typeLetter(LETTER_TEXT);
}

btnYes.addEventListener('click', async ()=>{
  try{ await music.play(); }catch(e){}
  showLetter();
});

// No button remains static (no hiding/moving)
if(btnNo){
  btnNo.addEventListener('click', ()=>{
    pageGate.classList.remove('page--active');
    pageNo.classList.add('page--active');
  });
}

if(btnNoYes){
  btnNoYes.addEventListener('click', ()=>{
    pageNo.classList.remove('page--active');
    pageLetter.classList.add('page--active');
    try{ music.play(); }catch(e){}
    typeLetter(LETTER_TEXT);
  });
}

// Button removed per request


