'use client';
import { useSyncExternalStore } from 'react';
import { products, Product } from './catalog';
export type CartLine = { productId: string; variant: string; quantity: number };
type Store = { cart: CartLine[]; wishlist: string[]; ready: boolean; storageError: boolean };
const empty: Store = { cart: [], wishlist: [], ready: false, storageError: false };
let state = empty;
let initialized = false;
const listeners = new Set<()=>void>();
const KEY = 'setia-store-v1';
function parse(raw: string | null): Store {
  if (!raw) return {...empty,ready:true};
  const value = JSON.parse(raw);
  const cart: CartLine[] = [];
  if (Array.isArray(value.cart)) for (const line of value.cart) {
    const product=products.find(p=>p.id===line?.productId && p.available);
    if (!product || !product.variants.some(v=>v.name===line.variant) || !Number.isInteger(line.quantity) || line.quantity<1) continue;
    const existing=cart.find(l=>l.productId===line.productId && l.variant===line.variant);
    if (existing) existing.quantity=Math.min(10,existing.quantity+line.quantity);
    else cart.push({productId:product.id,variant:line.variant,quantity:Math.min(10,line.quantity)});
  }
  const wishlist=Array.isArray(value.wishlist) ? [...new Set<string>(value.wishlist.filter((id:unknown)=>typeof id==='string' && products.some(p=>p.id===id)))] : [];
  return {cart,wishlist,ready:true,storageError:false};
}
function emit(){listeners.forEach(listener=>listener());}
function initialize(){
  if(initialized) return;
  initialized=true;
  try {state=parse(localStorage.getItem(KEY));} catch {state={...empty,ready:true,storageError:true};}
  window.addEventListener('storage',event=>{if(event.key!==KEY && event.key!==null)return;try{state=parse(event.newValue);emit();}catch{/* Ignore malformed data from another tab. */}});
}
function subscribe(listener:()=>void){initialize();listeners.add(listener);return ()=>{listeners.delete(listener);};}
function commit(next:Store){
  state=next;
  try {localStorage.setItem(KEY,JSON.stringify({cart:state.cart,wishlist:state.wishlist}));state={...state,storageError:false};}
  catch {state={...state,storageError:true};}
  emit();
}
export function useStore(){return useSyncExternalStore(subscribe,()=>state,()=>empty);}
export function addToCart(product:Product,variant:string,quantity=1){
 initialize();if(!product.available || !product.variants.some(v=>v.name===variant))return;
 const cart=[...state.cart];const index=cart.findIndex(l=>l.productId===product.id && l.variant===variant);
 if(index>=0)cart[index]={...cart[index],quantity:Math.min(10,cart[index].quantity+quantity)};
 else cart.push({productId:product.id,variant,quantity:Math.max(1,Math.min(10,quantity))});
 commit({...state,cart});
}
export function setQuantity(productId:string,variant:string,quantity:number){initialize();commit({...state,cart:quantity<=0?state.cart.filter(l=>l.productId!==productId || l.variant!==variant):state.cart.map(l=>l.productId===productId && l.variant===variant?{...l,quantity:Math.min(10,Math.max(1,Math.floor(quantity)))}:l)});}
export function toggleWishlist(id:string){initialize();commit({...state,wishlist:state.wishlist.includes(id)?state.wishlist.filter(x=>x!==id):[...state.wishlist,id]});}
export function clearCart(){initialize();commit({...state,cart:[]});}
