'use strict';

// Motion never gates interaction. Revert animations if the visitor changes OS preferences.
const coffeeMotion=(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let observer,context;
  const played=new Set();
  function reset(){
    observer?.disconnect();
    context?.revert();
    context=null;
  }
  media.addEventListener('change',reset);
  function run(make){
    if(media.matches||!window.gsap)return;
    context??=gsap.context(()=>{});
    context.add(make);
  }
  function enter(selector,vars){
    const els=document.querySelectorAll(selector);
    if(els.length)gsap.from(els,{duration:.44,ease:'power3.out',clearProps:'transform,opacity,clipPath',...vars});
  }
  function render(changed,stepChanged){
    reset();
    if(changed)played.clear();
    run(()=>{
      if(changed&&document.querySelector('.coffeehouse')){
        gsap.timeline({defaults:{ease:'power3.out',clearProps:'transform,opacity,clipPath'}})
          .from('.feature-photo .scene',{clipPath:'inset(0 0 0 24%)',opacity:.25,duration:.95})
          .from('.welcome h1,.maya-welcome p,.welcome .finder-session',{opacity:.2,y:18,duration:.58,stagger:.09},.05)
          .from('.welcome .visual-choice',{y:9,duration:.45,stagger:.07},.34);
      }
      if(changed||stepChanged){
        enter('.finder-band .quick-replies button,.finder-standalone .quick-replies button,.chat-match',{y:14,opacity:.3,stagger:.045});
        enter('.answer-trail button:last-child',{scale:.93});
      }
      if(changed){
        enter('#catalogResults .product:nth-child(-n+6)',{opacity:.35,y:18,stagger:.045});
        enter('.receipt,.cartline,.grid2>form,.grid2>aside',{opacity:.4,y:12,stagger:.05});
      }
      if(!('IntersectionObserver' in window))return;
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries){
          const el=entry.target;
          if(!entry.isIntersecting||!el.isConnected)continue;
          observer.unobserve(el);
          played.add(el.className);
          run(()=>{
            if(el.classList.contains('coffee-help')){
              gsap.from(el.querySelectorAll('.sprig path'),{strokeDasharray:1,strokeDashoffset:1,duration:1.1,stagger:.1,ease:'power2.inOut',clearProps:'strokeDasharray,strokeDashoffset'});
              gsap.from(el.querySelectorAll('.sprig circle'),{scale:0,transformOrigin:'center',delay:.6,duration:.32,stagger:.065,ease:'back.out(1.8)',clearProps:'transform,transformOrigin'});
            }
            const pictures=el.querySelectorAll('.scene,.islands');
            const items=el.querySelectorAll('.product,.menu-category,.region-names button,details');
            if(pictures.length)gsap.from(pictures,{clipPath:'inset(0 0 13% 0)',scale:.975,duration:.85,ease:'power3.out',clearProps:'clipPath,transform'});
            if(items.length)gsap.from(items,{opacity:.35,y:20,stagger:.065,duration:.55,ease:'power3.out',clearProps:'opacity,transform'});
          });
        }
      },{threshold:.1});
      document.querySelectorAll('.home-products,.story,.atlas,.coffee-help').forEach(el=>{
        if(!played.has(el.className))observer.observe(el);
      });
    });
  }
  return {
    render,
    react(step){
      // One small gesture per answer, independent of the blinking and gaze layers.
      const poses=[
        null,
        ['.maya-head',{rotation:3,transformOrigin:'50% 90%'}],
        ['.maya-cup',{y:-7,x:2}],
        ['.maya-brows',{y:-3}],
        ['.maya-head',{y:4,rotation:-2,transformOrigin:'50% 90%'}],
        ['.maya-cup',{y:-10,x:-3}]
      ];
      const [selector,pose]=poses[step];
      const target=document.querySelector('.maya-host '+selector);
      if(!target)return;
      run(()=>{
        gsap.to(target,{...pose,duration:.29,repeat:1,yoyo:true,ease:'sine.inOut'});
        if(step===5)gsap.to('.maya-host .maya-smile-line',{scaleX:1.28,scaleY:1.5,transformOrigin:'center',duration:.42,repeat:1,yoyo:true});
      });
    },
    region(){run(()=>{
      enter('.islands button[aria-pressed=true]',{scale:.65,ease:'back.out(2)'});
      enter('#regionalBeans h3,#regionalBeans p,.bean-link',{opacity:.3,x:12,stagger:.035});
    })},
    option(key){
      run(()=>{
        if(key==='temp')enter('.detail .product-image img',{scale:1.06,opacity:.35,duration:.56});
        if(key==='sweet')enter('.meters div:last-child b',{scaleX:0,transformOrigin:'left'});
        if(['milk','size','qty','type'].includes(key))enter('.detailprice,.cup-preview p',{y:5,opacity:.5});
        enter('.choices button.selected:focus',{scale:.94,ease:'back.out(2)'});
      });
    },
    bag(){run(()=>{
      enter('#drawer .cartline',{opacity:.3,x:24,stagger:.055});
      enter('#drawer .delivery-progress i',{scaleX:0,transformOrigin:'left',duration:.65});
    })},
    saved(){run(()=>enter('.favorite.saved:focus',{scale:.7,ease:'back.out(3)'}))}
  };
})();

// The SVG faces opposite directions in the welcome and the guide.
const mayaEyes=(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let pupils,point,frame;
  function update(){
    frame=0;
    if(!pupils)return;
    if(!point||reduce.matches){
      pupils.style.removeProperty('transform');
      return;
    }
    const svg=pupils.ownerSVGElement;
    const matrix=svg.getScreenCTM();
    if(!matrix||!matrix.a||!matrix.d)return;
    const center=new DOMPoint(105,92).matrixTransform(matrix);
    const dx=point.x-center.x,dy=point.y-center.y;
    const distance=Math.hypot(dx,dy,76);
    const x=4.1*Math.sign(matrix.a)*dx/distance;
    const y=2.7*Math.sign(matrix.d)*dy/distance;
    pupils.style.transform=`translate(${x}px,${y}px)`;
  }
  function schedule(){
    if(pupils&&!frame)frame=requestAnimationFrame(update);
  }
  function rest(){point=null;schedule()}
  document.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch'||reduce.matches)return;
    point={x:event.clientX,y:event.clientY};
    schedule();
  },{passive:true});
  document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')rest()});
  document.documentElement.addEventListener('pointerleave',rest);
  window.addEventListener('blur',rest);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  reduce.addEventListener('change',rest);
  return {refresh(){pupils=document.querySelector('#main .maya-gaze');schedule()}};
})();
