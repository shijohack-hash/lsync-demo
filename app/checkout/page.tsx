"use client";
import {useState} from "react";
import {coupons,money,useStore,Order} from "@/lib/store";
export default function Checkout(){
 const {cart,products,orders,config,set}=useStore();
 const [code,setCode]=useState(""),[done,setDone]=useState<Order>();
 const lines=cart.flatMap(l=>{const p=products.find(p=>p.id===l.id);return p?[{...l,p}]:[]});
 const sub=lines.reduce((a,l)=>a+l.p.price*l.qty,0),off=Math.round(sub*(coupons[code.trim().toUpperCase()]??0)/100);
 const ship=sub-off>=1999?0:99,total=sub-off+ship;
 function place(e:React.FormEvent<HTMLFormElement>){e.preventDefault();
  if(lines.some(l=>cart.filter(c=>c.id===l.id).reduce((a,c)=>a+c.qty,0)>l.p.stock))return alert("Some items exceed stock. Reduce the quantity.");
  const f=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>,id="LSYNC-"+Date.now().toString(36).toUpperCase();
  const text=[`${config.name} order ${id}`,...lines.map(l=>`${l.p.name}, size ${l.size}, ${l.qty} x ${money(l.p.price)}`),`Total ${money(total)} (cash on delivery)`,`${f.name}, ${f.phone}, ${f.email}`,`${f.address}, ${f.city}, ${f.state} ${f.pin}`].join("\n");
  const o={id,name:f.name,total,status:"Pending",text};
  set({orders:[o,...orders],cart:[],products:products.map(p=>({...p,stock:p.stock-cart.filter(c=>c.id===p.id).reduce((a,c)=>a+c.qty,0)}))});setDone(o)}
 if(done)return <main className="wrap space-y-4"><h1 className="text-3xl">Order {done.id} saved</h1><p className="whitespace-pre-line">{done.text}</p>
  <a className="btn inline-block" target="_blank" href={`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(done.text)}`}>Send on WhatsApp</a></main>;
 if(!lines.length)return <main className="wrap">Your bag is empty. Add something from the shop.</main>;
 return <main className="wrap grid md:grid-cols-2 gap-8">
  <section className="space-y-3"><h2 className="text-2xl">Your bag</h2>
   {lines.map((l,i)=><div key={l.id+l.size} className="flex justify-between gap-2"><span>{l.p.name} ({l.size})</span>
    <span className="flex gap-2 items-center"><input aria-label="Quantity" type="number" min={0} className="in !w-20" value={l.qty} onChange={e=>{const v=Math.max(0,Math.floor(+e.target.value));set({cart:cart.map((c,j)=>j===i?{...c,qty:v}:c).filter(c=>c.qty)})}}/>{money(l.p.price*l.qty)}</span></div>)}
   <input className="in" placeholder="Coupon code" value={code} onChange={e=>setCode(e.target.value)}/>
   <p>Subtotal {money(sub)}<br/>Discount {money(off)}<br/>Delivery {money(ship)}<br/><b>Total {money(total)}</b></p></section>
  <form onSubmit={place} className="space-y-2"><h2 className="text-2xl">Delivery details</h2>
   {["name","phone","email","address","city","state","pin"].map(k=><input key={k} name={k} required className="in" aria-label={k} placeholder={k==="pin"?"PIN code":k[0].toUpperCase()+k.slice(1)} type={k==="email"?"email":"text"} pattern={k==="pin"?"\\d{6}":k==="phone"?"\\d{10}":undefined}/>)}
   <button className="btn">Place order (cash on delivery)</button></form></main>}
