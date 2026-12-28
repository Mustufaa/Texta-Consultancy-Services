'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export function MotionSystem(){
 const path=usePathname();
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({duration:.8,smoothWheel:true,anchors:true});
  const raf=(time:number)=>lenis.raf(time*1000);
  gsap.ticker.add(raf);
  lenis.on('scroll',ScrollTrigger.update);
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target as HTMLElement;
    observer.unobserve(el);
    el.animate([{transform:'translateY(24px)'},{transform:'translateY(0)'}],{duration:800,easing:'cubic-bezier(0.22, 1, 0.36, 1)'});
   });
  },{threshold:.05});
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el=>observer.observe(el));
  const context=gsap.context(()=>{
   gsap.utils.toArray<HTMLElement>('.process-line').forEach(el=>{
    ScrollTrigger.create({
     trigger:el.parentElement,
     start:'top 75%',
     end:'bottom 60%',
     scrub:1,
     onUpdate:self=>{el.style.transform=`scaleY(${self.progress})`},
    });
   });
  });
  return()=>{
   observer.disconnect();
   context.revert();
   gsap.ticker.remove(raf);
   lenis.destroy();
  };
 },[path]);
 return null;
}
