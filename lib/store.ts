"use client";
import {create} from "zustand";
import {persist} from "zustand/middleware";

export const themes:Record<string,string>={Christmas:"#641D2C",Classic:"#1f3a5f",Sneaker:"#c62828","Sneaker Christmas":"#9b1c1c",Luxury:"#173D32",Mono:"#171717"};
export type Product={id:number;name:string;category:string;price:number;stock:number;image?:string};
export type Line={id:number;size:string;qty:number};
export type Order={id:string;name:string;total:number;status:string;text:string};
export const coupons:Record<string,number>={XMAS10:10,STYLE20:20};
export const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
export const sizes=(c:string)=>["Shoes","Sneakers"].includes(c)?["6","7","8","9","10"]:["Watches","Accessories"].includes(c)?["One size"]:["S","M","L","XL"];

const seed:[string,number,string[]][]=[
["Sneakers",2499,["Midnight Classic","Frost White Low Tops","Urban Street Runners","Winter Edition","Alpine Court"]],
["Shoes",2999,["Burgundy Loafers","Oxford Brogues","Suede Chelsea Boots","Weekend Slip-ons"]],
["T-Shirts",699,["Essential Oversized Tee","Christmas Graphic Tee","Minimal Classic Tee","Streetwear Signature Tee","Heavyweight Pocket Tee"]],
["Shirts",1299,["Classic Oxford Shirt","Forest Casual Shirt","Burgundy Festive Shirt","Linen Resort Shirt"]],
["Dresses",2199,["Winter Evening Dress","Ruby Party Dress","Classic Black Dress","Elegant Satin Dress"]],
["Watches",3499,["Midnight Chronograph","Classic Silver Watch","Gold Edition Watch","Slim Leather Watch"]],
["Accessories",499,["Leather Wallet","Premium Cap","Everyday Tote","Winter Scarf"]]];
let n=0;
const products:Product[]=seed.flatMap(([category,base,names])=>names.map((name,i)=>({id:++n,name,category,price:base+i*200,stock:n%11===0?0:12})));

const initial={products,cart:[] as Line[],wish:[] as number[],orders:[] as Order[],
 config:{name:"LSYNC",tagline:"Style for every season.",theme:"Christmas",whatsapp:"910000000000",hero:"Unwrap your style.",snow:true,heroImage:""}};

export const useStore=create<typeof initial&{set:(p:Partial<typeof initial>)=>void;add:(id:number,size:string)=>void}>()(persist((set)=>({...initial,
 set,
 add:(id,size)=>set(s=>{const stock=s.products.find(p=>p.id===id)?.stock??0;
  const have=s.cart.filter(l=>l.id===id).reduce((a,l)=>a+l.qty,0);
  if(have>=stock)return s;
  const hit=s.cart.some(l=>l.id===id&&l.size===size);
  return {cart:hit?s.cart.map(l=>l.id===id&&l.size===size?{...l,qty:l.qty+1}:l):[...s.cart,{id,size,qty:1}]};})
}),{name:"lsync",skipHydration:true}));
