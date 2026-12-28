"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {themes,useStore} from "@/lib/store";
export default function Shell({children}:{children:React.ReactNode}){
 const [ready,setReady]=useState(false);
 const {config,cart}=useStore();
 useEffect(()=>{Promise.resolve(useStore.persist.rehydrate()).then(()=>setReady(true))},[]);
 if(!ready)return <p className="wrap">Loading…</p>;
 const xmas=config.theme.includes("Christmas");
 return <div className={"min-h-screen "+(config.theme==="Sneaker"?"dark-shop":"")} style={{"--p":themes[config.theme]} as React.CSSProperties}>
  <p className="text-center text-sm text-white p-2" style={{background:"var(--p)"}}>{xmas?"Use XMAS10 for 10% off":"Use STYLE20 for 20% off"}</p>
  <nav className="wrap flex justify-between items-center"><Link href="/" className="text-xl font-serif">{config.name}</Link>
   <span className="flex gap-4"><Link href="/">Shop</Link><Link href="/checkout">Bag ({cart.reduce((a,l)=>a+l.qty,0)})</Link></span></nav>
  {xmas&&config.snow&&<div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden motion-reduce:hidden">
   <style>{"@keyframes f{to{transform:translateY(105vh)}}"}</style>
   {Array.from({length:90},(_,i)=><span key={i} className="absolute -top-6" style={{left:`${(i*37)%100}%`,fontSize:8+i%5*4,color:"#dbeafe",textShadow:"0 0 3px #64748b",animation:`f ${7+i%8}s linear -${i%15}s infinite`}}>{i%3?"•":"❄"}</span>)}</div>}
  {children}
  <footer className="wrap text-sm text-neutral-500">{config.name}. {config.tagline}</footer>
  <a className="btn fixed bottom-4 right-4" href={`https://wa.me/${config.whatsapp}`} target="_blank">WhatsApp</a>
 </div>}
