(() => {
  const audio = document.getElementById('bgMusic');
  const playPause = document.getElementById('playPause');
  const muteToggle = document.getElementById('muteToggle');
  const musicDock = document.getElementById('musicDock');
  let started = false, muted = false;

  async function startMusic() {
    if (!started) { audio.volume = 0; started = true; }
    try {
      await audio.play();
      let v = audio.volume;
      const fade = setInterval(() => { v = Math.min(0.42, v + 0.035); audio.volume = v; if (v >= 0.42) clearInterval(fade); }, 100);
      playPause.textContent = 'Ⅱ';
      musicDock.classList.add('playing');
    } catch (e) {
      playPause.textContent = '▶';
    }
  }
  playPause.addEventListener('click', async () => {
    if (audio.paused) { await startMusic(); }
    else { audio.pause(); playPause.textContent = '▶'; }
  });
  muteToggle.addEventListener('click', () => {
    muted = !muted; audio.muted = muted; muteToggle.textContent = muted ? '×' : '◖';
  });

  const openGift = document.getElementById('openGift');
  const intro = document.getElementById('intro');
  openGift.addEventListener('click', () => {
    startMusic();
    intro.classList.add('gift-opened');
    launchFireworks(100);
    setTimeout(() => document.getElementById('reveal').scrollIntoView({behavior:'smooth'}), 650);
  });
  document.querySelectorAll('[data-next]').forEach(btn => btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.next).scrollIntoView({behavior:'smooth'});
  }));
  document.getElementById('openLetter').addEventListener('click', function() {
    this.classList.toggle('open');
    const copy = document.getElementById('letterCopy');
    const open = this.classList.contains('open');
    copy.classList.toggle('visible', open);
    copy.setAttribute('aria-hidden', String(!open));
    document.getElementById('letterHint').textContent = open ? 'A NOTE, KEPT CLOSE TO THE HEART' : 'TAP THE ENVELOPE TO OPEN';
  });
  document.querySelectorAll('.wish-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.wish-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    document.getElementById('wishResponse').textContent = `May ${card.querySelector('span').textContent.toLowerCase()} find its way to you in 2027.`;
  }));
  document.getElementById('celebrateAgain').addEventListener('click', () => launchFireworks(150));
  document.getElementById('openFinalGift').addEventListener('click', function() {
    this.classList.add('open');
    const message = document.getElementById('finalMessage');
    message.classList.add('visible'); message.setAttribute('aria-hidden','false');
    document.getElementById('finalHint').textContent = 'A WISH THAT COMES FROM THE HEART';
    launchFireworks(90);
  });

  // Lightweight canvas stars and fireworks; no external libraries required.
  const canvas = document.getElementById('sky'), ctx = canvas.getContext('2d');
  let w, h, stars = [], sparks = [];
  function resize(){ w=canvas.width=innerWidth*devicePixelRatio; h=canvas.height=innerHeight*devicePixelRatio; canvas.style.width=innerWidth+'px'; canvas.style.height=innerHeight+'px'; stars=Array.from({length:Math.min(110,Math.floor(innerWidth/8))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.4+.3,a:Math.random(),s:Math.random()*.012+.003})); }
  function launchFireworks(count=75){
    for(let n=0;n<count;n++){const x=Math.random()*w,y=Math.random()*h*.62,angle=Math.random()*Math.PI*2,speed=(Math.random()*3+1)*devicePixelRatio;sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:Math.random()*45+35,max:80,r:Math.random()*2+1,color:Math.random()>.25?'gold':'pink'});}
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    stars.forEach(s=>{s.a+=s.s;if(s.a>1||s.a<0)s.s*=-1;ctx.globalAlpha=Math.max(.1,s.a);ctx.fillStyle='#ffe5a6';ctx.beginPath();ctx.arc(s.x,s.y,s.r*devicePixelRatio,0,Math.PI*2);ctx.fill();});
    ctx.globalAlpha=1;
    sparks=sparks.filter(p=>p.life>0);
    sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025*devicePixelRatio;p.vx*=.99;p.life--;ctx.globalAlpha=p.life/p.max;ctx.fillStyle=p.color==='gold'?'#ffdc83':'#e6a7e8';ctx.shadowBlur=12;ctx.shadowColor=ctx.fillStyle;ctx.beginPath();ctx.arc(p.x,p.y,p.r*devicePixelRatio,0,Math.PI*2);ctx.fill();});
    ctx.shadowBlur=0;ctx.globalAlpha=1;requestAnimationFrame(draw);
  }
  addEventListener('resize',resize); resize(); draw();
  // Small ambient bursts keep the sky alive without overwhelming the page.
  setInterval(()=>{if(Math.random()>.45)launchFireworks(12);},5200);
})();