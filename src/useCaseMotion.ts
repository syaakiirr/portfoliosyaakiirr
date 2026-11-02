import { useLayoutEffect, type RefObject } from "react";

export default function useCaseMotion(root:RefObject<HTMLElement|null>,page:string) {
 useLayoutEffect(()=>{
  const container=root.current;
  if(!container)return;
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  const animations=new Map<Element,Animation>();
  let observer:IntersectionObserver|undefined;
  const reset=()=>{
   observer?.disconnect();
   animations.forEach(animation=>animation.cancel());
   animations.clear();
  };
  const setup=()=>{
   reset();
   if(preference.matches)return;
   const targets=container.querySelectorAll(".case-hero h1, .case-hero p, .case-cover, .case-facts > div, .case-wide-preview, .case-section > *, .case-screen-group > header, .case-screen-list > figure");
   observer=new IntersectionObserver(entries=>{
    let stagger=0;
    entries.forEach(entry=>{
     if(!entry.isIntersecting)return;
     const animation=animations.get(entry.target);
     if(animation){animation.effect?.updateTiming({delay:Math.min(stagger++*75,225)});animation.play();}
     observer?.unobserve(entry.target);
    });
   },{threshold:0,rootMargin:"0px 0px -32px 0px"});
   targets.forEach(element=>{
    // The screenshots animate individually, without an animated parent layer.
    if(element.classList.contains("case-screen-groups"))return;
    const animation=element.animate([
     {opacity:0,translate:"0 32px",filter:"blur(6px)"},
     {opacity:1,translate:"0 0",filter:"blur(0px)"}
    ],{duration:1200,easing:"cubic-bezier(.16,1,.3,1)",fill:"both"});
    animation.pause();
    animation.currentTime=0;
    animation.onfinish=()=>{animation.cancel();animations.delete(element);};
    animations.set(element,animation);
    observer!.observe(element);
   });
  };
  const revealFocus=(event:FocusEvent)=>{
   if(!(event.target instanceof Node))return;
   if(event.target instanceof Element && event.target.matches("h1[tabindex='-1']"))return;
   for(const [element,animation] of animations){if(element.contains(event.target)){animation.cancel();animations.delete(element);observer?.unobserve(element);}}
  };
  setup();
  container.addEventListener("focusin",revealFocus);
  preference.addEventListener("change",setup);
  return()=>{reset();container.removeEventListener("focusin",revealFocus);preference.removeEventListener("change",setup);};
 },[root,page]);
}
