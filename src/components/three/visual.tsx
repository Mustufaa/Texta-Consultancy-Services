'use client';
import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
const Scene=dynamic(()=>import('./scene'),{ssr:false});
const subscribe=()=>()=>{};
function supported(){if(navigator.hardwareConcurrency<4)return false;try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}}
let capability:boolean|undefined;
class Boundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}}render(){return this.state.failed?this.props.fallback:this.props.children}}
export function Visual({kind='network',category=0,onSelect}:{kind?:'network'|'orbit';category?:number;onSelect?:(n:number)=>void}){const container=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);const [loaded,setLoaded]=useState(false);const capable=useSyncExternalStore(subscribe,()=>{capability??=supported();return capability},()=>false);useEffect(()=>{const observer=new IntersectionObserver(([entry])=>{setVisible(entry.isIntersecting);if(entry.isIntersecting)setLoaded(true)},{rootMargin:'120px'});if(container.current)observer.observe(container.current);return()=>observer.disconnect()},[]);const fallback=<div className={`static-${kind}`} aria-hidden="true"><i/><i/><i/><i/><i/><span/></div>;return <div className={`visual visual-${kind}`} ref={container} aria-label={kind==='network'?'Conceptual talent network, not a map of office locations':'Gold orbital motif'} role="img"><Boundary fallback={fallback}>{loaded&&capable?<Scene kind={kind} category={category} onSelect={onSelect} visible={visible}/>:fallback}</Boundary></div>}
