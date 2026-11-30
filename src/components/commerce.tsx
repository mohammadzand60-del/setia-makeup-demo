'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Minus,Plus,Trash2,CheckCircle2,LockKeyhole } from 'lucide-react';
import { products,money } from '@/lib/catalog';
import { useStore,setQuantity,clearCart } from '@/lib/store';
import { ProductGrid } from './products';
import { EmptyState } from './common';
export function Wishlist(){const {wishlist,ready}=useStore();if(!ready)return <p role="status">در حال خواندن علاقه‌مندی‌ها…</p>;return wishlist.length?<ProductGrid items={products.filter(p=>wishlist.includes(p.id))}/>:<EmptyState title="جای انتخاب‌های محبوبت اینجاست" copy="روی قلب کنار محصولات بزن تا آن‌ها را برای بعد نگه داری."/>;}
export function Cart(){
 const {cart,ready}=useStore();if(!ready)return <p role="status">در حال خواندن سبد خرید…</p>;if(!cart.length)return <EmptyState title="سبدت منتظر یک انتخاب زیباست" copy="محصولات را کشف کن و انتخاب‌های دوست‌داشتنی‌ات را به سبد اضافه کن."/>;
 const total=cart.reduce((a,l)=>a+products.find(p=>p.id===l.productId)!.price*l.quantity,0);
 return <div className="commerce-grid"><div className="cart-lines">{cart.map(l=>{const p=products.find(p=>p.id===l.productId)!;return <article className="cart-line" key={`${l.productId}-${l.variant}`}><Link href={`/product/${p.slug}`}><img src={p.image} alt={p.title} width="120" height="120"/></Link><div className="cart-line-copy"><span className="product-brand">{p.brand}</span><h2><Link href={`/product/${p.slug}`}>{p.title}</Link></h2><p>{l.variant}</p><div className="quantity-control"><button aria-label={`افزایش تعداد ${p.title}`} disabled={l.quantity>=10} onClick={()=>setQuantity(p.id,l.variant,l.quantity+1)}><Plus size={15}/></button><output>{money(l.quantity)}</output><button aria-label={`کاهش تعداد ${p.title}`} disabled={l.quantity<=1} onClick={()=>setQuantity(p.id,l.variant,l.quantity-1)}><Minus size={15}/></button></div></div><div className="cart-line-total"><strong>{money(p.price*l.quantity)} <small>تومان</small></strong><button className="remove-button" aria-label={`حذف ${p.title} از سبد`} onClick={()=>setQuantity(p.id,l.variant,0)}><Trash2 size={16}/> حذف</button></div></article>;})}<Link className="text-link" href="/shop">ادامه انتخاب محصولات</Link></div><aside className="order-summary"><h2>خلاصه سبد خرید</h2><div><span>مجموع محصولات</span><strong>{money(total)} تومان</strong></div><div><span>هزینه ارسال</span><span>در دمو محاسبه نمی‌شود</span></div><div className="summary-total"><span>جمع نمایشی</span><strong>{money(total)} تومان</strong></div><Link className="button primary" href="/checkout">ادامه خرید نمایشی</Link><p className="small muted">هیچ مبلغی دریافت نمی‌شود و کالایی ارسال نخواهد شد.</p></aside></div>;
}
const digits=(s:string)=>s.replace(/[۰-۹]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
type FieldName='name'|'phone'|'province'|'city'|'address'|'postal';
const fields:{name:FieldName;label:string;placeholder:string;autocomplete:string}[]=[{name:'name',label:'نام و نام خانوادگی',placeholder:'مثلاً سارا احمدی',autocomplete:'name'},{name:'phone',label:'شماره همراه',placeholder:'۰۹۱۲۳۴۵۶۷۸۹',autocomplete:'tel'},{name:'province',label:'استان',placeholder:'نام استان',autocomplete:'address-level1'},{name:'city',label:'شهر',placeholder:'نام شهر',autocomplete:'address-level2'},{name:'address',label:'نشانی',placeholder:'خیابان، کوچه، پلاک و واحد',autocomplete:'street-address'},{name:'postal',label:'کد پستی ۱۰ رقمی',placeholder:'۱۲۳۴۵۶۷۸۹۰',autocomplete:'postal-code'}];
export function Checkout(){
 const {cart,ready}=useStore();const [errors,setErrors]=useState<Partial<Record<FieldName,string>>>({});const [done,setDone]=useState(false);const [orderTotal,setOrderTotal]=useState(0);
 const total=cart.reduce((a,l)=>a+products.find(p=>p.id===l.productId)!.price*l.quantity,0);
 if(done)return <div className="checkout-success"><CheckCircle2 size={58} strokeWidth={1}/><h2>تجربه خرید نمایشی کامل شد</h2><p>خلاصه نمایشی به مبلغ <strong>{money(orderTotal)} تومان</strong> آماده شد.</p><p>هیچ سفارش واقعی ثبت نشده، پرداختی انجام نشده و اطلاعات فرم ذخیره یا ارسال نشده است. سبد نمایشی شما خالی شد.</p><Link href="/shop" className="button primary">بازگشت به فروشگاه</Link></div>;
 if(!ready)return <p role="status">در حال آماده‌سازی…</p>;
 if(!cart.length)return <EmptyState title="ابتدا محصولی انتخاب کن" copy="برای تجربه فرم خرید، محصولی به سبد اضافه کن."/>;
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget;const data=new FormData(form);const values=Object.fromEntries(fields.map(f=>[f.name,String(data.get(f.name)||'').trim()])) as Record<FieldName,string>;const next:Partial<Record<FieldName,string>>={};
  if(values.name.length<5 || !values.name.includes(' '))next.name='نام و نام خانوادگی را کامل وارد کنید.';
  if(!/^09\d{9}$/.test(digits(values.phone)))next.phone='شماره همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود.';
  if(values.province.length<2)next.province='نام استان را وارد کنید.';
  if(values.city.length<2)next.city='نام شهر را وارد کنید.';
  if(values.address.length<12)next.address='نشانی کامل شامل خیابان و پلاک را وارد کنید.';
  if(!/^\d{10}$/.test(digits(values.postal)))next.postal='کد پستی باید دقیقاً ۱۰ رقم باشد.';
  setErrors(next);if(Object.keys(next).length){(form.elements.namedItem(Object.keys(next)[0]) as HTMLInputElement)?.focus();return;}
  setOrderTotal(total);clearCart();setDone(true);window.scrollTo({top:0,behavior:'smooth'});
 }
 return <><p className="demo-banner"><LockKeyhole size={20}/> این یک خرید آزمایشی است. لطفاً از اطلاعات نمونه استفاده کنید؛ اطلاعات فرم به هیچ سروری ارسال نمی‌شود.</p><div className="commerce-grid"><form id="checkout-form" className="checkout-form" noValidate onSubmit={submit}><h2>مشخصات دریافت‌کننده (نمایشی)</h2><div className="form-grid">{fields.map(f=><div className={`field ${f.name==='address'?'full':''}`} key={f.name}><label htmlFor={f.name}>{f.label}</label><input id={f.name} name={f.name} placeholder={f.placeholder} autoComplete={f.autocomplete} inputMode={['phone','postal'].includes(f.name)?'numeric':'text'} maxLength={f.name==='postal'?10:f.name==='phone'?11:f.name==='address'?300:80} aria-invalid={Boolean(errors[f.name])} aria-describedby={errors[f.name]?`${f.name}-error`:undefined}/>{errors[f.name]&&<span className="field-error" id={`${f.name}-error`}>{errors[f.name]}</span>}</div>)}</div><div className="shipping-placeholder"><h3>روش ارسال</h3><p>ارسال در این نسخه فعال نیست. هزینه و روش ارسال در فروشگاه واقعی تعیین خواهد شد.</p></div><p className="muted small">پرداخت آنلاین و ثبت سفارش واقعی غیرفعال است. هیچ داده شخصی در مرورگر ذخیره نمی‌شود.</p></form><aside className="order-summary"><h2>انتخاب‌های شما</h2>{cart.map(l=>{const p=products.find(p=>p.id===l.productId)!;return <div key={`${p.id}-${l.variant}`}><span>{p.title}<small>{l.variant} · {money(l.quantity)} عدد</small></span><strong>{money(p.price*l.quantity)}</strong></div>;})}<div className="summary-total"><span>جمع نمایشی</span><strong>{money(total)} تومان</strong></div><button className="button primary" type="submit" form="checkout-form">تکمیل خرید آزمایشی</button><Link className="text-link" href="/cart">ویرایش سبد خرید</Link></aside></div></>;
}
