  
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    starOutline: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.2 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"/></svg>',
    starFilled: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.2 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"/></svg>',
  };

  const YT_API_KEY = "AIzaSyANiLEWkMmV8NQyepM45fpf7AgonGajsBc";

  
  
  const TARGET_DATE = new Date("2026-11-01T00:00:00+03:00");
  const START_DATE = new Date("2026-07-01T00:00:00+03:00");

  
  const BAGHDAD_TZ = 'Asia/Baghdad';
  const baghdadTimeFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: BAGHDAD_TZ, hour: '2-digit', minute: '2-digit', hour12: false
  });
  function getBaghdadHourMinute(date){
    const parts = baghdadTimeFmt.formatToParts(date);
    let hour = 0, minute = 0;
    for(const p of parts){
      if(p.type === 'hour') hour = parseInt(p.value, 10);
      if(p.type === 'minute') minute = parseInt(p.value, 10);
    }
    if(hour === 24) hour = 0;
    return { hour, minute };
  }

  
  const IMAGES = {
    fajr: [
      "https://i.ibb.co/90dm7p0/e3456e58ac67d08d258dd60ee0ab2582.jpg",
      "https://i.ibb.co/svmFsRV3/b271a1cfe5902442a363130104df8f0e.jpg",
      "https://i.ibb.co/RGLCPDQw/da6155b1e0fe27c42bf57504202a80ff.jpg",
      "https://i.ibb.co/fY01H9T0/82a9deb07acadd7a283d98bc7c1328b4.jpg",
      "https://i.ibb.co/WNdwHMtf/a5090cb62936f9b086f56dceff998ced.jpg",
      "https://i.ibb.co/5hFz94bN/ac25ad2e1f6e11e0b0da6e7a748bd092.jpg",
      "https://i.ibb.co/yBfg7gJ2/d9750ffab93a8a310c32d55eee38ab00.jpg",
      "https://i.ibb.co/ZpkR21JG/a055a5cbc3962a94fed054b07d457c29.jpg",
      "https://i.ibb.co/TMPzZn2Y/81033cb7e4755a08c2836f9e13160329.jpg",
      "https://i.ibb.co/chhnrm8c/5629f974cae1c1f0465d9854cfe3d49f.jpg",
      "https://i.ibb.co/1tgxTS5H/118f2412d5c2713f4f453ba5f2abb56f.jpg"
    ],
    morning: [
      "https://i.ibb.co/sB2zpbw/8cf2b6ebd105dff3b09731df89dd9c1b.jpg",
      "https://i.ibb.co/twv2jLwQ/0820fb258d8adc8e4837e57d771e345c.jpg",
      "https://i.ibb.co/qYtzPTs0/489d57a7188e9a0a00d88a399cd173ac.jpg",
      "https://i.ibb.co/C3zDBxJ9/94c10d5f68a00d7b9c4efea8a5ed7f66.jpg",
      "https://i.ibb.co/p6RfHq28/125cadfa126d22b3689f418d5d091cfe.jpg",
      "https://i.ibb.co/sdwvb34w/3919de22f7d2edc7e331a7e4e6208171.jpg",
      "https://i.ibb.co/b5tqqCbj/82856f953eec0f875cd97c8309e40b67.jpg",
      "https://i.ibb.co/MkRQgmQX/90ecc968fb39b4ef13e7fe99abfd11ed.jpg"
    ],
    noon: [
      "https://i.ibb.co/3YP9LxQ2/8c94857f2950919fea49d9168ba1047d.jpg",
      "https://i.ibb.co/bpD1XdH/297e2799b0e5d08c5a3ad6293b21b7d6.jpg",
      "https://i.ibb.co/n81rMTmZ/f367bd2dda0a03e70cce720db909a861.jpg",
      "https://i.ibb.co/chZDh705/d139f3d8210dfb159f80d939cf01e929.jpg",
      "https://i.ibb.co/r27gtCP6/84d3af323a9037deb97efa554a2bcf08.jpg",
      "https://i.ibb.co/jP29gRLj/cbbfdb125ff734a405ad697d655410f9.jpg",
      "https://i.ibb.co/C3r2sgCr/82c343c1c069be0b5999f99391827aaf.jpg",
      "https://i.ibb.co/7xtfgTQX/8f204b88b971005a9b7c7b14fce1541e.jpg",
      "https://i.ibb.co/8DFJj26V/5f420d6bd5902cadda9aeff276406b44.jpg",
      "https://i.ibb.co/gMCdXjpx/86d44a0d841581031b7d7e8f06b84c53.jpg",
      "https://i.ibb.co/Kjf3fM2f/18d5893237f343ae9815f21ff74c1307.jpg",
      "https://i.ibb.co/GQXVDbxP/b74a90adfb0c740556d12dc46af504c9.jpg"
    ],
    afternoon: [
      "https://i.ibb.co/PSTrdB3/4e2afcc973367f6f78a0679c082c8a51.jpg",
      "https://i.ibb.co/LdZW4Bsv/2b5a803910d61111c490df5bc5afd4c7.jpg",
      "https://i.ibb.co/Wvt7Bmqt/919bb27718ed0b347deec70b583ff322.jpg",
      "https://i.ibb.co/b5RD3sK0/791e3437a9fd6b92dfac5aa3615cbed8.jpg",
      "https://i.ibb.co/PzWgr2f2/ef9a4e45126bedffc9ee6d291415a04e.jpg",
      "https://i.ibb.co/xkYW4rC/4307b03973a1d1564590e6e082ea3c47.jpg",
      "https://i.ibb.co/bRHRvF0Y/Screenshot-20260809-012819-Gallery.jpg",
      "https://i.ibb.co/Q7nZszHH/Screenshot-20260809-012746-Gallery.jpg",
      "https://i.ibb.co/5W155YgB/a95cff7c6419ca3b971311d9797e40b6.jpg",
      "https://i.ibb.co/tw6bKfZ4/fc8ca60bc632ad2a5e036fab8386b124.jpg",
      "https://i.ibb.co/HTWhMV38/a358a73678295a3427dd653c89f238ae.jpg",
      "https://i.ibb.co/rjzPC78/c722ece4f44d6e603043bfec12e51585.jpg",
      "https://i.ibb.co/WvG4vwBL/f4bd47951155abfe63c2da813998cd23.jpg",
      "https://i.ibb.co/GfRXFfhT/f083b226aab13a7a92102d41575c44fe.jpg",
      "https://i.ibb.co/wNx6hfhK/772f295f0bf9fa82df0445b31656d4f2.jpg",
      "https://i.ibb.co/1fhdNXww/67861a9e5ae64c010c2679692c055689.jpg"
    ],
    dusk: [
      "https://i.ibb.co/HLBLtQFL/f1dc7f28988c5f5eda5c230b1899868e.jpg",
      "https://i.ibb.co/wNqTbB8B/3e6fdc517f8e0b2ce36d384c448bb1e2.jpg",
      "https://i.ibb.co/d0y2LR63/e9ead04e3891a5583a4366d32d304120.jpg",
      "https://i.ibb.co/pv0Lj5HP/5a631ecd96d468908e4bf1713d772f14.jpg",
      "https://i.ibb.co/jvKbLtw3/b968a0a2a16269647dd528be237e6e0d.jpg"
    ],
    night: [
      "https://i.ibb.co/JR0xKJKh/f1ab34f2b9e17843af8bcca3d1ce454e.jpg",
      "https://i.ibb.co/spNjGJX8/3c5723638436c60fd380c05e8a2601ac.jpg",
      "https://i.ibb.co/JFSSW5Qb/b4e27d806ed6f2a50fa06ab3b64ac2c7.jpg",
      "https://i.ibb.co/KppkfDPX/29494527d7f67f6906c256a58a17532e.jpg",
      "https://i.ibb.co/Gv5Q2nsd/512a44422d33990847bba630bb5f0daf.jpg",
      "https://i.ibb.co/wNktQ2vv/3aa517e6d5c9ed1406c8c4a46a2fcc48.jpg",
      "https://i.ibb.co/d47n2h3X/6ea11e6928f719f257535ddcb511b8c7.jpg",
      "https://i.ibb.co/RpjdH8Kc/254842fb9cb5b510898531ea4ee4ee8f.jpg",
      "https://i.ibb.co/kgyJnj1F/b218958a765f93403efaf58a1dbe6838.jpg",
      "https://i.ibb.co/ymTdnPMB/e1fd3a4578816eed7326e8a73845fd85.jpg",
      "https://i.ibb.co/Zz95k3Tr/70f8e8bb5d63fc95dd23bac53ab9efeb.jpg",
      "https://i.ibb.co/1Yvw9VCm/ddfc7168420a9c38b438041e7b3f6179-1.jpg",
      "https://i.ibb.co/5WjC956Y/980d05d0bc485590930b77b62d238ec6.jpg",
      "https://i.ibb.co/60Z6cxzV/be3a1791358246e79cbe33d8308ba1f0.jpg",
      "https://i.ibb.co/v6hp5WVQ/416bb6465dfbcae9f07fb6d8278127a8.jpg",
      "https://i.ibb.co/9jdzKBw/76baef6b5db655f7880d226ca843780d.jpg",
      "https://i.ibb.co/Z1pFZ11c/3f5613aa6bae9fa367d879c2576acae8.jpg",
      "https://i.ibb.co/d0GNQFCx/af2547e7fd39bec15dc640537a1ba71a.jpg",
      "https://i.ibb.co/Kc8k6hxW/01a92cb28ec54a8e7af049361fa6e789.jpg",
      "https://i.ibb.co/C3LtBMCY/ed6a18dce42589edb7ac3a3d2f74f7e3.jpg"
    ]
  };

  const DAYLABEL = { fajr:"فجر", morning:"صباح", noon:"ظهر", afternoon:"عصر", dusk:"مغرب", night:"مساء" };

  const MOOD_ACCENT = {
    dawn:   { accent:"#C98BA0", accent2:"#E0C08A" },
    sunset: { accent:"#D98BAE", accent2:"#E8B87E" },
    night:  { accent:"#D9678F", accent2:"#E8A8C0" },
  };

  function buildTheme(mood){
    const m = MOOD_ACCENT[mood];
    return {
      card: "rgba(255,255,255,0.85)", cardBorder: "rgba(255,255,255,0.9)",
      text: "#3D3550", bubble: "rgba(255,255,255,0.92)", star: "#ffffff",
      accent: m.accent, accent2: m.accent2,
    };
  }

  
  const CAT_SOUNDS = [
    "meowww~ 💓",
    "meow meow~ :3",
    "=w= meow~",
    "3> meow meow~",
    ";3 meoww~",
    "meow~ 💓 :3",
    "mew mew~ =w=",
    "meowww~ ;3",
    "purrr~ :3",
    "meow~ 3>",
    "=w= meow meow~",
    "meoww~ 💓 3>",
    "nya~ :3",
    "meow? 3>",
  ];

  
  function getMood(daysLeft){
    if(daysLeft > 30) return "dawn";
    if(daysLeft > 7) return "sunset";
    return "night";
  }
  function getDaypart(hour, minute){
    const t = hour + minute/60;
    if(t >= (3 + 50/60) && t < 7) return "fajr";
    if(t >= 7 && t < 12) return "morning";
    if(t >= 12 && t < 16) return "noon";
    if(t >= 16 && t < 19) return "afternoon";
    if(t >= 19 && t < 20) return "dusk";
    return "night";
  }

  
  const DAYPART_ORDER = ["fajr","morning","noon","afternoon","dusk","night"];
  function getNextDaypart(daypart){
    const idx = DAYPART_ORDER.indexOf(daypart);
    if(idx === -1) return daypart;
    return DAYPART_ORDER[(idx+1) % DAYPART_ORDER.length];
  }
  function pickRandom(arr){
    return arr[Math.floor(Math.random()*arr.length)];
  }

  function heartSVG(color, size){
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+color+'">' +
      '<path d="M12 21s-6.7-4.35-9.3-8.1C1 10.2 1.4 6.6 4.4 5 6.9 3.7 9.8 4.6 12 7.4c2.2-2.8 5.1-3.7 7.6-2.4 3 1.6 3.4 5.2 1.7 7.9C18.7 16.65 12 21 12 21z"/></svg>';
  }

  
  let currentMood = null;
  let currentDaypart = null;
  let playing = false;

  const SLEEP_DAYPARTS = ['night','fajr'];
  const ZZZ_FRAMES = ["Zzz", "zZz", "zzZ"];

  
  function applyTheme(t){
    const root = document.documentElement.style;
    root.setProperty('--card-bg', t.card);
    root.setProperty('--card-border', t.cardBorder);
    root.setProperty('--text', t.text);
    root.setProperty('--accent', t.accent);
    root.setProperty('--accent2', t.accent2);
    root.setProperty('--bubble-bg', t.bubble);
    root.setProperty('--star-color', t.star);

    document.getElementById('tagline-heart').innerHTML = heartSVG(t.accent, 14);
    document.getElementById('name-heart').innerHTML = heartSVG(t.accent, 14);

    ['cat-ear-l','cat-ear-r','cat-head'].forEach(id=>{
      document.getElementById(id).setAttribute('fill', t.accent2);
    });
    ['cat-eye-l','cat-eye-r'].forEach(id=>{
      document.getElementById(id).setAttribute('fill', t.text);
    });
    ['cat-eye-l-closed','cat-eye-r-closed'].forEach(id=>{
      document.getElementById(id).setAttribute('stroke', t.text);
    });
    document.getElementById('cat-nose').setAttribute('fill', t.accent);
    document.getElementById('cat-whiskers').setAttribute('stroke', t.text);
  }

  
  let currentBgIndex = 0;

  function setBackgroundImage(daypart){
    const arr = IMAGES[daypart];
    currentBgIndex = Math.floor(Math.random()*arr.length);
    const url = arr[currentBgIndex];
    document.getElementById('bg-image').style.backgroundImage = 'url(' + url + ')';
  }

  function nextBackgroundImage(daypart){
    const arr = IMAGES[daypart];
    currentBgIndex = (currentBgIndex + 1) % arr.length;
    const url = arr[currentBgIndex];
    document.getElementById('bg-image').style.backgroundImage = 'url(' + url + ')';
  }

  function regenerateWaterDrops(){
    const box = document.getElementById('water-drops');
    if(box.childElementCount > 0) return;
    let svg = '<svg width="100%" height="100%" style="position:absolute; inset:0;">';
    svg += '<defs><filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">' +
           '<feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#ffffff" flood-opacity="0.4"/></filter></defs>';
    for(let i=0;i<10;i++){
      const x = Math.random()*100, y = Math.random()*100;
      const rx = Math.random()*3+2, ry = Math.random()*5+4;
      const rot = Math.random()*40-20;
      const op = (Math.random()*0.15+0.08).toFixed(2);
      svg += '<ellipse cx="'+x+'%" cy="'+y+'%" rx="'+rx+'" ry="'+ry+'" fill="rgba(255,255,255,0.5)" opacity="'+op+'" transform="rotate('+rot+' '+x+' '+y+')" filter="url(#dropShadow)"/>';
    }
    svg += '</svg>';
    box.innerHTML = svg;
  }

  let shootStarTimeoutId = null;
  const STAR_GLOW_COLORS = ['#FF8FC6', '#FFFFFF', '#8EC9FF', '#FFE28A'];

  function canVibrateStar(){
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  }

  
  
  
  
  let lastVibrateAt = 0;
  function vibrateThrottled(){
    const now = performance.now();
    if(now - lastVibrateAt < 60) return; 
    lastVibrateAt = now;
    if(canVibrateStar()){
      try{ navigator.vibrate(12); }catch(err){}
    }
  }

  
  const popWorkQueue = [];
  let popWorkRunning = false;
  const POP_WORK_BUDGET = 4; 
  function scheduleWork(fn){
    popWorkQueue.push(fn);
    if(!popWorkRunning){
      popWorkRunning = true;
      requestAnimationFrame(runPopWorkQueue);
    }
  }
  function runPopWorkQueue(){
    for(let i=0;i<POP_WORK_BUDGET && popWorkQueue.length;i++){
      const fn = popWorkQueue.shift();
      try{ fn(); }catch(err){}
    }
    if(popWorkQueue.length){
      requestAnimationFrame(runPopWorkQueue);
    }else{
      popWorkRunning = false;
    }
  }

  
  let cachedTimeEffectsRect = null;
  function getTimeEffectsRect(container){
    if(!cachedTimeEffectsRect) cachedTimeEffectsRect = container.getBoundingClientRect();
    return cachedTimeEffectsRect;
  }
  window.addEventListener('resize', ()=>{ cachedTimeEffectsRect = null; });

  function spawnStarShards(container, cx, cy, color){
    
    const shardCount = Math.floor(Math.random()*2)+4;
    const frag = document.createDocumentFragment();
    for(let i=0;i<shardCount;i++){
      const shard = document.createElement('div');
      shard.className = 'star-shard';
      const angle = (Math.PI*2*i/shardCount) + (Math.random()*0.5-0.25);
      const dist = Math.random()*24+16;
      const sx = Math.cos(angle)*dist;
      const sy = Math.sin(angle)*dist;
      shard.style.left = cx+'px';
      shard.style.top = cy+'px';
      const size = Math.random()*3+2;
      shard.style.width = size+'px';
      shard.style.height = size+'px';
      shard.style.background = color;
      shard.style.boxShadow = '0 0 5px '+color; 
      shard.style.setProperty('--sx', sx+'px');
      shard.style.setProperty('--sy', sy+'px');
      shard.style.animationDuration = (Math.random()*0.2+0.45)+'s';
      frag.appendChild(shard);
      setTimeout(()=> shard.remove(), 750);
    }
    container.appendChild(frag);
  }

  function createStar(container, opts){
    const { topMax=55, minOpacity=0.2, maxOpacity=1, sizeMin=9, sizeMax=16 } = opts || {};
    const s = document.createElement('div');
    s.className = 'sky-star';
    s.textContent = '⚝';
    s.style.left = (Math.random()*100)+'%';
    s.style.top = (Math.random()*topMax)+'%';
    const size = Math.random()*(sizeMax-sizeMin)+sizeMin;
    s.style.fontSize = size+'px';
    const color = STAR_GLOW_COLORS[Math.floor(Math.random()*STAR_GLOW_COLORS.length)];
    s.style.color = color;
    s.style.textShadow = '0 0 4px '+color+', 0 0 9px '+color+', 0 0 16px '+color;
    s.style.opacity = maxOpacity;
    s.style.animationDuration = (Math.random()*4+5)+'s';
    s.style.animationDelay = (Math.random()*4)+'s';

    let popped = false;
    let curTx = 0, curTy = 0; 

    function pop(viewportX, viewportY){
      if(popped || !container.isConnected) return;
      popped = true;
      s.style.pointerEvents = 'none';
      s.style.setProperty('--tx', curTx + 'px');
      s.style.setProperty('--ty', curTy + 'px');
      s.style.animation = 'starPop 0.18s ease-out forwards';
      vibrateThrottled();

      scheduleWork(()=>{
        const boxRect = getTimeEffectsRect(container);
        let cx, cy;
        if(viewportX != null){
          cx = viewportX - boxRect.left;
          cy = viewportY - boxRect.top;
        }else{
          const rect = s.getBoundingClientRect();
          cx = rect.left - boxRect.left + rect.width/2;
          cy = rect.top - boxRect.top + rect.height/2;
        }
        spawnStarShards(container, cx, cy, color);
      });

      
      const removeDelay = 150 + Math.random()*90;
      setTimeout(()=>{
        s.remove();
        const respawnDelay = 60 + Math.random()*220;
        setTimeout(()=>{
          if(container.isConnected) scheduleWork(()=> createStar(container, opts));
        }, respawnDelay);
      }, removeDelay);
    }
    s._popStar = pop;

    
    const MAX_PULL = 68; 
    const TAP_THRESHOLD = 9; 
    const LAUNCH_POWER = 9; 
    const FRICTION = 0.985; 
    const HIT_REACH = 24;
    const MAX_FLIGHT_MS = 900;
    const MIN_SPEED = 0.4;

    let dragging = false;
    let baseCx = 0, baseCy = 0; 
    let startClientX = 0, startClientY = 0;
    let pullX = 0, pullY = 0;

    function onPointerDown(e){
      if(popped) return;
      dragging = true;
      const rect = s.getBoundingClientRect();
      baseCx = rect.left + rect.width/2;
      baseCy = rect.top + rect.height/2;
      startClientX = e.clientX; startClientY = e.clientY;
      pullX = 0; pullY = 0;
      s.style.animation = 'none';
      s.style.willChange = 'transform';
      try{ s.setPointerCapture(e.pointerId); }catch(err){}
      s.addEventListener('pointermove', onPointerMove);
      s.addEventListener('pointerup', onPointerUp);
      s.addEventListener('pointercancel', onPointerCancel);
    }

    function onPointerMove(e){
      if(!dragging) return;
      let dx = e.clientX - startClientX;
      let dy = e.clientY - startClientY;
      const dist = Math.hypot(dx, dy);
      if(dist > MAX_PULL){
        const scale = MAX_PULL / dist;
        dx *= scale; dy *= scale;
      }
      pullX = dx; pullY = dy;
      curTx = dx; curTy = dy;
      s.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }

    function endDragListeners(){
      dragging = false;
      s.removeEventListener('pointermove', onPointerMove);
      s.removeEventListener('pointerup', onPointerUp);
      s.removeEventListener('pointercancel', onPointerCancel);
    }

    function onPointerCancel(){
      endDragListeners();
      if(popped) return;
      curTx = 0; curTy = 0;
      s.style.transform = '';
      s.style.animation = '';
    }

    function onPointerUp(){
      endDragListeners();
      if(popped) return;
      const pullDist = Math.hypot(pullX, pullY);
      if(pullDist < TAP_THRESHOLD){
        curTx = 0; curTy = 0;
        s.style.transform = '';
        s.style.animation = '';
        pop();
        return;
      }
      
      const speed = (pullDist / MAX_PULL) * LAUNCH_POWER;
      const vx = -(pullX / pullDist) * speed;
      const vy = -(pullY / pullDist) * speed;
      launchStar(vx, vy);
    }

    function launchStar(vx, vy){
      
      const boxRect = getTimeEffectsRect(container);
      const others = [];
      const otherEls = container.querySelectorAll('.sky-star');
      for(let i=0;i<otherEls.length;i++){
        const el = otherEls[i];
        if(el === s || !el._popStar) continue;
        const r = el.getBoundingClientRect();
        others.push({ el, cx: r.left + r.width/2, cy: r.top + r.height/2, reach: HIT_REACH + Math.max(r.width, r.height)/2 });
      }

      let curVx = vx, curVy = vy;
      const startTime = performance.now();
      let lastTime = startTime;
      const minX = boxRect.left - 40, maxX = boxRect.right + 40;
      const minY = boxRect.top - 40, maxY = boxRect.bottom + 40;

      function step(now){
        if(popped) return;
        const dt = Math.min(32, now - lastTime) / 16.7;
        lastTime = now;

        curVx *= FRICTION; curVy *= FRICTION;
        curTx += curVx * dt;
        curTy += curVy * dt;
        s.style.transform = 'translate(' + curTx + 'px,' + curTy + 'px)';

        const curCx = baseCx + curTx;
        const curCy = baseCy + curTy;

        for(let i=others.length-1;i>=0;i--){
          const o = others[i];
          if(Math.hypot(curCx - o.cx, curCy - o.cy) <= o.reach){
            o.el._popStar(o.cx, o.cy);
            others.splice(i, 1);
          }
        }

        const elapsed = now - startTime;
        const speed = Math.hypot(curVx, curVy);
        const outOfBounds = curCx < minX || curCx > maxX || curCy < minY || curCy > maxY;
        if(elapsed > MAX_FLIGHT_MS || speed < MIN_SPEED || outOfBounds){
          pop(curCx, curCy);
          return;
        }
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    s.addEventListener('pointerdown', onPointerDown);

    container.appendChild(s);
    return s;
  }

  
  function getStarTopLimit(fallback){
    const bar = document.querySelector('.progress-track');
    if(!bar) return fallback;
    const rect = bar.getBoundingClientRect();
    if(!window.innerHeight) return fallback;
    const pct = (rect.top / window.innerHeight) * 100 - 6;
    if(!isFinite(pct) || pct <= 0) return fallback;
    return Math.min(fallback, pct);
  }

  function spawnStars(container, count, opts){
    for(let i=0;i<count;i++) createStar(container, opts);
  }

  function spawnShootStar(container){
    const shoot = document.createElement('div');
    shoot.className = 'shoot-star';
    const startTop = Math.random()*28+3;
    const startLeft = Math.random()*45+3;
    const dx = Math.random()*140+160;
    const dy = Math.random()*70+55;
    const angle = Math.atan2(dy,dx) * 180/Math.PI;
    const dur = (Math.random()*0.3+0.5).toFixed(2);
    const color = STAR_GLOW_COLORS[Math.floor(Math.random()*STAR_GLOW_COLORS.length)];
    shoot.style.top = startTop+'%';
    shoot.style.left = startLeft+'%';
    shoot.style.setProperty('--dx', dx+'px');
    shoot.style.setProperty('--dy', dy+'px');
    shoot.style.setProperty('--trail-angle', angle+'deg');
    shoot.style.setProperty('--dur', dur+'s');
    shoot.style.setProperty('--trail-color', color);
    shoot.style.background = color;
    shoot.style.boxShadow = '0 0 6px 2px '+color+', 0 0 14px 4px '+color+'99, 0 0 24px 7px '+color+'55';
    container.appendChild(shoot);
    setTimeout(()=> shoot.remove(), dur*1000+300);
  }

  function scheduleShootStars(container, minMs, maxMs){
    const delay = minMs + Math.random()*(maxMs-minMs);
    shootStarTimeoutId = setTimeout(()=>{
      if(!document.hidden) spawnShootStar(container);
      scheduleShootStars(container, minMs, maxMs);
    }, delay);
  }

  function renderTimeEffects(daypart){
    const box = document.getElementById('time-effects');
    box.innerHTML = '';
    if(shootStarTimeoutId){ clearTimeout(shootStarTimeoutId); shootStarTimeoutId = null; }

    if(daypart === 'night'){
      spawnStars(box, 150, { topMax:getStarTopLimit(75), minOpacity:0.28, maxOpacity:1, sizeMin:10, sizeMax:17 });
      scheduleShootStars(box, 3200, 6500);
    } else if(daypart === 'fajr'){
      spawnStars(box, 85, { topMax:getStarTopLimit(55), minOpacity:0.15, maxOpacity:0.85, sizeMin:8, sizeMax:14 });
      scheduleShootStars(box, 4500, 8500);
      const glow = document.createElement('div');
      glow.className = 'fajr-horizon';
      box.appendChild(glow);
    } else if(daypart === 'morning' || daypart === 'noon'){
      const ray = document.createElement('div');
      ray.className = 'sun-ray';
      box.appendChild(ray);
    } else if(daypart === 'afternoon' || daypart === 'dusk'){
      const color = daypart === 'afternoon' ? '#F4C77E' : '#E8935E';
      for(let i=0;i<16;i++){
        const p = document.createElement('div');
        p.className = 'float-particle';
        p.style.left = (Math.random()*100)+'%';
        const size = Math.random()*3+2;
        p.style.width = size+'px';
        p.style.height = size+'px';
        p.style.background = color;
        p.style.animationDuration = (Math.random()*5+6)+'s';
        p.style.animationDelay = (Math.random()*6)+'s';
        box.appendChild(p);
      }
      if(daypart === 'dusk'){
        spawnStars(box, 75, { topMax:getStarTopLimit(50), minOpacity:0.15, maxOpacity:0.8, sizeMin:8, sizeMax:14 });
        scheduleShootStars(box, 4800, 9000);
      }
    }
  }

  
  function updateDayNightIcon(daypart){
    const isBright = (daypart === 'morning' || daypart === 'noon' || daypart === 'afternoon' || daypart === 'dusk');
    const icon = isBright ? ICONS.sun : ICONS.moon;
    document.getElementById('daynight-icon-1').innerHTML = icon;
    document.getElementById('daynight-icon-2').innerHTML = icon;
    const label = document.getElementById('daypart-label');
    if(label) label.textContent = DAYLABEL[daypart] + ' — الشهر المميز مالتنا';
  }

  
  function spawnCatNote(button){
    const notes = ['♪', '♫', '♬'];
    const note = document.createElement('span');
    note.textContent = notes[Math.floor(Math.random() * notes.length)];
    note.className = 'note-pop';
    note.style.top = '-2px';
    note.style.left = (30 + Math.random() * 40) + '%';
    note.style.fontSize = (13 + Math.random() * 5) + 'px';
    note.style.color = 'var(--accent)';
    note.style.setProperty('--note-dx', (Math.random() * 16 - 8) + 'px');
    button.appendChild(note);
    note.addEventListener('animationend', ()=> note.remove());
  }

  let musicNotesInterval = null;
  function startMusicNotes(){
    if(musicNotesInterval) return;
    const cat1Btn = document.getElementById('cat-button');
    const cat2Btn = document.getElementById('cat2-button');
    musicNotesInterval = setInterval(()=>{
      spawnCatNote(cat1Btn);
      spawnCatNote(cat2Btn);
    }, 550);
  }
  function stopMusicNotes(){
    if(musicNotesInterval){ clearInterval(musicNotesInterval); musicNotesInterval = null; }
  }

  
  function spawnWaterDrop(container){
    if(document.hidden) return;
    const drop = document.createElement('span');
    drop.textContent = '💧';
    drop.className = 'drop-pop';
    drop.style.left = '4px';
    drop.style.bottom = '14px';
    drop.style.setProperty('--drop-dx', (Math.random() * 6 - 8) + 'px');
    container.appendChild(drop);
    drop.addEventListener('animationend', ()=> drop.remove());
  }

  let wateringTimerId = null;
  function runWateringIdle(){
    if(cat2.busy || cat2.sleeping || cat2.beingPetted || SLEEP_DAYPARTS.includes(currentDaypart)){
      scheduleNextWatering();
      return;
    }
    cat2.busy = true;
    clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat2.arriveTimeoutId);
    cat2.pauseMessages();
    cat2.hideBubble();

    const fx = document.getElementById('cat2-water-fx');
    fx.style.opacity = '1';
    fx.classList.add('watering-active');

    const dropInterval = setInterval(()=> spawnWaterDrop(fx), 380);

    setTimeout(()=>{
      clearInterval(dropInterval);
      fx.classList.remove('watering-active');
      fx.style.opacity = '0';
      cat2.busy = false;
      cat2.resumeMessages();
      scheduleNextWalk(cat2, cat1);
      scheduleNextWatering();
    }, 3800);
  }
  function scheduleNextWatering(){
    clearTimeout(wateringTimerId);
    const delay = 26000 + Math.random() * 34000;
    wateringTimerId = setTimeout(runWateringIdle, delay);
  }
  function triggerImmediateWatering(){
    clearTimeout(wateringTimerId);
    setTimeout(runWateringIdle, 500);
  }

  function spawnCatHeart(button){
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const heart = document.createElement('span');
    heart.innerHTML = heartSVG(accent, 14);
    heart.style.position = 'absolute';
    heart.style.top = '2px';
    heart.style.left = (35 + Math.random() * 30) + '%';
    heart.style.pointerEvents = 'none';
    heart.className = 'heart-pop';
    button.appendChild(heart);
    heart.addEventListener('animationend', ()=> heart.remove());
  }

  function attachPetting(button, handlers){
    let lastPet = 0;
    function onPetMove(){
      if(handlers.isDragging && handlers.isDragging()) return;
      const now = Date.now();
      if(now - lastPet < 350) return;
      lastPet = now;
      spawnCatHeart(button);
    }
    function onPetStart(){
      if(handlers.isDragging && handlers.isDragging()) return;
      if(handlers.onStart) handlers.onStart();
      onPetMove();
    }
    function onPetEnd(){
      if(handlers.onEnd) handlers.onEnd();
    }
    button.addEventListener('pointerdown', onPetStart);
    button.addEventListener('pointermove', onPetMove);
    button.addEventListener('pointerleave', onPetEnd);
    button.addEventListener('pointerup', onPetEnd);
    button.addEventListener('pointercancel', onPetEnd);
  }

  
  const CAT_SPRITE_WIDTH = 72;
  const WALK_SPEED_PX_S = 55;

  function getStageBounds(){
    const stage = document.getElementById('cat-stage');
    const stageWidth = stage.clientWidth || 320;
    const pad = 8;
    return { min: pad, max: Math.max(pad, stageWidth - CAT_SPRITE_WIDTH - pad) };
  }
  function clampToBounds(x){
    const b = getStageBounds();
    return Math.min(b.max, Math.max(b.min, x));
  }

  
  const DRAG_SLOW_SPEED = 260;
  const DRAG_FAST_SPEED = 620;
  const THROW_HARD_SPEED = 950;
  const GRAVITY = 2400;
  const BOUNCE_DAMPING = 0.42;
  const WALL_DAMPING = 0.5;
  const LANDED_VELOCITY_EPS = 55;

  function getCeilingLimit(){
    const marker = document.getElementById('ceiling-marker');
    const stage = document.getElementById('cat-stage');
    if(!marker || !stage) return 220;
    const markerRect = marker.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const room = stageRect.top - markerRect.bottom - CAT_SPRITE_WIDTH * 0.9 - 12;
    return Math.max(50, room);
  }

  function simulateThrow(mover, startVx, startVy, onLand){
    let x = mover.getX();
    let y = -mover.getY();
    let vx = startVx, vy = startVy;
    let last = performance.now();
    function frame(now){
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      vy -= GRAVITY * dt;
      x += vx * dt;
      y += vy * dt;
      const b = getStageBounds();
      const ceiling = getCeilingLimit();
      if(x < b.min){ x = b.min; vx = -vx * WALL_DAMPING; mover.setFacing(1); }
      if(x > b.max){ x = b.max; vx = -vx * WALL_DAMPING; mover.setFacing(-1); }
      if(y > ceiling){ y = ceiling; if(vy > 0) vy = -vy * 0.35; }
      let landed = false;
      if(y <= 0){
        y = 0;
        if(Math.abs(vy) < LANDED_VELOCITY_EPS){
          vy = 0; vx *= 0.5;
          if(Math.abs(vx) < 30) landed = true;
        } else {
          vy = -vy * BOUNCE_DAMPING;
          vx *= 0.82;
        }
      }
      mover.setXY(x, -y, 'none');
      if(!landed){ requestAnimationFrame(frame); }
      else { mover.setXY(clampToBounds(x), 0, 'none'); if(onLand) onLand(); }
    }
    requestAnimationFrame(frame);
  }

  function makeMover(wrapEl, svgEl){
    let x = 0, y = 0, facing = 1, lean = 0;
    function applyWrapTransform(){
      wrapEl.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }
    function applyTransform(){
      svgEl.style.transform = (facing === -1 ? 'scaleX(-1) ' : '') + 'translateX(' + lean + 'px)';
    }
    function place(px, py){
      x = px; if(py !== undefined) y = py;
      wrapEl.style.transition = 'none';
      applyWrapTransform();
    }
    function moveTo(px, durationSec, py){
      x = px; if(py !== undefined) y = py;
      wrapEl.style.transition = 'transform ' + durationSec.toFixed(2) + 's ease-in-out';
      applyWrapTransform();
    }
    function setFacing(f){
      if(f === facing) return;
      facing = f;
      applyTransform();
    }
    function setLean(px){
      lean = px;
      applyTransform();
    }
    function setXY(px, py, transitionCss){
      x = px; y = py;
      wrapEl.style.transition = transitionCss === undefined ? 'none' : transitionCss;
      applyWrapTransform();
    }
    return { place, moveTo, setFacing, setLean, setXY, getX: ()=> x, getY: ()=> y };
  }

  function createCat(opts){
    let intervalId = null;
    let hideTimeoutId = null;
    let msgIndex = Math.floor(Math.random() * opts.sounds.length);
    let sleeping = false;
    let zzzIndex = 0;
    let beingPetted = false;
    let busy = false;
    let walkTimeoutId = null;
    let arriveTimeoutId = null;
    let isWalking = false;
    let peer = null;
    let catObj = null;

    const buttonEl = document.getElementById(opts.buttonId);
    const wrapEl = document.getElementById(opts.wrapId);
    const svgEl = buttonEl.querySelector('svg');
    const mover = makeMover(wrapEl, svgEl);

    
    let dragging = false;
    let dragConfirmed = false;
    let dragPointerId = null;
    let dragOriginX = 0, dragOriginY = 0;
    let dragStartClientX = 0, dragStartClientY = 0;
    let dragLastClientX = 0, dragLastClientY = 0, dragLastT = 0;
    let dragVX = 0, dragVY = 0;
    let lastDragHeartTime = 0;
    let wasShakenHard = false;

    function clearTimer(){
      if(intervalId){ clearInterval(intervalId); clearTimeout(intervalId); intervalId = null; }
      if(hideTimeoutId){ clearTimeout(hideTimeoutId); hideTimeoutId = null; }
    }
    function hideBubbleNow(){
      document.getElementById(opts.bubbleId).style.opacity = 0;
    }
    function showBubbleText(text){
      const bubble = document.getElementById(opts.bubbleId);
      bubble.style.opacity = 0;
      setTimeout(()=>{
        bubble.textContent = text;
        bubble.style.opacity = 1;
      }, 200);
    }
    function setEyesVisual(closed){
      document.getElementById(opts.eyeL).style.display = closed ? 'none' : '';
      document.getElementById(opts.eyeR).style.display = closed ? 'none' : '';
      document.getElementById(opts.eyeLClosed).style.display = closed ? '' : 'none';
      document.getElementById(opts.eyeRClosed).style.display = closed ? '' : 'none';
      if(opts.lashesOpen) document.getElementById(opts.lashesOpen).style.display = closed ? 'none' : '';
      if(opts.lashesClosed) document.getElementById(opts.lashesClosed).style.display = closed ? '' : 'none';
    }
    function setEarsVisual(down){
      document.getElementById(opts.earL).classList.toggle('ear-down', down);
      document.getElementById(opts.earR).classList.toggle('ear-down', down);
    }
    function setBlush(on){
      if(!opts.blushId) return;
      document.getElementById(opts.blushId).style.display = on ? '' : 'none';
    }
    function setKissMark(on, side){
      if(!opts.kissMarkId) return;
      const el = document.getElementById(opts.kissMarkId);
      if(on){
        const x = side === 'right' ? 65 : 35;
        el.setAttribute('transform', 'translate(' + x + ',49)');
      }
      el.style.display = on ? '' : 'none';
    }
    function setSleeping(s){
      sleeping = s;
      setEyesVisual(s);
    }
    function setDizzy(on){
      if(!opts.dizzyRingId) return;
      const ring = document.getElementById(opts.dizzyRingId);
      ring.style.display = on ? '' : 'none';
      ring.classList.toggle('spin-active', on);
    }
    function setEyesClosedTemp(on){
      if(sleeping) return;
      setEyesVisual(on);
    }
    
    let pettingWatchdogId = null;
    function applyPettingVisual(petting, withWatchdog){
      if(withWatchdog === undefined) withWatchdog = true;
      beingPetted = petting;
      setEarsVisual(petting);
      if(!sleeping) setEyesVisual(petting);
      clearTimeout(pettingWatchdogId);
      if(petting && withWatchdog){
        
        pettingWatchdogId = setTimeout(()=>{ applyPettingVisual(false); }, 4000);
      }
    }
    function startZzz(){
      setSleeping(true);
      zzzIndex = 0;
      showBubbleText(ZZZ_FRAMES[zzzIndex]);
      clearTimer();
      intervalId = setInterval(()=>{
        zzzIndex = (zzzIndex + 1) % ZZZ_FRAMES.length;
        showBubbleText(ZZZ_FRAMES[zzzIndex]);
      }, 1400);
    }
    function showRandomMessage(){
      if(document.hidden) return;
      msgIndex = Math.floor(Math.random() * opts.sounds.length);
      showBubbleText(opts.sounds[msgIndex]);
      clearTimeout(hideTimeoutId);
      hideTimeoutId = setTimeout(hideBubbleNow, 4500);
    }
    function startAwakeMessages(){
      setSleeping(false);
      clearTimer();
      hideBubbleNow();
      
      intervalId = setTimeout(function firstMessage(){
        showRandomMessage();
        intervalId = setInterval(showRandomMessage, 40000);
      }, 3000 + Math.random() * 4000);
    }
    function reset(daypart, prevDaypart){
      cancelDrag();
      setDizzy(false);
      busy = false;
      isWalking = false;
      setBlush(false);
      setKissMark(false);
      mover.setLean(0);
      mover.setXY(clampToBounds(mover.getX()), 0, 'none');
      clearTimeout(walkTimeoutId);
      clearTimeout(arriveTimeoutId);
      if(SLEEP_DAYPARTS.includes(daypart)){
        startZzz();
      } else {
        startAwakeMessages();
      }
    }

    let clickPendingTimer = null;
    let doubleClickCallback = null;
    function handleSingleClick(){
      if(busy) return;
      if(sleeping){
        return;
      }
      msgIndex = (msgIndex + 1) % opts.sounds.length;
      clearTimer();
      showBubbleText(opts.sounds[msgIndex]);
      hideTimeoutId = setTimeout(hideBubbleNow, 4500);
      intervalId = setInterval(showRandomMessage, 40000);
    }
    buttonEl.addEventListener('click', ()=>{
      if(longPressFired){ longPressFired = false; return; }
      if(clickPendingTimer){
        clearTimeout(clickPendingTimer);
        clickPendingTimer = null;
        if(doubleClickCallback) doubleClickCallback();
        return;
      }
      clickPendingTimer = setTimeout(()=>{
        clickPendingTimer = null;
        handleSingleClick();
      }, 300);
    });

    let longPressTimer = null;
    let longPressFired = false;
    let longPressCallback = null;
    function startLongPress(){
      longPressFired = false;
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(()=>{
        longPressFired = true;
        if(longPressCallback) longPressCallback();
      }, 1000);
    }
    function cancelLongPress(){
      clearTimeout(longPressTimer);
    }
    buttonEl.addEventListener('pointerdown', startLongPress);
    buttonEl.addEventListener('pointerup', cancelLongPress);
    buttonEl.addEventListener('pointerleave', cancelLongPress);
    buttonEl.addEventListener('pointercancel', cancelLongPress);

    attachPetting(buttonEl, {
      onStart: ()=> applyPettingVisual(true),
      onEnd: ()=> applyPettingVisual(false),
      isDragging: ()=> dragConfirmed
    });

    
    function dragUpdateMood(speed){
      if(speed >= DRAG_FAST_SPEED){
        setDizzy(true);
        setEyesClosedTemp(false);
        wasShakenHard = true;
      } else if(speed <= DRAG_SLOW_SPEED){
        setDizzy(false);
        setEyesClosedTemp(true);
        const now = performance.now();
        if(now - lastDragHeartTime > 260){
          lastDragHeartTime = now;
          spawnCatHeart(buttonEl);
        }
      } else {
        setDizzy(false);
        setEyesClosedTemp(false);
      }
    }
    function dragClearMood(){
      setDizzy(false);
      setEyesClosedTemp(false);
    }
    function cancelDrag(){
      if(!dragging) return;
      dragging = false;
      dragConfirmed = false;
      try{ buttonEl.releasePointerCapture(dragPointerId); }catch(err){}
      buttonEl.classList.remove('being-dragged');
      dragClearMood();
    }
    function onDragPointerDown(e){
      if(e.pointerType === 'mouse' && e.button !== 0) return;
      const eligible = !SLEEP_DAYPARTS.includes(currentDaypart) && !sleeping && !busy && peer && !peer.busy;
      if(!eligible) return;
      dragging = true;
      dragConfirmed = false;
      wasShakenHard = false;
      dragPointerId = e.pointerId;
      dragOriginX = mover.getX();
      dragOriginY = mover.getY();
      dragStartClientX = dragLastClientX = e.clientX;
      dragStartClientY = dragLastClientY = e.clientY;
      dragLastT = performance.now();
      dragVX = 0; dragVY = 0;
    }
    function onDragPointerMove(e){
      if(!dragging || e.pointerId !== dragPointerId) return;
      const now = performance.now();
      const dt = Math.max(0.001, (now - dragLastT) / 1000);
      const dx = e.clientX - dragLastClientX;
      const dy = e.clientY - dragLastClientY;
      const instVx = dx / dt;
      const instVy = -dy / dt;
      dragVX = dragVX * 0.5 + instVx * 0.5;
      dragVY = dragVY * 0.5 + instVy * 0.5;
      dragLastClientX = e.clientX; dragLastClientY = e.clientY; dragLastT = now;

      if(!dragConfirmed){
        const totalMoved = Math.hypot(e.clientX - dragStartClientX, e.clientY - dragStartClientY);
        if(totalMoved < 9) return;
        dragConfirmed = true;
        try{ buttonEl.setPointerCapture(dragPointerId); }catch(err){}
        clearTimeout(longPressTimer);
        longPressFired = true;
        if(clickPendingTimer){ clearTimeout(clickPendingTimer); clickPendingTimer = null; }
        clearTimeout(pettingWatchdogId);
        beingPetted = false;
        setEarsVisual(false);
        busy = true;
        isWalking = false;
        clearTimeout(walkTimeoutId);
        clearTimeout(arriveTimeoutId);
        clearTimer();
        hideBubbleNow();
        setBlush(false);
        setKissMark(false);
        buttonEl.classList.add('being-dragged');
      }

      const b = getStageBounds();
      const ceiling = getCeilingLimit();
      const originHeight = -dragOriginY;
      let newX = dragOriginX + (e.clientX - dragStartClientX);
      let newY = originHeight - (e.clientY - dragStartClientY);
      newX = Math.min(b.max, Math.max(b.min, newX));
      newY = Math.min(ceiling, Math.max(0, newY));
      mover.setXY(newX, -newY, 'none');
      dragUpdateMood(Math.hypot(dragVX, dragVY));
    }
    function onDragPointerUp(e){
      if(!dragging || e.pointerId !== dragPointerId) return;
      dragging = false;
      try{ buttonEl.releasePointerCapture(dragPointerId); }catch(err){}
      if(!dragConfirmed){
        return; 
      }
      dragConfirmed = false;
      const speed = Math.hypot(dragVX, dragVY);
      const isHardThrow = speed >= THROW_HARD_SPEED;
      const staysDizzy = wasShakenHard && !isHardThrow;
      if(!staysDizzy) dragClearMood();
      const releaseVX = Math.max(-1150, Math.min(1150, dragVX));
      const releaseVY = Math.max(-250, Math.min(1500, dragVY));
      const other = peer;
      simulateThrow(mover, releaseVX, releaseVY, ()=>{
        buttonEl.classList.remove('being-dragged');
        mover.setFacing(1);
        if(isHardThrow && other && !other.sleeping && !SLEEP_DAYPARTS.includes(currentDaypart)){
          runInjuryComfortScene(catObj, other);
        } else if(staysDizzy){
          setDizzy(true);
          setEyesClosedTemp(false);
          showBubbleText('😵');
          setTimeout(()=>{
            setDizzy(false);
            hideBubbleNow();
            busy = false;
            if(SLEEP_DAYPARTS.includes(currentDaypart)) startZzz(); else startAwakeMessages();
            scheduleNextWalk(catObj, other);
          }, 2600);
        } else {
          busy = false;
          if(SLEEP_DAYPARTS.includes(currentDaypart)) startZzz(); else startAwakeMessages();
          scheduleNextWalk(catObj, other);
        }
      });
    }
    function onDragPointerCancel(e){ onDragPointerUp(e); }

    buttonEl.addEventListener('pointerdown', onDragPointerDown);
    buttonEl.addEventListener('pointermove', onDragPointerMove);
    buttonEl.addEventListener('pointerup', onDragPointerUp);
    buttonEl.addEventListener('pointercancel', onDragPointerCancel);

    catObj = {
      mover, buttonEl,
      reset, setBlush, setKissMark, setDizzy, setEyesClosedTemp,
      get busy(){ return busy; },
      set busy(v){ busy = v; },
      get sleeping(){ return sleeping; },
      get beingPetted(){ return beingPetted; },
      get walkTimeoutId(){ return walkTimeoutId; },
      set walkTimeoutId(v){ walkTimeoutId = v; },
      get arriveTimeoutId(){ return arriveTimeoutId; },
      set arriveTimeoutId(v){ arriveTimeoutId = v; },
      get isWalking(){ return isWalking; },
      set isWalking(v){ isWalking = v; },
      pauseMessages: clearTimer,
      resumeMessages: ()=>{ if(SLEEP_DAYPARTS.includes(currentDaypart)) startZzz(); else startAwakeMessages(); },
      showTempBubble: (text)=>{ clearTimer(); showBubbleText(text); },
      stopPetting: ()=>{ if(beingPetted) applyPettingVisual(false); },
      setPettedVisual: (v)=> applyPettingVisual(v, false),
      hideBubble: hideBubbleNow,
      setLongPress: (cb)=>{ longPressCallback = cb; },
      setDoubleClick: (cb)=>{ doubleClickCallback = cb; },
      setPeer: (p)=>{ peer = p; },
      cancelDrag
    };
    return catObj;
  }

  const cat1 = createCat({
    wrapId: 'cat1-wrap', bubbleId: 'cat-bubble', buttonId: 'cat-button',
    earL: 'cat-ear-l', earR: 'cat-ear-r',
    eyeL: 'cat-eye-l', eyeR: 'cat-eye-r',
    eyeLClosed: 'cat-eye-l-closed', eyeRClosed: 'cat-eye-r-closed',
    dizzyEyesId: 'cat-eyes-dizzy', dizzyRingId: 'cat-dizzy-ring',
    blushId: 'cat-blush', kissMarkId: 'cat-kissmark',
    sounds: CAT_SOUNDS
  });
  const cat2 = createCat({
    wrapId: 'cat2-wrap', bubbleId: 'cat2-bubble', buttonId: 'cat2-button',
    earL: 'cat2-ear-l', earR: 'cat2-ear-r',
    eyeL: 'cat2-eye-l', eyeR: 'cat2-eye-r',
    eyeLClosed: 'cat2-eye-l-closed', eyeRClosed: 'cat2-eye-r-closed',
    lashesOpen: 'cat2-lashes-open',
    dizzyEyesId: 'cat2-eyes-dizzy', dizzyRingId: 'cat2-dizzy-ring',
    blushId: 'cat2-blush', kissMarkId: 'cat2-kissmark',
    sounds: CAT_SOUNDS
  });
  cat1.setPeer(cat2);
  cat2.setPeer(cat1);

  (function placeCatsInitially(){
    const b = getStageBounds();
    cat1.mover.place(b.min + (b.max - b.min) * 0.15);
    cat2.mover.place(b.min + (b.max - b.min) * 0.72);
  })();

  
  const CHAIR_WIDTH = 34;
  const CHAIR_GAP = 60;
  function getChairSitX(forCat){
    const b = getStageBounds();
    const rightX = b.max;
    const leftX = clampToBounds(b.max - CHAIR_GAP);
    return forCat === cat2 ? rightX : leftX;
  }
  function positionChairs(){
    const leftX = getChairSitX(cat1);
    const rightX = getChairSitX(cat2);
    document.getElementById('cat-chair-1').style.transform = 'translateX(' + (leftX + CAT_SPRITE_WIDTH / 2 - CHAIR_WIDTH / 2) + 'px)';
    document.getElementById('cat-chair-2').style.transform = 'translateX(' + (rightX + CAT_SPRITE_WIDTH / 2 - CHAIR_WIDTH / 2) + 'px)';
  }
  positionChairs();

  function performManualPat(patterCat, pattedCat, rub){
    if(cat1.busy || cat2.busy) return;
    cat1.busy = true; cat2.busy = true;

    setHandColor(patterCat);
    const hand = document.getElementById('pat-hand');
    const x = pattedCat.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7;
    const baseY = 56;
    hand.style.transform = 'translateX(' + x + 'px)';
    hand.style.bottom = baseY + 'px';
    hand.style.opacity = '1';
    pattedCat.setBlush(true);

    const startTime = performance.now();
    const durationMs = rub ? 3000 : 1400;
    const bounceCount = rub ? 7 : 2;
    const amplitude = rub ? 5 : 8;
    function frame(now){
      const t = Math.min(1, (now - startTime) / durationMs);
      const y = baseY - Math.abs(Math.sin(Math.PI * bounceCount * t)) * amplitude;
      hand.style.bottom = y + 'px';
      if(t < 1){ requestAnimationFrame(frame); }
      else {
        hand.style.bottom = baseY + 'px';
        hand.style.opacity = '0';
        pattedCat.setBlush(false);
        cat1.busy = false; cat2.busy = false;
      }
    }
    requestAnimationFrame(frame);
  }

  cat2.setLongPress(()=> performManualPat(cat1, cat2, true));
  cat1.setLongPress(()=> performManualPat(cat2, cat1, true));

  let continuousPatting = false;
  let continuousPatRAF = null;
  let continuousPattedCat = null;

  function startContinuousPat(patterCat, pattedCat){
    if(continuousPatting) return;
    continuousPatting = true;
    continuousPattedCat = pattedCat;
    cat1.busy = true; cat2.busy = true;

    setHandColor(patterCat);
    const hand = document.getElementById('pat-hand');
    const baseX = pattedCat.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7;
    const baseY = 56;
    hand.style.bottom = baseY + 'px';
    hand.style.opacity = '1';
    pattedCat.setBlush(true);
    pattedCat.setPettedVisual(true);
    pattedCat.showTempBubble('^w^');
    spawnCatHeart(pattedCat.buttonEl);

    const startTime = performance.now();
    let lastHeartAt = startTime;
    function frame(now){
      if(!continuousPatting) return;
      const t = (now - startTime) / 1000;
      const x = baseX + Math.sin(t * 1.1) * 11;
      hand.style.transform = 'translateX(' + x + 'px)';
      if(now - lastHeartAt > 600){
        lastHeartAt = now;
        spawnCatHeart(pattedCat.buttonEl);
      }
      continuousPatRAF = requestAnimationFrame(frame);
    }
    continuousPatRAF = requestAnimationFrame(frame);
  }

  function stopContinuousPat(){
    if(!continuousPatting) return;
    continuousPatting = false;
    if(continuousPatRAF){ cancelAnimationFrame(continuousPatRAF); continuousPatRAF = null; }
    const hand = document.getElementById('pat-hand');
    hand.style.opacity = '0';
    if(continuousPattedCat){
      continuousPattedCat.setBlush(false);
      continuousPattedCat.setPettedVisual(false);
      continuousPattedCat.hideBubble();
    }
    continuousPattedCat = null;
    cat1.busy = false; cat2.busy = false;
  }

  cat2.setDoubleClick(()=>{
    if(continuousPatting){
      stopContinuousPat();
    } else {
      startContinuousPat(cat1, cat2);
    }
  });
  cat1.setDoubleClick(()=>{
    if(continuousPatting){
      stopContinuousPat();
    } else {
      startContinuousPat(cat2, cat1);
    }
  });


  ['touchend', 'touchcancel', 'mouseup', 'pointerup', 'pointercancel'].forEach(evt=>{
    document.addEventListener(evt, ()=>{
      cat1.stopPetting();
      cat2.stopPetting();
    }, { passive: true });
  });

  window.addEventListener('resize', ()=>{
    [cat1, cat2].forEach(cat=>{
      const b = getStageBounds();
      const x = cat.mover.getX();
      if(x < b.min || x > b.max) cat.mover.place(clampToBounds(x));
    });
    positionChairs();
  });

  
  const PERSONAL_SPACE = 85;
  const CROSS_CHANCE = 0.3;

  function farSideTarget(otherX, minGap, extra){
    const b = getStageBounds();
    const spaceLeft = otherX - b.min;
    const spaceRight = b.max - otherX;
    const dir = spaceRight >= spaceLeft ? 1 : -1;
    return clampToBounds(otherX + dir * (minGap + Math.random() * extra));
  }

  function pickWalkTarget(cat, otherCat){
    const b = getStageBounds();
    const myX = cat.mover.getX();
    const otherX = otherCat.mover.getX();
    const currentGap = Math.abs(myX - otherX);

    
    if(currentGap < PERSONAL_SPACE){
      return farSideTarget(otherX, PERSONAL_SPACE + 20, 70);
    }

    
    if(Math.random() < CROSS_CHANCE){
      const dir = myX <= otherX ? 1 : -1;
      return clampToBounds(otherX + dir * (PERSONAL_SPACE + Math.random() * 70));
    }

    
    let t = b.min + Math.random() * (b.max - b.min);
    if(Math.abs(t - otherX) < PERSONAL_SPACE){
      t = farSideTarget(otherX, PERSONAL_SPACE, 70);
    }
    return t;
  }

  function walkCatTo(cat, targetX, onArrive){
    cat.isWalking = true;
    const fromX = cat.mover.getX();
    const distance = Math.abs(targetX - fromX);
    const duration = Math.max(0.5, distance / WALK_SPEED_PX_S);
    cat.mover.setFacing(targetX >= fromX ? 1 : -1);
    cat.mover.moveTo(targetX, duration);
    clearTimeout(cat.arriveTimeoutId);
    cat.arriveTimeoutId = setTimeout(()=>{
      cat.isWalking = false;
      if(onArrive) onArrive();
    }, duration * 1000);

    
    if(!cat.busy && !cat.sleeping && distance > 45 && Math.random() < 0.35){
      const noteCount = 2 + Math.floor(Math.random() * 2);
      const noteGapMs = (duration * 1000) / (noteCount + 1);
      for(let i = 1; i <= noteCount; i++){
        setTimeout(()=>{
          if(!cat.sleeping) spawnCatNote(cat.buttonEl);
        }, noteGapMs * i);
      }
    }
  }

  function scheduleNextWalk(cat, otherCat, forcedDelay){
    clearTimeout(cat.walkTimeoutId);
    const delay = (typeof forcedDelay === 'number') ? forcedDelay : (1200 + Math.random() * 2400);
    cat.walkTimeoutId = setTimeout(()=>{
      if(cat.busy || cat.sleeping || cat.beingPetted){ scheduleNextWalk(cat, otherCat, 1500 + Math.random() * 1000); return; }
      const target = pickWalkTarget(cat, otherCat);
      walkCatTo(cat, target, ()=> scheduleNextWalk(cat, otherCat));
    }, delay);
  }

  
  const CHAIR_SIT_MS = 120000;
  let chairSitTimerId = null;
  function scheduleNextChairSit(forcedDelay){
    clearTimeout(chairSitTimerId);
    const delay = (typeof forcedDelay === 'number') ? forcedDelay : (55000 + Math.random() * 45000);
    chairSitTimerId = setTimeout(()=>{
      const eligible = !SLEEP_DAYPARTS.includes(currentDaypart) &&
        !cat1.busy && !cat2.busy && !cat1.sleeping && !cat2.sleeping &&
        !cat1.beingPetted && !cat2.beingPetted;
      if(!eligible){ scheduleNextChairSit(8000 + Math.random() * 8000); return; }
      clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
      cat1.busy = true; cat2.busy = true;
      const chair1X = getChairSitX(cat1);
      const chair2X = getChairSitX(cat2);
      let remaining = 2;
      function bothArrived(){
        remaining--;
        if(remaining !== 0) return;
        setTimeout(()=>{
          if(cat1.sleeping || cat2.sleeping){ scheduleNextChairSit(30000); return; }
          cat1.busy = false; cat2.busy = false;
          cat1.resumeMessages(); cat2.resumeMessages();
          scheduleNextWalk(cat1, cat2);
          scheduleNextWalk(cat2, cat1);
          scheduleNextChairSit();
        }, CHAIR_SIT_MS);
      }
      walkCatTo(cat1, chair1X, bothArrived);
      walkCatTo(cat2, chair2X, bothArrived);
    }, delay);
  }

  
  function personalSpaceWatchdog(){
    if(document.hidden) return;
    [[cat1, cat2], [cat2, cat1]].forEach(pair=>{
      const cat = pair[0], other = pair[1];
      if(cat.busy || cat.sleeping || cat.beingPetted || cat.isWalking) return;
      const dist = Math.abs(cat.mover.getX() - other.mover.getX());
      if(dist < PERSONAL_SPACE){
        clearTimeout(cat.walkTimeoutId);
        const target = farSideTarget(other.mover.getX(), PERSONAL_SPACE + 20, 70);
        walkCatTo(cat, target, ()=> scheduleNextWalk(cat, other));
      }
    });
  }
  setInterval(personalSpaceWatchdog, 1000);

  
  function canRunScene(){
    return !SLEEP_DAYPARTS.includes(currentDaypart) &&
      !cat1.busy && !cat2.busy &&
      !cat1.sleeping && !cat2.sleeping &&
      !cat1.beingPetted && !cat2.beingPetted;
  }

  function endScene(){
    cat1.mover.setLean(0);
    cat2.mover.setLean(0);
    cat1.setBlush(false);
    cat2.setBlush(false);
    cat1.setKissMark(false);
    cat2.setKissMark(false);
    cat1.setDizzy(false);
    cat2.setDizzy(false);
    cat1.setEyesClosedTemp(false);
    cat2.setEyesClosedTemp(false);
    cat1.busy = false;
    cat2.busy = false;
    cat1.isWalking = false;
    cat2.isWalking = false;
    cat1.resumeMessages();
    cat2.resumeMessages();
    scheduleNextWalk(cat1, cat2);
    scheduleNextWalk(cat2, cat1);
    scheduleNextScene();
    scheduleGuaranteedMeet();
  }

  

  
  function updateBubbleStacking(){
    if(document.hidden) return;
    const b1 = document.getElementById('cat-bubble');
    const b2 = document.getElementById('cat2-bubble');
    const visible1 = parseFloat(getComputedStyle(b1).opacity) > 0.05;
    const visible2 = parseFloat(getComputedStyle(b2).opacity) > 0.05;
    if(!visible1 || !visible2){
      b1.classList.remove('bubble-stack-high');
      b2.classList.remove('bubble-stack-high');
      return;
    }
    const r1 = b1.getBoundingClientRect();
    const r2 = b2.getBoundingClientRect();
    const overlapping = r1.left < r2.right && r2.left < r1.right;
    if(!overlapping){
      b1.classList.remove('bubble-stack-high');
      b2.classList.remove('bubble-stack-high');
      return;
    }
    
    if(cat2.mover.getX() >= cat1.mover.getX()){
      b2.classList.add('bubble-stack-high');
      b1.classList.remove('bubble-stack-high');
    } else {
      b1.classList.add('bubble-stack-high');
      b2.classList.remove('bubble-stack-high');
    }
  }
  setInterval(updateBubbleStacking, 220);

  
  function moveBothToCenter(offset, onDone){
    const b = getStageBounds();
    const center = (b.min + b.max) / 2;
    const leftIsCat1 = Math.random() < 0.5;
    const leftCat = leftIsCat1 ? cat1 : cat2;
    const rightCat = leftIsCat1 ? cat2 : cat1;
    const leftX = clampToBounds(center - offset);
    const rightX = clampToBounds(center + offset);
    let remaining = 2;
    function checkDone(){
      remaining--;
      if(remaining === 0){
        leftCat.mover.setFacing(1);
        rightCat.mover.setFacing(-1);
        if(onDone) onDone(leftCat, rightCat);
      }
    }
    walkCatTo(leftCat, leftX, checkDone);
    walkCatTo(rightCat, rightX, checkDone);
  }

  
  function pickPair(){
    return Math.random() < 0.5 ? [cat1, cat2] : [cat2, cat1];
  }

  const HUG_KAOMOJI = [
    "(つ ◕‿◕ )つ",
    "(つ≧▽≦)つ",
    "⊂(•‿•⊂)",
    "\\(･◡･)/",
    "(っ･ω･)っ"
  ];
  const THROW_LINES = ["😆", "=w=", "😼"];
  const HAND_REACTIONS = ["=w=", "=w= 💓", "=w= 3:"];

  
  function performKissMotion(kisser, kissed, onDone){
    const fromLeft = kisser.mover.getX() < kissed.mover.getX();
    const backX = clampToBounds(kisser.mover.getX() + (fromLeft ? -16 : 16));
    const touchX = clampToBounds(kissed.mover.getX() + (fromLeft ? -28 : 28));

    kisser.mover.setFacing(fromLeft ? 1 : -1);
    kisser.mover.moveTo(backX, 0.35);

    setTimeout(()=>{
      kisser.mover.moveTo(touchX, 0.22);

      setTimeout(()=>{
        kisser.mover.setLean(fromLeft ? 8 : -8);
        kissed.setBlush(true);
        kissed.showTempBubble('3:');

        setTimeout(()=>{
          kissed.setKissMark(true, fromLeft ? 'left' : 'right');
          kisser.showTempBubble('💋');
          kissed.showTempBubble(Math.random() < 0.5 ? '=w=' : '3:');
          if(onDone) onDone();
        }, 2100);
      }, 280);
    }, 400);
  }

  function runKissScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    moveBothToCenter(14, (leftCat, rightCat)=>{
      const kisser = Math.random() < 0.5 ? leftCat : rightCat;
      const kissed = kisser === leftCat ? rightCat : leftCat;
      performKissMotion(kisser, kissed, ()=>{
        setTimeout(()=>{
          performKissMotion(kissed, kisser, ()=>{
            setTimeout(()=>{ kisser.hideBubble(); kissed.hideBubble(); endScene(); }, 2200);
          });
        }, 400);
      });
    });
  }

  
  function animateBall(fromX, toX, durationMs, onDone){
    const ball = document.getElementById('cat-ball');
    const startTime = performance.now();
    const baseBottom = 34, arcHeight = 46;
    ball.style.opacity = '1';
    function frame(now){
      const t = Math.min(1, (now - startTime) / durationMs);
      const x = fromX + (toX - fromX) * t;
      const y = baseBottom + Math.sin(Math.PI * t) * arcHeight;
      ball.style.transform = 'translateX(' + x + 'px)';
      ball.style.bottom = y + 'px';
      if(t < 1){ requestAnimationFrame(frame); }
      else{ ball.style.opacity = '0'; if(onDone) onDone(); }
    }
    requestAnimationFrame(frame);
  }

  function runBallScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    moveBothToCenter(70, (leftCat, rightCat)=>{
      const thrower = Math.random() < 0.5 ? leftCat : rightCat;
      const target = thrower === leftCat ? rightCat : leftCat;
      thrower.showTempBubble(pickRandom(THROW_LINES));

      setTimeout(()=>{
        thrower.hideBubble();
        const fromX = thrower.mover.getX() + CAT_SPRITE_WIDTH / 2;
        const toX = target.mover.getX() + CAT_SPRITE_WIDTH / 2;
        setTimeout(()=>{
          animateBall(fromX, toX, 900, ()=>{
            target.showTempBubble('😭');
            setTimeout(()=>{
              thrower.showTempBubble('3:');
              setTimeout(()=>{ target.hideBubble(); thrower.hideBubble(); endScene(); }, 2200); 
            }, 2000);
          });
        }, 400);
      }, 2300);
    });
  }

  
  function runHugScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    moveBothToCenter(14, (leftCat, rightCat)=>{
      leftCat.showTempBubble(pickRandom(HUG_KAOMOJI));
      rightCat.showTempBubble(pickRandom(HUG_KAOMOJI));
      setTimeout(()=>{ leftCat.hideBubble(); rightCat.hideBubble(); endScene(); }, 4600);
    });
  }

  
  function runComfortScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const crier = Math.random() < 0.5 ? cat1 : cat2;
    const comforter = crier === cat1 ? cat2 : cat1;
    crier.showTempBubble('😿');

    setTimeout(()=>{
      moveBothToCenter(14, (leftCat, rightCat)=>{
        const comforterFromLeft = comforter === leftCat;
        crier.showTempBubble('😿');

        setTimeout(()=>{
          setHandColor(comforter);
          const hand = document.getElementById('pat-hand');
          const handX = crier.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7;
          const baseY = 56;
          hand.style.transform = 'translateX(' + handX + 'px)';
          hand.style.bottom = baseY + 'px';
          hand.style.opacity = '1';
          const patStart = performance.now();
          const patDuration = 1700;
          function patFrame(now){
            const t = Math.min(1, (now - patStart) / patDuration);
            const y = baseY - Math.abs(Math.sin(Math.PI * 3 * t)) * 6;
            hand.style.bottom = y + 'px';
            if(t < 1){ requestAnimationFrame(patFrame); }
            else { hand.style.bottom = baseY + 'px'; hand.style.opacity = '0'; }
          }
          requestAnimationFrame(patFrame);
        }, 300);

        setTimeout(()=>{
          comforter.showTempBubble('🍰 eat ):');

          setTimeout(()=>{
            const cake = document.getElementById('cat-cake');
            const cakeFromX = comforter.mover.getX() + CAT_SPRITE_WIDTH / 2 - 10;
            const cakeToX = crier.mover.getX() + CAT_SPRITE_WIDTH / 2 - 10;
            cake.style.transform = 'translateX(' + cakeFromX + 'px)';
            cake.style.opacity = '1';
            const cakeStart = performance.now();
            const cakeDuration = 700;
            function cakeFrame(now){
              const t = Math.min(1, (now - cakeStart) / cakeDuration);
              const x = cakeFromX + (cakeToX - cakeFromX) * t;
              cake.style.transform = 'translateX(' + x + 'px)';
              if(t < 1){ requestAnimationFrame(cakeFrame); }
              else { setTimeout(()=>{ cake.style.opacity = '0'; }, 260); }
            }
            requestAnimationFrame(cakeFrame);
          }, 500);

          setTimeout(()=>{
            crier.showTempBubble('🤧🥹 thx');
            setTimeout(()=>{
              crier.showTempBubble('yummy :D');
              setTimeout(()=>{
                performKissMotion(comforter, crier, ()=>{
                  spawnCatHeart(comforter.buttonEl);
                  spawnCatHeart(crier.buttonEl);
                  setTimeout(()=>{
                    performKissMotion(crier, comforter, ()=>{
                      spawnCatHeart(comforter.buttonEl);
                      spawnCatHeart(crier.buttonEl);
                      setTimeout(()=>{ comforter.hideBubble(); crier.hideBubble(); endScene(); }, 2200);
                    });
                  }, 400);
                });
              }, 2200);
            }, 2200);
          }, 2200);
        }, 2200);
      });
    }, 3000);
  }

  function setHandColor(cat){
    const hand = document.getElementById('pat-hand');
    if(cat === cat2){
      hand.style.background = '#FFFFFF';
      hand.style.border = '1.5px solid #E9B9C9';
    } else {
      const accent2 = getComputedStyle(document.documentElement).getPropertyValue('--accent2').trim();
      hand.style.background = accent2;
      hand.style.border = 'none';
    }
  }

  
  function runInjuryComfortScene(crier, comforter){
    crier.busy = true; comforter.busy = true;
    clearTimeout(crier.walkTimeoutId); clearTimeout(comforter.walkTimeoutId);
    crier.pauseMessages(); comforter.pauseMessages();
    crier.hideBubble(); comforter.hideBubble();
    crier.showTempBubble('😿');

    setTimeout(()=>{
      const crierX = crier.mover.getX();
      const comforterFromLeft = comforter.mover.getX() < crierX;
      const approachX = clampToBounds(crierX + (comforterFromLeft ? -PERSONAL_SPACE * 0.55 : PERSONAL_SPACE * 0.55));
      comforter.mover.setFacing(comforterFromLeft ? 1 : -1);

      walkCatTo(comforter, approachX, ()=>{
        crier.showTempBubble('😿');
        setTimeout(()=>{
          performKissMotion(comforter, crier, ()=>{
            setTimeout(()=>{
              const bandage = document.getElementById('cat-bandage');
              const fromX = comforter.mover.getX() + CAT_SPRITE_WIDTH / 2 - 9;
              
              const toX = crier.mover.getX() + CAT_SPRITE_WIDTH * 0.30 - 9;
              const fromY = 44, toY = 51;
              bandage.style.transition = 'none';
              bandage.style.transform = 'translateX(' + fromX + 'px)';
              bandage.style.bottom = fromY + 'px';
              bandage.style.opacity = '1';
              const start = performance.now();
              const dur = 650;
              function frame(now){
                const t = Math.min(1, (now - start) / dur);
                const x = fromX + (toX - fromX) * t;
                const y = fromY + (toY - fromY) * t + Math.sin(Math.PI * t) * 18;
                bandage.style.transform = 'translateX(' + x + 'px)';
                bandage.style.bottom = y + 'px';
                if(t < 1){ requestAnimationFrame(frame); }
                else{
                  bandage.style.bottom = toY + 'px';
                  crier.showTempBubble('🩹');
                  setTimeout(()=>{
                    performKissMotion(comforter, crier, ()=>{
                      spawnCatHeart(comforter.buttonEl);
                      spawnCatHeart(crier.buttonEl);
                      setTimeout(()=>{
                        bandage.style.opacity = '0';
                        crier.showTempBubble('🥹');
                        setTimeout(()=>{
                          comforter.showTempBubble('^^ 💓');
                          setTimeout(()=>{
                            crier.hideBubble(); comforter.hideBubble();
                            endScene();
                          }, 2200);
                        }, 1700);
                      }, 500);
                    });
                  }, 600);
                }
              }
              requestAnimationFrame(frame);
            }, 500);
          });
        }, 900);
      });
    }, 700);
  }

  let lastPatter = null;
  function runPatScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    moveBothToCenter(14, (leftCat, rightCat)=>{
      const patterCat = (lastPatter === cat1) ? cat2 : (lastPatter === cat2) ? cat1 : (Math.random() < 0.5 ? cat1 : cat2);
      lastPatter = patterCat;
      const patter = (patterCat === leftCat) ? leftCat : rightCat;
      const patted = patter === leftCat ? rightCat : leftCat;
      const rub = Math.random() < 0.5;

      setHandColor(patter);
      const hand = document.getElementById('pat-hand');
      const x = patted.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7;
      const baseY = 56;
      hand.style.transform = 'translateX(' + x + 'px)';
      hand.style.bottom = baseY + 'px';
      hand.style.opacity = '1';

      setTimeout(()=>{
        patted.setBlush(true);
        patted.showTempBubble(pickRandom(HAND_REACTIONS));

        const startTime = performance.now();
        const durationMs = rub ? 3000 : 1400;
        const bounceCount = rub ? 7 : 2;
        const amplitude = rub ? 5 : 8;
        function frame(now){
          const t = Math.min(1, (now - startTime) / durationMs);
          const y = baseY - Math.abs(Math.sin(Math.PI * bounceCount * t)) * amplitude;
          hand.style.bottom = y + 'px';
          if(t < 1){ requestAnimationFrame(frame); }
          else {
            hand.style.bottom = baseY + 'px';
            hand.style.opacity = '0';
            setTimeout(()=>{
              patted.hideBubble();
              setTimeout(()=>{
                performKissMotion(patted, patter, ()=>{
                  setTimeout(()=>{
                    performKissMotion(patter, patted, ()=>{
                      setTimeout(()=>{ patter.hideBubble(); patted.hideBubble(); endScene(); }, 2200);
                    });
                  }, 400);
                });
              }, 1000);
            }, 900);
          }
        }
        requestAnimationFrame(frame);
      }, 500);
    });
  }

  
  function performRandomHeadRub(rubber, rubbed, onDone){
    setHandColor(rubber);
    const hand = document.getElementById('pat-hand');
    const baseX = rubbed.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7;
    const baseY = 56;
    hand.style.opacity = '1';
    rubbed.setBlush(true);

    const startTime = performance.now();
    const durationMs = 900;
    function frame(now){
      const t = (now - startTime) / durationMs;
      if(t >= 1){
        hand.style.transform = 'translateX(' + baseX + 'px)';
        hand.style.bottom = baseY + 'px';
        hand.style.opacity = '0';
        rubbed.setBlush(false);
        if(onDone) onDone();
        return;
      }
      const jitterX = (Math.random() - 0.5) * 16;
      const jitterY = Math.random() * 9;
      hand.style.transform = 'translateX(' + (baseX + jitterX) + 'px)';
      hand.style.bottom = (baseY + jitterY) + 'px';
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function runWhiskerPluckScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat1.arriveTimeoutId); clearTimeout(cat2.arriveTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const girl = cat2, boy = cat1;

    moveBothToCenter(14, ()=>{
      setHandColor(girl);
      const hand = document.getElementById('pat-hand');
      const fromLeft = girl.mover.getX() < boy.mover.getX();
      const grabX = boy.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7 + (fromLeft ? -6 : 6);
      hand.style.transform = 'translateX(' + grabX + 'px)';
      hand.style.bottom = '50px';
      hand.style.opacity = '1';

      setTimeout(()=>{
        const whisker = document.getElementById('cat-whisker-target');
        whisker.classList.remove('whisker-plucking');
        void whisker.offsetWidth;
        whisker.classList.add('whisker-plucking');
        hand.style.opacity = '0';

        setTimeout(()=>{
          girl.showTempBubble('XD HEHEHE');
          setTimeout(()=>{
            boy.showTempBubble('OUCH! 🤣');
            setTimeout(()=>{
              performRandomHeadRub(girl, boy, ()=>{
                whisker.classList.remove('whisker-plucking');
                girl.hideBubble(); boy.hideBubble();
                endScene();
              });
            }, 1300);
          }, 1300);
        }, 500);
      }, 500);
    });
  }

  
  function runFlowerScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    moveBothToCenter(14, (leftCat, rightCat)=>{
      const giver = cat1;
      const receiver = cat2;
      const giverIsLeft = giver === leftCat;
      giver.mover.setLean(giverIsLeft ? 6 : -6);

      const flower = document.getElementById('cat-flower');
      const fromX = giver.mover.getX() + CAT_SPRITE_WIDTH / 2 - 11;
      const toX = receiver.mover.getX() + CAT_SPRITE_WIDTH / 2 - 11;
      flower.style.transform = 'translateX(' + fromX + 'px)';
      flower.style.bottom = '40px';
      flower.style.opacity = '1';
      giver.showTempBubble('🌼');

      setTimeout(()=>{
        const startTime = performance.now();
        const durationMs = 900;
        function frame(now){
          const t = Math.min(1, (now - startTime) / durationMs);
          const x = fromX + (toX - fromX) * t;
          flower.style.transform = 'translateX(' + x + 'px)';
          if(t < 1){ requestAnimationFrame(frame); }
          else {
            receiver.showTempBubble('🥹🩷');
            spawnCatHeart(receiver.buttonEl);
            setTimeout(()=>{
              flower.style.opacity = '0';
              giver.mover.setLean(0);
              giver.hideBubble(); receiver.hideBubble();
              endScene();
              triggerImmediateWatering();
            }, 3400);
          }
        }
        requestAnimationFrame(frame);
      }, 1600);
    });
  }

  
  function runSmellFlowerScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat1.arriveTimeoutId); clearTimeout(cat2.arriveTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const holder = cat2, other = cat1;

    moveBothToCenter(14, ()=>{
      const flower = document.getElementById('cat-flower');
      const holderX = holder.mover.getX() + CAT_SPRITE_WIDTH / 2 - 11;
      flower.style.transform = 'translateX(' + holderX + 'px)';
      flower.style.bottom = '40px';
      flower.style.opacity = '1';
      holder.showTempBubble('🩷^^');

      setTimeout(()=>{
        
        flower.style.bottom = '58px';

        setTimeout(()=>{
          const otherX = other.mover.getX() + CAT_SPRITE_WIDTH / 2 - 11;
          const startTime = performance.now();
          const durationMs = 700;
          function frame(now){
            const t = Math.min(1, (now - startTime) / durationMs);
            const x = holderX + (otherX - holderX) * t;
            const y = 58 - (58 - 46) * t;
            flower.style.transform = 'translateX(' + x + 'px)';
            flower.style.bottom = y + 'px';
            if(t < 1){ requestAnimationFrame(frame); }
            else {
              other.showTempBubble('😍');
              setTimeout(()=>{
                flower.style.opacity = '0';
                holder.hideBubble(); other.hideBubble();
                endScene();
                triggerImmediateWatering();
              }, 1800);
            }
          }
          requestAnimationFrame(frame);
        }, 1400);
      }, 1400);
    });
  }

  const DRAWING_SHAPE_IDS = ['drawing-shape-rose', 'drawing-shape-duck', 'drawing-shape-boat', 'drawing-shape-heart'];
  function runDrawingScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat1.arriveTimeoutId); clearTimeout(cat2.arriveTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const artist = Math.random() < 0.5 ? cat1 : cat2;
    const viewer = artist === cat1 ? cat2 : cat1;

    moveBothToCenter(14, ()=>{
      const paper = document.getElementById('cat-drawing');
      const pencil = document.getElementById('cat-pencil');
      const scribble = document.getElementById('drawing-scribble');
      DRAWING_SHAPE_IDS.forEach(id=>{ document.getElementById(id).style.display = 'none'; });
      scribble.style.display = '';
      scribble.style.opacity = '1';

      const artistX = artist.mover.getX() + CAT_SPRITE_WIDTH / 2 - 13;
      paper.style.transform = 'translateX(' + artistX + 'px)';
      paper.style.bottom = '40px';
      paper.style.opacity = '1';
      pencil.style.transform = 'translateX(' + (artistX + 6) + 'px)';
      pencil.style.bottom = '52px';
      pencil.style.opacity = '1';
      artist.showTempBubble('✏️');

      const startTime = performance.now();
      const durationMs = 1300;
      function scribbleFrame(now){
        const t = (now - startTime) / durationMs;
        if(t < 1){
          const wob = Math.sin(t * 26) * 4;
          const wob2 = Math.cos(t * 19) * 3;
          pencil.style.transform = 'translateX(' + (artistX + 6 + wob) + 'px)';
          pencil.style.bottom = (52 + wob2) + 'px';
          requestAnimationFrame(scribbleFrame);
        } else {
          pencil.style.opacity = '0';
          scribble.style.opacity = '0';
          const shapeId = DRAWING_SHAPE_IDS[Math.floor(Math.random() * DRAWING_SHAPE_IDS.length)];
          document.getElementById(shapeId).style.display = '';
          artist.hideBubble();

          setTimeout(()=>{
            const viewerX = viewer.mover.getX() + CAT_SPRITE_WIDTH / 2 - 13;
            const moveStart = performance.now();
            const moveDur = 700;
            function moveFrame(now2){
              const t2 = Math.min(1, (now2 - moveStart) / moveDur);
              const x = artistX + (viewerX - artistX) * t2;
              paper.style.transform = 'translateX(' + x + 'px)';
              if(t2 < 1){ requestAnimationFrame(moveFrame); }
              else {
                viewer.showTempBubble('😻😻😻💓');
                spawnCatHeart(viewer.buttonEl);
                setTimeout(()=>{
                  paper.style.opacity = '0';
                  document.getElementById(shapeId).style.display = 'none';
                  artist.hideBubble(); viewer.hideBubble();
                  endScene();
                }, 2600);
              }
            }
            requestAnimationFrame(moveFrame);
          }, 500);
        }
      }
      requestAnimationFrame(scribbleFrame);
    });
  }

  const SCENES = [runKissScene, runBallScene, runHugScene, runComfortScene, runEmojiScene, runPatScene, runFlowerScene, runPullKissScene, runHeadRubScene, runWhiskerPluckScene, runSmellFlowerScene, runDrawingScene];

  
  const EMOJI_CATEGORIES = {
    surprise: ["😨","😱","😲","😯","😦","😧","🙀","😵","❗","‼️","😖","😣","🫨","😰","😮‍💨"],
    rose: ["🌹","🌷","🌸","🌺","🌻","🌼","💐","🪻","🪷","🥀","🌿","🍃","☘️","🌾","🌵"],
    chocolate: ["🍫","🍬","🍭","🍩","🍪","🧁","🍰","🎂","🍯","🍮","🍨","🍦","🍓","🍒","🥮"],
    night: ["🌃","🌆","🌌","✨","🌙","⭐","🌟","💫","🌠","🏙️","🌉","🎆","🎇","🪐","☄️"],
    ribbon: ["🎀","🎁","🧸","🪄","🎈","🎊","🎉","🪅","💌","📿","🔖","🎗️","🫧","🧵","🪡"],
    gem: ["💎","💍","👑","📿","✨","🔮","🪩","🌟","⭐","🔱","🪙","🧿","🎇"],
    pinkHeart: ["🩷","💓","❤️","💖"]
  };
  const EMOJI_CATEGORY_KEYS = Object.keys(EMOJI_CATEGORIES);

  function runEmojiScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId);
    clearTimeout(cat2.walkTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const categoryKey = pickRandom(EMOJI_CATEGORY_KEYS);
    const emoji = pickRandom(EMOJI_CATEGORIES[categoryKey]);

    moveBothToCenter(14, (leftCat, rightCat)=>{
      const giver = Math.random() < 0.5 ? leftCat : rightCat;
      const receiver = giver === leftCat ? rightCat : leftCat;

      if(categoryKey === 'surprise'){
        
        giver.showTempBubble(emoji);
        setTimeout(()=>{
          const reply = pickRandom(HUG_KAOMOJI);
          receiver.showTempBubble(reply);
          spawnCatHeart(receiver.buttonEl);
          setTimeout(()=>{ giver.hideBubble(); receiver.hideBubble(); endScene(); }, 3200);
        }, 2500);
      } else {
        
        giver.showTempBubble(emoji);
        setTimeout(()=>{
          const heartEmoji = pickRandom(EMOJI_CATEGORIES.pinkHeart);
          receiver.showTempBubble(heartEmoji + ' 3:');
          spawnCatHeart(giver.buttonEl);
          spawnCatHeart(receiver.buttonEl);
          setTimeout(()=> spawnCatHeart(receiver.buttonEl), 300);
          setTimeout(()=>{ giver.hideBubble(); receiver.hideBubble(); endScene(); }, 3600);
        }, 2500);
      }
    });
  }

  let sceneBag = [];
  let lastPlayedScene = null;
  function shuffleArray(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function nextScene(){
    if(sceneBag.length === 0){
      sceneBag = shuffleArray(SCENES);
      
      if(sceneBag.length > 1 && sceneBag[0] === lastPlayedScene){
        [sceneBag[0], sceneBag[1]] = [sceneBag[1], sceneBag[0]];
      }
    }
    return sceneBag.shift();
  }

  
  function doHeadPat(patter, patted, onDone){
    setHandColor(patter);
    const hand = document.getElementById('pat-hand');
    const x = patted.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7;
    const baseY = 56;
    hand.style.transform = 'translateX(' + x + 'px)';
    hand.style.bottom = baseY + 'px';
    hand.style.opacity = '1';

    setTimeout(()=>{
      patted.setBlush(true);
      patted.showTempBubble(pickRandom(HAND_REACTIONS));
      const startTime = performance.now();
      const durationMs = 1400;
      function frame(now){
        const t = Math.min(1, (now - startTime) / durationMs);
        const y = baseY - Math.abs(Math.sin(Math.PI * 2 * t)) * 8;
        hand.style.bottom = y + 'px';
        if(t < 1){ requestAnimationFrame(frame); }
        else {
          hand.style.bottom = baseY + 'px';
          hand.style.opacity = '0';
          if(onDone) onDone();
        }
      }
      requestAnimationFrame(frame);
    }, 400);
  }

  function performHandPull(puller, pulled, onDone){
    setHandColor(puller);
    const hand = document.getElementById('pat-hand');
    const fromLeft = puller.mover.getX() < pulled.mover.getX();
    puller.mover.setFacing(fromLeft ? 1 : -1);

    const grabX = pulled.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7 + (fromLeft ? -10 : 10);
    const baseY = 46;
    hand.style.transform = 'translateX(' + grabX + 'px)';
    hand.style.bottom = baseY + 'px';
    hand.style.opacity = '1';
    puller.showTempBubble('=w=');

    setTimeout(()=>{
      pulled.showTempBubble('!');
      const pullToX = clampToBounds(puller.mover.getX() + (fromLeft ? 18 : -18));
      pulled.mover.setFacing(fromLeft ? -1 : 1);
      pulled.mover.moveTo(pullToX, 0.32);

      const handStartX = grabX;
      const handToX = puller.mover.getX() + CAT_SPRITE_WIDTH / 2 - 7 + (fromLeft ? 10 : -10);
      const startTime = performance.now();
      const durationMs = 320;
      function frame(now){
        const t = Math.min(1, (now - startTime) / durationMs);
        const x = handStartX + (handToX - handStartX) * t;
        hand.style.transform = 'translateX(' + x + 'px)';
        if(t < 1){ requestAnimationFrame(frame); }
        else {
          hand.style.opacity = '0';
          setTimeout(()=>{ if(onDone) onDone(); }, 150);
        }
      }
      requestAnimationFrame(frame);
    }, 500);
  }

  function runPullKissScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat1.arriveTimeoutId); clearTimeout(cat2.arriveTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const puller = Math.random() < 0.5 ? cat1 : cat2;
    const pulled = puller === cat1 ? cat2 : cat1;

    moveBothToCenter(14, ()=>{
      performHandPull(puller, pulled, ()=>{
        performKissMotion(puller, pulled, ()=>{
          setTimeout(()=>{
            performKissMotion(pulled, puller, ()=>{
              setTimeout(()=>{ puller.hideBubble(); pulled.hideBubble(); endScene(); }, 2200);
            });
          }, 400);
        });
      });
    });
  }

  function runHeadRubScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat1.arriveTimeoutId); clearTimeout(cat2.arriveTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const first = Math.random() < 0.5 ? cat1 : cat2;
    const second = first === cat1 ? cat2 : cat1;

    moveBothToCenter(14, ()=>{
      doHeadPat(first, second, ()=>{
        setTimeout(()=>{
          second.hideBubble();
          doHeadPat(second, first, ()=>{
            setTimeout(()=>{ first.hideBubble(); second.hideBubble(); endScene(); }, 900);
          });
        }, 500);
      });
    });
  }

  function runSingleHeadRubScene(){
    cat1.busy = true; cat2.busy = true;
    clearTimeout(cat1.walkTimeoutId); clearTimeout(cat2.walkTimeoutId);
    clearTimeout(cat1.arriveTimeoutId); clearTimeout(cat2.arriveTimeoutId);
    cat1.pauseMessages(); cat2.pauseMessages();
    cat1.hideBubble(); cat2.hideBubble();

    const patter = Math.random() < 0.5 ? cat1 : cat2;
    const patted = patter === cat1 ? cat2 : cat1;

    moveBothToCenter(14, ()=>{
      doHeadPat(patter, patted, ()=>{
        setTimeout(()=>{ patter.hideBubble(); patted.hideBubble(); endScene(); }, 1200);
      });
    });
  }

  
  let walkByCooldownUntil = 0;
  const WALKBY_COOLDOWN_MS = 7000;
  function canRunWalkByEncounter(){
    return canRunScene();
  }
  function runWalkByEncounter(){
    runSingleHeadRubScene();
  }

  
  const GUARANTEED_MEET_MS = 120000;
  let guaranteedMeetTimerId = null;
  function scheduleGuaranteedMeet(forcedDelay){
    clearTimeout(guaranteedMeetTimerId);
    const delay = (typeof forcedDelay === 'number') ? forcedDelay : GUARANTEED_MEET_MS;
    guaranteedMeetTimerId = setTimeout(()=>{
      if(!canRunWalkByEncounter()){ scheduleGuaranteedMeet(8000 + Math.random() * 7000); return; }
      walkByCooldownUntil = Date.now() + WALKBY_COOLDOWN_MS;
      clearTimeout(sceneTimerId);
      runWalkByEncounter();
      scheduleGuaranteedMeet();
    }, delay);
  }

  let sceneTimerId = null;
  function scheduleNextScene(forcedDelay){
    clearTimeout(sceneTimerId);
    const delay = (typeof forcedDelay === 'number') ? forcedDelay : (14000 + Math.random() * 18000);
    sceneTimerId = setTimeout(()=>{
      if(!canRunScene()){ scheduleNextScene(4000 + Math.random() * 4000); return; }
      const scene = nextScene();
      lastPlayedScene = scene;
      scene();
    }, delay);
  }

  function showSleepHands(leftCat, rightCat){
    const wrap = document.getElementById('sleep-hold-hands');
    const midX = (leftCat.mover.getX() + rightCat.mover.getX()) / 2 + CAT_SPRITE_WIDTH / 2 - 11;
    wrap.style.transform = 'translateX(' + midX + 'px)';
    wrap.style.opacity = '1';
  }
  function hideSleepHands(){
    document.getElementById('sleep-hold-hands').style.opacity = '0';
  }

  function resetCatMessages(daypart, prevDaypart){
    const enteringSleep = SLEEP_DAYPARTS.includes(daypart) && !SLEEP_DAYPARTS.includes(prevDaypart);
    if(enteringSleep){
      hideSleepHands();
      [cat1, cat2].forEach(cat=>{
        cat.busy = true;
        clearTimeout(cat.walkTimeoutId);
        clearTimeout(cat.arriveTimeoutId);
        cat.pauseMessages();
        cat.hideBubble();
        cat.setBlush(false);
        cat.mover.setLean(0);
      });
      moveBothToCenter(14, (leftCat, rightCat)=>{
        leftCat.busy = false;
        rightCat.busy = false;
        leftCat.resumeMessages();
        rightCat.resumeMessages();
        showSleepHands(leftCat, rightCat);
      });
    } else {
      hideSleepHands();
      cat1.reset(daypart, prevDaypart);
      cat2.reset(daypart, prevDaypart);
    }
  }

  
  function updateValue(key, value){
    const text = String(value).padStart(2,'0');
    const el = document.getElementById('val-'+key);
    if(el.dataset.value !== text){
      el.dataset.value = text;
      el.textContent = text;
      el.classList.remove('pulse');
      void el.offsetWidth;
      el.classList.add('pulse');
      spawnHeart(key);
    }
  }
  function spawnHeart(key){
    const card = document.getElementById('card-'+key);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const heart = document.createElement('span');
    heart.innerHTML = heartSVG(accent, 13);
    heart.style.position = 'absolute';
    heart.style.top = '4px';
    heart.style.left = '50%';
    heart.style.pointerEvents = 'none';
    heart.className = 'heart-pop';
    card.appendChild(heart);
    heart.addEventListener('animationend', ()=> heart.remove());
  }

  
  (function(){
    const minsCard = document.getElementById('card-mins');
    if(!minsCard) return;

    
    const HEARTBEAT_PATTERN = [35, 90, 45, 260];
    const HEARTBEAT_CYCLE_MS = 35 + 90 + 45 + 260; 
    let heartbeatIntervalId = null;
    let isPressing = false;
    let ignoreNextMouse = false;

    function canVibrate(){
      return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
    }

    function fireVibration(){
      if(document.hidden || !canVibrate()) return;
      try{
        const ok = navigator.vibrate(HEARTBEAT_PATTERN);
        if(ok === false) console.warn('الجهاز رفض طلب الاهتزاز (navigator.vibrate رجعت false)');
      }catch(err){
        console.warn('خطأ بالاهتزاز:', err);
      }
    }

    function startHeartbeatVibe(){
      if(isPressing) return;
      isPressing = true;
      minsCard.classList.add('mins-pressed');
      if(!canVibrate()){
        console.warn('navigator.vibrate غير مدعوم بهذا المتصفح/الصفحة');
        return;
      }
      fireVibration();
      heartbeatIntervalId = setInterval(fireVibration, HEARTBEAT_CYCLE_MS);
    }

    function stopHeartbeatVibe(){
      if(!isPressing) return;
      isPressing = false;
      minsCard.classList.remove('mins-pressed');
      if(heartbeatIntervalId){ clearInterval(heartbeatIntervalId); heartbeatIntervalId = null; }
      if(canVibrate()) navigator.vibrate(0);
    }

    
    minsCard.addEventListener('touchstart', ()=>{
      ignoreNextMouse = true;
      startHeartbeatVibe();
    }, { passive: true });
    minsCard.addEventListener('touchend', stopHeartbeatVibe, { passive: true });
    minsCard.addEventListener('touchcancel', stopHeartbeatVibe, { passive: true });

    
    minsCard.addEventListener('mousedown', ()=>{
      if(ignoreNextMouse){ ignoreNextMouse = false; return; }
      startHeartbeatVibe();
    });
    minsCard.addEventListener('mouseup', stopHeartbeatVibe);
    minsCard.addEventListener('mouseleave', stopHeartbeatVibe);

    
    window.addEventListener('blur', stopHeartbeatVibe);
    minsCard.addEventListener('contextmenu', (e)=>{ if(isPressing) e.preventDefault(); });
  })();

  
  (function(){
    const daysCard = document.getElementById('card-days');
    if(!daysCard) return;

    function canVibrate(){
      return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
    }

    function shuffleBackground(){
      daysCard.classList.add('pulse');
      setTimeout(()=> daysCard.classList.remove('pulse'), 250);
      if(canVibrate()){
        try{ navigator.vibrate(25); }catch(err){}
      }
      nextBackgroundImage(currentDaypart);
    }

    let suppressDblClick = false;

    daysCard.addEventListener('dblclick', ()=>{
      if(suppressDblClick){ suppressDblClick = false; return; }
      shuffleBackground();
    });

    let lastTapTime = 0;
    daysCard.addEventListener('touchend', ()=>{
      const now = Date.now();
      if(now - lastTapTime < 300){
        suppressDblClick = true;
        shuffleBackground();
        lastTapTime = 0;
        setTimeout(()=>{ suppressDblClick = false; }, 500);
      } else {
        lastTapTime = now;
      }
    }, { passive: true });
  })();

  
  function tick(){
    if(document.hidden) return;
    const now = new Date();
    const diff = Math.max(0, TARGET_DATE - now);
    const days = Math.floor(diff/86400000);
    const hours = Math.floor((diff/3600000)%24);
    const mins = Math.floor((diff/60000)%60);
    const secs = Math.floor((diff/1000)%60);
    const progress = Math.min(100, Math.max(0, ((now-START_DATE)/(TARGET_DATE-START_DATE))*100));

    const mood = getMood(days);
    const { hour: bgHour, minute: bgMinute } = getBaghdadHourMinute(now);
    const daypart = getDaypart(bgHour, bgMinute);

    if(mood !== currentMood || daypart !== currentDaypart){
      const daypartChanged = daypart !== currentDaypart;
      const prevDaypart = currentDaypart;
      currentMood = mood;
      currentDaypart = daypart;
      document.documentElement.classList.toggle('is-night', daypart === 'night');
      document.documentElement.classList.toggle('is-glow-time', daypart === 'night' || daypart === 'fajr' || daypart === 'dusk');
      applyTheme(buildTheme(mood));
      if(daypartChanged){
        setBackgroundImage(daypart);
        renderTimeEffects(daypart);
      }
      updateDayNightIcon(daypart);
      if(daypartChanged){
        resetCatMessages(daypart, prevDaypart);
      }
    }

    updateValue('days', days);
    updateValue('hours', hours);
    updateValue('mins', mins);
    updateValue('secs', secs);

    document.getElementById('progress-fill').style.width = progress+'%';
    document.getElementById('progress-label').textContent = progress.toFixed(1)+'٪';
  }

  
  let ytPlayer = null;
  let hasTrack = false;
  let ytReady = false;
  let pendingVideoId = null;
  let pendingTitle = null;

  function initYT(){
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = ()=>{
      ytPlayer = new YT.Player('yt-player', {
        height: '112',
        width: '200',
        playerVars: { autoplay: 0 },
        events: {
          onReady: ()=>{
            ytReady = true;
            if(pendingVideoId){
              ytPlayer.loadVideoById(pendingVideoId);
              document.getElementById('now-playing-title').textContent = pendingTitle || '';
              pendingVideoId = null;
              pendingTitle = null;
            }
          },
          onStateChange: (e)=>{
            if(e.data === YT.PlayerState.PLAYING){
              playing = true;
              updateMusicIcon();
              updatePlayPauseIcon();
              startMusicNotes();
            }
            if(e.data === YT.PlayerState.PAUSED){
              playing = false;
              updateMusicIcon();
              updatePlayPauseIcon();
              stopMusicNotes();
            }
            if(e.data === YT.PlayerState.ENDED){
              playing = false;
              updateMusicIcon();
              updatePlayPauseIcon();
              stopMusicNotes();
            }
          }
        }
      });
    };
  }
  initYT();

  function updatePlayPauseIcon(){
    document.getElementById('np-playpause-icon').innerHTML = playing ? ICONS.pause : ICONS.play;
  }

  function showPanel(el){
    el.classList.remove('hidden');
    el.classList.remove('curtain-open');
    void el.offsetWidth;
    el.classList.add('curtain-open');
  }
  function hidePanel(el){
    if(el.classList.contains('hidden')) return;
    el.classList.remove('curtain-open');
    el.classList.remove('curtain-close');
    void el.offsetWidth;
    el.classList.add('curtain-close');
    const onEnd = ()=>{
      el.classList.add('hidden');
      el.classList.remove('curtain-close');
      el.removeEventListener('animationend', onEnd);
    };
    el.addEventListener('animationend', onEnd);
  }

  function playVideo(videoId, title){
    showPanel(document.getElementById('now-playing-panel'));
    hidePanel(document.getElementById('search-panel'));
    hasTrack = true;
    if(ytReady && ytPlayer && ytPlayer.loadVideoById){
      ytPlayer.loadVideoById(videoId);
      document.getElementById('now-playing-title').textContent = title || '';
    } else {
      pendingVideoId = videoId;
      pendingTitle = title;
      document.getElementById('now-playing-title').textContent = 'جاري التحميل...';
    }
  }

  document.getElementById('np-playpause').addEventListener('click', ()=>{
    if(!ytPlayer) return;
    if(playing){ ytPlayer.pauseVideo(); } else { ytPlayer.playVideo(); }
  });

  document.getElementById('np-search-again').addEventListener('click', ()=>{
    hidePanel(document.getElementById('now-playing-panel'));
    showPanel(document.getElementById('search-panel'));
  });

  document.getElementById('np-search-again-icon').innerHTML = ICONS.search;
  document.getElementById('np-playpause-icon').innerHTML = ICONS.play;

  const FAV_KEY = 'favSongs';
  function getFavorites(){
    try{
      const raw = localStorage.getItem(FAV_KEY);
      return raw ? JSON.parse(raw) : [];
    }catch(err){ return []; }
  }
  function saveFavorites(list){
    try{ localStorage.setItem(FAV_KEY, JSON.stringify(list)); }catch(err){}
  }
  function isFavorite(videoId){
    return getFavorites().some(f => f.videoId === videoId);
  }
  function toggleFavorite(videoId, title){
    const list = getFavorites();
    const idx = list.findIndex(f => f.videoId === videoId);
    if(idx === -1){
      list.unshift({ videoId, title });
      saveFavorites(list);
      return true;
    }
    list.splice(idx, 1);
    saveFavorites(list);
    return false;
  }

  function createSongRow(videoId, title, thumbUrl){
    const row = document.createElement('div');
    row.className = 'song-row';

    if(thumbUrl){
      const thumbImg = document.createElement('img');
      thumbImg.className = 'song-row-thumb';
      thumbImg.src = thumbUrl;
      thumbImg.alt = '';
      thumbImg.loading = 'lazy';
      row.appendChild(thumbImg);
    }

    const titleEl = document.createElement('div');
    titleEl.className = 'song-row-title';
    titleEl.textContent = title;
    row.appendChild(titleEl);

    const starBtn = document.createElement('button');
    const fav = isFavorite(videoId);
    starBtn.type = 'button';
    starBtn.className = 'song-star-btn' + (fav ? ' is-fav' : '');
    starBtn.setAttribute('aria-label', 'تفضيل الأغنية');
    starBtn.innerHTML = fav ? ICONS.starFilled : ICONS.starOutline;
    starBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      const added = toggleFavorite(videoId, title);
      starBtn.classList.toggle('is-fav', added);
      starBtn.innerHTML = added ? ICONS.starFilled : ICONS.starOutline;
      starBtn.classList.remove('star-pop');
      void starBtn.offsetWidth;
      starBtn.classList.add('star-pop');
      if(!document.getElementById('song-favorites').classList.contains('hidden')){
        renderFavorites();
      }
    });
    row.appendChild(starBtn);

    row.addEventListener('click', ()=> playVideo(videoId, title));
    return row;
  }

  function renderFavorites(){
    const box = document.getElementById('song-favorites');
    const favs = getFavorites();
    box.innerHTML = '';
    if(!favs.length){
      box.innerHTML = '<div class="song-empty">هاي شينو ماكو اغاني لازم تضيفين 😰</div>';
      return;
    }
    favs.forEach(f=> box.appendChild(createSongRow(f.videoId, f.title)));
  }

  function updateTabIndicator(activeBtn){
    const indicator = document.getElementById('tab-indicator');
    if(!indicator || !activeBtn) return;
    indicator.style.width = activeBtn.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + activeBtn.offsetLeft + 'px)';
  }

  function setActiveTab(tab){
    const isResults = tab === 'results';
    const searchBtn = document.getElementById('tab-search');
    const favBtn = document.getElementById('tab-fav');
    searchBtn.classList.toggle('active-tab', isResults);
    favBtn.classList.toggle('active-tab', !isResults);
    updateTabIndicator(isResults ? searchBtn : favBtn);

    const resultsBox = document.getElementById('song-results');
    const favBox = document.getElementById('song-favorites');
    resultsBox.classList.toggle('hidden', !isResults);
    favBox.classList.toggle('hidden', isResults);
    const shownBox = isResults ? resultsBox : favBox;
    shownBox.classList.remove('tab-content-in');
    void shownBox.offsetWidth;
    shownBox.classList.add('tab-content-in');

    if(!isResults) renderFavorites();
  }
  document.getElementById('tab-search').addEventListener('click', ()=> setActiveTab('results'));
  document.getElementById('tab-fav').addEventListener('click', ()=> setActiveTab('favorites'));
  window.addEventListener('resize', ()=>{
    const active = document.querySelector('.search-tab.active-tab');
    if(active) updateTabIndicator(active);
  });

  function renderResults(items){
    const box = document.getElementById('song-results');
    box.innerHTML = '';
    if(!items || !items.length){
      box.innerHTML = '<div class="song-empty">ما لكيت نتايج</div>';
      return;
    }
    items.forEach(item=> box.appendChild(createSongRow(item.id.videoId, item.snippet.title, item.snippet.thumbnails && item.snippet.thumbnails.default ? item.snippet.thumbnails.default.url : null)));
  }

  document.getElementById('song-search-btn').addEventListener('click', ()=>{
    const q = document.getElementById('song-input').value.trim();
    if(!q) return;
    setActiveTab('results');
    const box = document.getElementById('song-results');
    const heartIcon = document.getElementById('search-heart-icon');
    heartIcon.classList.add('spin');
    box.innerHTML = '<div class="song-empty">جاري البحث...</div>';

    const controller = new AbortController();
    const timeoutId = setTimeout(()=> controller.abort(), 8000);

    fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=25&q=' + encodeURIComponent(q) + '&key=' + YT_API_KEY, { signal: controller.signal })
      .then(r=>{
        clearTimeout(timeoutId);
        return r.json().then(data=>({ status: r.status, ok: r.ok, data }));
      })
      .then(({status, ok, data})=>{
        heartIcon.classList.remove('spin');
        if(!ok || data.error){
          const reason = (data.error && data.error.message) ? data.error.message : ('HTTP ' + status);
          box.innerHTML = '<div class="song-empty" style="direction:ltr;">خطأ: ' + reason + '</div>';
          return;
        }
        renderResults(data.items);
      })
      .catch((err)=>{
        clearTimeout(timeoutId);
        heartIcon.classList.remove('spin');
        const msg = (err && err.name === 'AbortError') ? 'ما وصل رد من يوتيوب (تايم آوت) — تأكد من الإنترنت' : 'تعذر الوصول للخدمة (' + (err && err.message ? err.message : 'خطأ شبكة') + ')';
        box.innerHTML = '<div class="song-empty">' + msg + '</div>';
      });
  });

  document.getElementById('song-input').addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){ document.getElementById('song-search-btn').click(); }
  });

  document.getElementById('music-toggle').addEventListener('click', ()=>{
    const panel = document.getElementById('search-panel');
    const nowPlaying = document.getElementById('now-playing-panel');
    const panelOpen = !panel.classList.contains('hidden');
    const nowPlayingOpen = !nowPlaying.classList.contains('hidden');

    if(panelOpen || nowPlayingOpen){
      hidePanel(panel);
      hidePanel(nowPlaying);
      return;
    }

    if(hasTrack){
      showPanel(nowPlaying);
      return;
    }

    showPanel(panel);
    const hasResults = document.getElementById('song-results').children.length > 0;
    const favs = getFavorites();
    setActiveTab((!hasResults && favs.length) ? 'favorites' : 'results');
  });

  function updateMusicIcon(){
    const musicIcon = document.getElementById('music-icon');
    musicIcon.innerHTML = heartSVG(playing ? 'var(--accent)' : 'var(--text)', 16);
    musicIcon.style.opacity = playing ? '1' : '0.6';
    musicIcon.classList.toggle('beat', playing);
  }

  
  document.getElementById('search-heart-icon').innerHTML = heartSVG('var(--accent)', 18);
  document.getElementById('search-input-icon').innerHTML = ICONS.search;
  regenerateWaterDrops();
  updateMusicIcon();
  tick();
  setInterval(tick, 1000);
  scheduleNextWalk(cat1, cat2, 150 + Math.random() * 250);
  scheduleNextWalk(cat2, cat1, 400 + Math.random() * 300);
  scheduleNextChairSit(45000 + Math.random() * 25000);
  scheduleNextScene(9000 + Math.random() * 8000);
  scheduleGuaranteedMeet(35000 + Math.random() * 15000);
  scheduleNextWatering();
