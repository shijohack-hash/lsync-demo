"use client";
import {useState} from "react";
import {money,themes,useStore,Product} from "@/lib/store";
const PASSWORD="2008"; // demo only: visible in browser code
export default function Admin(){
 const {products,orders,config,set}=useStore();const [ok,setOk]=useState(false);
 if(!ok)return <main className="wrap max-w-sm"><label>Admin password<input type="password" className="in" onChange={e=>setOk(e.target.value===PASSWORD)}/></label></main>;
 const edit=(id:number,c:Partial<Product>)=>set({products:products.map(p=>p.id===id?{...p,...c}:p)});
 return <main className="wrap space-y-6">
  <p>Revenue {money(orders.filter(o=>o.status!=="Cancelled").reduce((a,o)=>a+o.total,0))}, {orders.length} orders, {products.length} products, {products.filter(p=>p.stock<5).length} low stock</p>
  <h2 className="text-2xl">Store</h2>
  {(["name","tagline","hero","heroImage","whatsapp"] as const).map(k=><label key={k} className="block capitalize">{k}<input className="in" value={config[k]??""} onChange={e=>set({config:{...config,[k]:e.target.value}})}/></label>)}
  <select aria-label="Theme" className="in" value={config.theme} onChange={e=>set({config:{...config,theme:e.target.value}})}>{Object.keys(themes).map(t=><option key={t}>{t}</option>)}</select>
  <label className="block"><input type="checkbox" checked={config.snow} onChange={e=>set({config:{...config,snow:e.target.checked}})}/> Snowfall</label>
  <h2 className="text-2xl">Orders</h2>
  {orders.map(o=><details key={o.id}><summary>{o.id}, {o.name}, {money(o.total)}, {o.status}</summary><p className="whitespace-pre-line">{o.text}</p>
   <select aria-label="Status" className="in" value={o.status} onChange={e=>set({orders:orders.map(x=>x.id===o.id?{...x,status:e.target.value}:x)})}>{["Pending","Confirmed","Packed","Shipped","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}</select></details>)}
  <h2 className="text-2xl">Products</h2>
  <button className="btn" onClick={()=>set({products:[{id:Date.now(),name:"New product",category:"Accessories",price:499,stock:10},...products]})}>Add product</button>
  {products.map(p=><div key={p.id} className="grid grid-cols-2 md:grid-cols-6 gap-2">
   {(["name","category","price","stock","image"] as const).map(k=><input key={k} aria-label={k} placeholder={k==="image"?"Image URL":k} className="in" type={k==="price"||k==="stock"?"number":"text"} value={p[k]??""} onChange={e=>edit(p.id,{[k]:k==="price"||k==="stock"?Math.max(0,+e.target.value):e.target.value})}/>)}
   <button onClick={()=>confirm(`Delete ${p.name}?`)&&set({products:products.filter(x=>x.id!==p.id)})}>Delete</button></div>)}
 </main>}
