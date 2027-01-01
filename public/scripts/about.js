(function(){
  /* scroll suave (Lenis), igual à home */
  var lenis=null;
  if(window.Lenis){
    lenis=new Lenis({lerp:.03,smoothWheel:true});
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0);
  }
  var hooks=[];
  function onScroll(fn){hooks.push(fn);fn()}
  function fire(){hooks.forEach(function(f){f()})}
  if(lenis)lenis.on('scroll',fire);
  addEventListener('scroll',fire,{passive:true});
  addEventListener('resize',fire);

  /* microinteração da timeline (abre/fecha caixinha de resumo) */
  document.querySelectorAll('.tl__trig').forEach(function(btn){
    btn.addEventListener('click',function(){
      var item=btn.closest('.tl__job');
      var open=item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      if(lenis)setTimeout(function(){lenis.resize()},360);
    });
  });

  /* cursor customizado, igual à home:
     rosto (padrão) | paz sobre o texto de perfil | olho sobre as caligrafias */
  (function(){
    if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
    var faceCv=document.getElementById('cursor-face'),peaceCv=document.getElementById('cursor-peace-cv'),eyeCv=document.getElementById('cursor-eye');
    var FW=42,FH=42,PW=32,PH=52,EW=60,EH=38,LERP=.1;
    faceCv.width=FW;faceCv.height=FH;peaceCv.width=PW;peaceCv.height=PH;eyeCv.width=EW;eyeCv.height=EH;

    function fromSvg(cv,src,w,h){
      var ctx=cv.getContext('2d'),img=new Image();
      img.onload=function(){ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);ctx.drawImage(img,0,0,w,h)};
      img.src=src;
    }
    fromSvg(faceCv,'/cursor.svg',FW,FH);
    fromSvg(peaceCv,'/peace.svg',PW,PH);

    var ectx=eyeCv.getContext('2d');
    ectx.fillStyle='#000';ectx.fillRect(0,0,EW,EH);ectx.fillStyle='#fff';
    [
    'M39.9877 5.47776L19.9668 5.44124L20.0149 0.0260846L39.8865 0L39.9877 5.47776Z',
    'M19.9685 5.44116L19.8577 10.8928L9.89062 10.7624L9.97248 5.44638L19.9685 5.44116Z',
    'M50.0902 10.7623L40.0653 10.8666L39.9883 5.47754L49.9987 5.48276L50.0902 10.7623Z',
    'M9.88943 10.7623L9.92795 16.1879L4.94922 16.2923V10.9867C6.56707 10.8823 8.0212 10.7363 9.88943 10.7623Z',
    'M55.0252 16.2974L50.0995 16.2713L50.0898 10.7622L54.9723 10.8926L55.0252 16.2974Z',
    'M4.94984 16.2976L4.98355 21.6815L0 21.6345V16.3498L4.94984 16.2976Z',
    'M55.0254 21.6345V16.2976L59.9993 16.3237L59.9656 21.6189L55.0254 21.6345Z',
    'M9.89374 27.18L5.01613 27.1226L4.98242 21.6814L9.86485 21.7231L9.89374 27.18Z',
    'M55.025 21.6345L54.9865 27.1384L50.0799 27.1801L50.0703 21.8119L55.025 21.6345Z',
    'M19.9676 32.5691L9.96194 32.5534L9.89453 27.18L19.9242 27.1487L19.9676 32.5691Z',
    'M50.0808 27.1801L50.0086 32.5275L40.0078 32.5744L40.0608 27.1541L50.0808 27.1801Z',
    'M40.0069 32.5743L39.8865 37.9999L20.0053 37.9582L19.9668 32.5691L40.0069 32.5743Z',
    'M34.9706 24.4255H25.0709L24.9746 13.5899L34.9802 13.5847L34.9706 24.4255Z'
    ].forEach(function(d){ectx.fill(new Path2D(d))});

    var onPeace=false,onEye=false;
    function state(){
      faceCv.style.opacity=(onPeace||onEye)?'0':'1';
      peaceCv.style.opacity=onPeace?'1':'0';
      eyeCv.style.opacity=onEye?'1':'0';
    }
    function bind(sel,set){
      document.querySelectorAll(sel).forEach(function(el){
        el.addEventListener('mouseenter',function(){set(true);state()});
        el.addEventListener('mouseleave',function(){set(false);state()});
      });
    }
    bind('.profile',function(v){onPeace=v});
    bind('.cal',function(v){onEye=v});

    var mx=-9999,my=-9999,f={x:-9999,y:-9999},p={x:-9999,y:-9999},e={x:-9999,y:-9999},raf=null;
    function loop(){
      raf=null;
      if(mx>-9e3){[f,p,e].forEach(function(o){o.x+=(mx-o.x)*LERP;o.y+=(my-o.y)*LERP})}
      faceCv.style.transform='translate('+(f.x-FW/2)+'px,'+(f.y-FH/2)+'px)';
      peaceCv.style.transform='translate('+(p.x-PW/2)+'px,'+(p.y-PH/2)+'px)';
      eyeCv.style.transform='translate('+(e.x-EW/2)+'px,'+(e.y-EH/2)+'px)';
      if(Math.abs(mx-f.x)>.1||Math.abs(my-f.y)>.1)raf=requestAnimationFrame(loop);
    }
    document.addEventListener('mousemove',function(ev){mx=ev.clientX;my=ev.clientY;if(!raf)raf=requestAnimationFrame(loop)});
    document.addEventListener('mouseleave',function(){mx=-9999;my=-9999});
  })();

  /* nav com fundo ao rolar */
  var nav=document.getElementById('nav');
  onScroll(function(){nav.classList.toggle('scrolled',scrollY>20)});

  /* parallax leve no título */
  var ht=document.getElementById('heroTitle');
  onScroll(function(){ht.style.transform='translateY('+Math.min(scrollY*.12,80)+'px)'});

  /* reveal ao entrar na tela */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.rv,.cal figure').forEach(function(el,i){
    if(el.tagName==='LI')el.style.setProperty('--d',(i%9)*.05+'s');
    io.observe(el);
  });

  /* texto que acende letra por letra conforme o scroll */
  var LIT='#ffffff',UNLIT='#444444';
  var blocks=[].slice.call(document.querySelectorAll('.scrub')).map(function(el){
    var txt=el.textContent,dc=el.hasAttribute('data-dc');
    el.textContent='';
    var chars=[];
    txt.split('').forEach(function(ch,i){
      var s=document.createElement('span');
      s.textContent=ch;s.style.color=UNLIT;
      if(dc&&i===0)s.className='dc';
      el.appendChild(s);chars.push(s);
    });
    return {el:el,chars:chars,lit:0};
  });
  onScroll(function(){
    var vh=innerHeight,startAt=vh*(innerWidth<=768?.8:.88),endAt=vh*.35;
    blocks.forEach(function(b){
      var r=b.el.getBoundingClientRect();
      var p=Math.max(0,Math.min(1,(startAt-r.top)/(startAt-endAt)));
      var lit=Math.round(p*b.chars.length);
      if(lit===b.lit)return;
      b.chars.forEach(function(s,i){s.style.color=i<lit?LIT:UNLIT});
      b.lit=lit;
    });
  });

  /* (document.getElementById('tfv-text')?.getAttribute('data-tfv-text') || 'Até a próxima') revelado pelo scroll */
  var container=document.getElementById('tfv-text'),letters=[];
  (document.getElementById('tfv-text')?.getAttribute('data-tfv-text') || 'Até a próxima').split('').forEach(function(ch){
    var s=document.createElement('span');
    if(ch===' '){s.className='tfv-space'}else{s.className='tfv-letter';s.textContent=ch;letters.push(s)}
    container.appendChild(s);
  });
  var wrap=document.getElementById('tfv-wrap'),smooth=0,running=false,rafId=null;
  function progress(){
    var r=wrap.getBoundingClientRect(),sc=wrap.offsetHeight-innerHeight;
    return sc<=0?0:Math.max(0,Math.min(1,-r.top/sc));
  }
  function render(){
    var r=wrap.getBoundingClientRect();
    smooth+=(progress()-smooth)*.08;
    container.style.visibility=(r.top<innerHeight&&r.bottom>0)?'visible':'hidden';
    var total=letters.length;
    letters.forEach(function(span,i){
      var step=1/total,start=i*step*.85,end=start+step*1.4;
      var t=Math.max(0,Math.min(1,(smooth-start)/(end-start))),e,x;
      if(t<.72){x=t/.72;e=x<.5?2*x*x:-1+(4-2*x)*x}
      else{x=(t-.72)/.28;e=1+Math.sin(x*Math.PI)*.12}
      span.style.transform='translateY('+(1-e)*110+'%)';
      span.style.opacity=String(Math.min(1,e));
    });
    if(running)rafId=requestAnimationFrame(render);
  }
  new IntersectionObserver(function(es){
    if(es[0].isIntersecting){if(!running){running=true;rafId=requestAnimationFrame(render)}}
    else{running=false;if(rafId)cancelAnimationFrame(rafId);rafId=null}
  }).observe(wrap);
})();