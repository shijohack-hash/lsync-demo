"use client";
import {dresses,byCategory} from "./photos";
import Hero,{Shoe,shoePhotos} from "./hero";
import {useState} from "react";
import {money,sizes,useStore,Product} from "@/lib/store";
function Card({p}:{p:Product}){
 const {add,wish,set}=useStore();const [size,setSize]=useState(sizes(p.category)[0]);const liked=wish.includes(p.id);
 return <article className="bg-white rounded-xl p-3 flex flex-col gap-2 border border-neutral-200">
  <div className="relative aspect-square rounded-lg grid place-items-center text-5xl font-serif text-amber-200" style={{background:"linear-gradient(145deg,var(--p),#171717)"}}>
   {p.image||byCategory[p.category]?<img src={p.image||byCategory[p.category][p.id%byCategory[p.category].length]} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover rounded-lg"/>:["Shoes","Sneakers"].includes(p.category)?<Shoe className="w-4/5"/>:p.name[0]}
   <button aria-label="Wishlist" aria-pressed={liked} className="absolute top-2 right-3 text-2xl" onClick={()=>set({wish:liked?wish.filter(i=>i!==p.id):[...wish,p.id]})}>{liked?"♥":"♡"}</button></div>
  <h3>{p.name}</h3><p className="text-sm">{p.category}, {money(p.price)}</p>
  <select aria-label="Size" className="in" value={size} onChange={e=>setSize(e.target.value)}>{sizes(p.category).map(s=><option key={s}>{s}</option>)}</select>
  <button className="btn" disabled={!p.stock} onClick={()=>add(p.id,size)}>{p.stock?"Add to bag":"Out of stock"}</button></article>}
export default function Home(){
 const {products,config,wish}=useStore();
 const [q,setQ]=useState(""),[cat,setCat]=useState("All"),[sort,setSort]=useState("new");
 const list=products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())&&(cat==="All"||(cat==="Wishlist"?wish.includes(p.id):p.category===cat)))
  .sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:b.id-a.id);
 return <main className="wrap space-y-6">
  <Hero/>
  <div id="shop" className="grid md:grid-cols-3 gap-2">
   <input className="in" placeholder="Search products" value={q} onChange={e=>setQ(e.target.value)}/>
   <select aria-label="Category" className="in" value={cat} onChange={e=>setCat(e.target.value)}>{["All","Wishlist",...new Set(products.map(p=>p.category))].map(c=><option key={c}>{c}</option>)}</select>
   <select aria-label="Sort" className="in" value={sort} onChange={e=>setSort(e.target.value)}><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
  <p>{list.length?`${list.length} products`:"No products match. Change the search or category."}</p>
  <div className="grid-p">{list.map(p=><Card key={p.id} p={p}/>)}</div><h2 className="text-3xl text-center pt-8">The lookbook</h2><div className="grid-p">{dresses.map(d=><img key={d} src={d} alt="Model in a red dress" loading="lazy" className="w-full aspect-[3/4] object-cover rounded-xl"/>)}</div></main>}
