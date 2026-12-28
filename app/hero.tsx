"use client";
import {dresses,byCategory} from "./photos";
import {useStore} from "@/lib/store";

export function Shoe({className="",color="#c62828"}:{className?:string;color?:string}){return <svg viewBox="0 0 220 140" className={className} aria-hidden>
 <path d="M22 108V34q20-14 44-4l8 26q22 4 42 22l60 14q30 8 30 22v4H22Z" fill="#f4f4f4"/>
 <path d="M22 34q20-14 44-4l8 26-10 52H22ZM150 90l26 4q26 8 28 20h-62Z" fill={color}/>
 <path d="M50 96q50 6 112-6-50 30-112 20Z" fill={color}/>
 <path d="M76 62l20-6M88 70l20-7M101 77l19-7M20 114h188" stroke="#222" strokeWidth="6" strokeLinecap="round" fill="none"/>
 <rect x="18" y="116" width="190" height="14" rx="7" fill="#fff"/><rect x="24" y="128" width="178" height="6" rx="3" fill={color}/></svg>}

export const shoePhotos=["https://images.unsplash.com/photo-1658492572022-ecf972b354a0?fm=jpg&q=70&w=1200&auto=format&fit=crop","https://images.unsplash.com/photo-1595309849731-f7ce86eda9fc?fm=jpg&q=70&w=1200&auto=format&fit=crop"];
const santa="https://images.unsplash.com/photo-1674859146251-53c7c74a76fd?fm=jpg&q=70&w=1200&auto=format&fit=crop";

export default function Hero(){
 const {config,products}=useStore();const t=config.theme,img=config.heroImage;
 const art=(fallback:React.ReactNode)=>img?<img src={img} alt="" className="w-full max-h-96 object-cover rounded-2xl"/>:fallback;
 const shop=(label:string,cls="")=><a href="#shop" className={"btn inline-block "+cls}>{label}</a>;
 if(t==="Sneaker")return <section className="grid md:grid-cols-2 gap-6 items-center py-8">
  <div className="space-y-5"><h1 className="text-4xl md:text-6xl font-bold !font-sans">{config.hero}</h1><p className="text-neutral-400">Fresh pairs for court, street and weekend.</p>{shop("Explore")}</div>
  <div style={{background:"radial-gradient(circle,#c6282866,transparent 65%)"}}>{art(<img src={shoePhotos[0]} alt="Red sneaker" className="w-full h-80 object-cover rounded-2xl"/>)}
   <div className="rounded-xl bg-white/10 p-4 max-w-xs mx-auto"><b>Get 20% off</b><p className="text-sm">Use code STYLE20 at checkout.</p></div></div></section>;
 if(t==="Sneaker Christmas")return <>
  <section className="grid md:grid-cols-2 items-center gap-6 rounded-2xl p-8" style={{background:"linear-gradient(120deg,#fff,#dfe3e8)"}}>
   <div className="text-center space-y-4"><p className="text-7xl" style={{color:"var(--p)",fontFamily:"'Snell Roundhand','Brush Script MT',cursive"}}>Christmas</p><h1 className="text-2xl">{config.hero}</h1>{shop("Discover")}</div>
   {art(<img src={shoePhotos[1]} alt="Sneakers" className="w-full h-80 object-cover rounded-2xl"/>)}</section>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{byCategory.Sneakers.slice(1,5).map(s=><img key={s} src={s} alt="Sneakers" className="w-full aspect-square object-cover rounded-xl"/>)}</div>
  <ul className="flex gap-3 overflow-x-auto">{products.filter(p=>p.category==="Sneakers").map(p=><li key={p.id} className="shrink-0 flex items-center gap-2 border rounded-lg bg-white px-3 py-2"><img src={byCategory.Sneakers[p.id%6]} alt="" className="w-12 h-12 rounded object-cover"/>{p.name}</li>)}</ul></>;
 if(t==="Christmas")return <section className="rounded-3xl text-white px-6 py-10 grid md:grid-cols-2 items-center gap-6" style={{background:"radial-gradient(circle at 75% 40%,#a8433a,#641D2C 55%,#3a0f19)"}}>
  <div className="space-y-5 text-center md:text-left"><p className="tracking-wide">The Christmas collection</p><h1 className="text-5xl md:text-7xl italic">{config.hero}</h1><p className="text-white/80">Festive fashion, footwear and gifts for everyone on your list.</p>
   <a href="#shop" className="inline-block border border-white px-6 py-3">Shop all gifts</a></div>{art(<div className="relative"><img src={dresses[0]} alt="Model in a red dress" className="w-full h-[28rem] object-cover object-top rounded-2xl"/><img src={santa} alt="Santa Claus" className="absolute -bottom-3 -left-3 w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-white"/></div>)}</section>;
 return <section className="grid md:grid-cols-2 items-center bg-[#e9e6df]">
  <div className="p-10 space-y-5"><h1 className="text-5xl">{config.hero}</h1><p>Effortless pieces for every day.</p>{shop("Shop now","!rounded-none")}</div>
  {art(<img src={dresses[0]} alt="Model in a red dress" className="w-full h-[28rem] object-cover object-top "/>)}</section>}
