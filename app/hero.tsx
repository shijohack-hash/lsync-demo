"use client";
import {useStore} from "@/lib/store";

export function Shoe({className="",color="#c62828"}:{className?:string;color?:string}){return <svg viewBox="0 0 220 140" className={className} aria-hidden>
 <path d="M22 108V34q20-14 44-4l8 26q22 4 42 22l60 14q30 8 30 22v4H22Z" fill="#f4f4f4"/>
 <path d="M22 34q20-14 44-4l8 26-10 52H22ZM150 90l26 4q26 8 28 20h-62Z" fill={color}/>
 <path d="M50 96q50 6 112-6-50 30-112 20Z" fill={color}/>
 <path d="M76 62l20-6M88 70l20-7M101 77l19-7M20 114h188" stroke="#222" strokeWidth="6" strokeLinecap="round" fill="none"/>
 <rect x="18" y="116" width="190" height="14" rx="7" fill="#fff"/><rect x="24" y="128" width="178" height="6" rx="3" fill={color}/></svg>}

function Santa(){return <svg viewBox="0 0 260 300" role="img" aria-label="Santa Claus with a gift sack" className="w-56 md:w-80 mx-auto">
 <circle cx="205" cy="200" r="52" fill="#7a5230"/><path d="M185 152l22-16 10 22Z" fill="#7a5230"/>
 <path d="M55 290q0-140 75-140t75 140Z" fill="#c1121f"/><path d="M118 165h24v125h-24Z" fill="#fff"/>
 <path d="M58 248h144v22H58Z" fill="#171717"/><rect x="112" y="244" width="36" height="30" rx="4" fill="none" stroke="#D4AF69" strokeWidth="7"/>
 <path d="M70 190q-45 10-40 50M190 190q30 0 22-38" stroke="#c1121f" strokeWidth="28" fill="none" strokeLinecap="round"/>
 <circle cx="30" cy="246" r="15" fill="#173D32"/><circle cx="212" cy="148" r="15" fill="#173D32"/>
 <circle cx="130" cy="108" r="46" fill="#f2c4a0"/>
 <path d="M82 112q4 90 48 90t48-90q-20 30-48 16-28 14-48-16Z" fill="#fff"/>
 <path d="M104 134q14-14 26 0 12-14 26 0-12 14-26 4-14 10-26-4Z" fill="#eee"/>
 <circle cx="113" cy="100" r="5"/><circle cx="147" cy="100" r="5"/><circle cx="130" cy="116" r="10" fill="#e58b7b"/>
 <path d="M84 82q14-72 72-60 38 14 42 68l-20-26-4 18Z" fill="#c1121f"/>
 <rect x="78" y="68" width="104" height="22" rx="11" fill="#fff"/><circle cx="199" cy="94" r="15" fill="#fff"/></svg>}

export default function Hero(){
 const {config,products}=useStore();const t=config.theme,img=config.heroImage;
 const art=(fallback:React.ReactNode)=>img?<img src={img} alt="" className="w-full max-h-96 object-cover rounded-2xl"/>:fallback;
 const shop=(label:string,cls="")=><a href="#shop" className={"btn inline-block "+cls}>{label}</a>;
 if(t==="Sneaker")return <section className="grid md:grid-cols-2 gap-6 items-center py-8">
  <div className="space-y-5"><h1 className="text-4xl md:text-6xl font-bold !font-sans">{config.hero}</h1><p className="text-neutral-400">Fresh pairs for court, street and weekend.</p>{shop("Explore")}</div>
  <div style={{background:"radial-gradient(circle,#c6282866,transparent 65%)"}}>{art(<div className="relative h-72"><Shoe className="absolute w-3/4 -rotate-[18deg] left-0 top-12"/><Shoe color="#8e1c1c" className="absolute w-2/3 rotate-[24deg] right-0 top-0"/></div>)}
   <div className="rounded-xl bg-white/10 p-4 max-w-xs mx-auto"><b>Get 20% off</b><p className="text-sm">Use code STYLE20 at checkout.</p></div></div></section>;
 if(t==="Sneaker Christmas")return <>
  <section className="grid md:grid-cols-2 items-center gap-6 rounded-2xl p-8" style={{background:"linear-gradient(120deg,#fff,#dfe3e8)"}}>
   <div className="text-center space-y-4"><p className="text-7xl" style={{color:"var(--p)",fontFamily:"'Snell Roundhand','Brush Script MT',cursive"}}>Christmas</p><h1 className="text-2xl">{config.hero}</h1>{shop("Discover")}</div>
   {art(<div><Shoe color="#6b7280" className="w-4/5"/><Shoe color="#6b7280" className="w-4/5 ml-auto"/></div>)}</section>
  <ul className="flex gap-3 overflow-x-auto">{products.filter(p=>p.category==="Sneakers").map(p=><li key={p.id} className="shrink-0 flex items-center gap-2 border rounded-lg bg-white px-3 py-2"><Shoe className="w-12"/>{p.name}</li>)}</ul></>;
 if(t==="Christmas")return <section className="rounded-3xl text-white px-6 py-10 grid md:grid-cols-2 items-center gap-6" style={{background:"radial-gradient(circle at 75% 40%,#a8433a,#641D2C 55%,#3a0f19)"}}>
  <div className="space-y-5 text-center md:text-left"><p className="tracking-wide">The Christmas collection</p><h1 className="text-5xl md:text-7xl italic">{config.hero}</h1><p className="text-white/80">Festive fashion, footwear and gifts for everyone on your list.</p>
   <a href="#shop" className="inline-block border border-white px-6 py-3">Shop all gifts</a></div>{art(<Santa/>)}</section>;
 return <section className="grid md:grid-cols-2 items-center bg-[#e9e6df]">
  <div className="p-10 space-y-5"><h1 className="text-5xl">{config.hero}</h1><p>Effortless pieces for every day.</p>{shop("Shop now","!rounded-none")}</div>
  {art(<div className="h-80" style={{background:"linear-gradient(115deg,#77736a 45%,#d8d3c8 45%)"}}/>)}</section>}
