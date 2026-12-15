import { useEffect } from 'react';

export default function InteractionLayer() {
 useEffect(() => {
  const spotlight=document.createElement('div');
  spotlight.className='cursor-spotlight';
  spotlight.setAttribute('aria-hidden','true');
  document.body.appendChild(spotlight);
  const move=(event:PointerEvent)=>{
   spotlight.style.setProperty('--cursor-x',event.clientX+'px');
   spotlight.style.setProperty('--cursor-y',event.clientY+'px');
   const target=event.target instanceof Element?event.target.closest<HTMLElement>('button:not(:disabled), .nav-button'):null;
   document.querySelectorAll<HTMLElement>('[data-magnetic-active="true"]').forEach(el=>{
    if(el!==target){el.style.setProperty('--mag-x','0px');el.style.setProperty('--mag-y','0px');el.removeAttribute('data-magnetic-active');}
   });
   if(target&&event.pointerType!=='touch'){
    const rect=target.getBoundingClientRect();
    target.style.setProperty('--mag-x',((event.clientX-rect.left-rect.width/2)*.08)+'px');
    target.style.setProperty('--mag-y',((event.clientY-rect.top-rect.height/2)*.08)+'px');
    target.setAttribute('data-magnetic-active','true');
   }
  };
  const reset=(event:PointerEvent)=>{
   const target=event.target instanceof Element?event.target.closest<HTMLElement>('button, .nav-button'):null;
   if(target&&!target.contains(event.relatedTarget as Node|null)){
    target.style.setProperty('--mag-x','0px');target.style.setProperty('--mag-y','0px');target.removeAttribute('data-magnetic-active');
   }
  };
  const top=document.createElement('button');
  top.type='button';top.className='back-to-top';top.setAttribute('aria-label','Retour en haut');top.textContent='↑';
  top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  document.body.appendChild(top);
  const scroll=()=>top.classList.toggle('visible',window.scrollY>420);
  window.addEventListener('pointermove',move);
  document.addEventListener('pointerout',reset);
  window.addEventListener('scroll',scroll,{passive:true});
  scroll();
  return ()=>{
   window.removeEventListener('pointermove',move);document.removeEventListener('pointerout',reset);
   window.removeEventListener('scroll',scroll);spotlight.remove();top.remove();
   document.querySelectorAll<HTMLElement>('[data-magnetic-active="true"]').forEach(el=>{el.style.setProperty('--mag-x','0px');el.style.setProperty('--mag-y','0px');el.removeAttribute('data-magnetic-active');});
  };
 },[]);
 return null;
}
