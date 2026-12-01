'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Search, ShoppingBag, Heart, UserRound, Menu, X, ChevronDown, Leaf, MessageCircle, Sparkles, PackageCheck } from 'lucide-react';
import { categories, money, contact } from '@/lib/catalog';
import { useStore } from '@/lib/store';

export function Header(){
 const {cart,wishlist,storageError}=useStore();const [menu,setMenu]=useState(false);const [mega,setMega]=useState(false);
 const path=usePathname();const drawer=useRef<HTMLDialogElement>(null);const menuButton=useRef<HTMLButtonElement>(null);
 const searchAction=`${process.env.NEXT_PUBLIC_SETIA_BASE_PATH ?? ''}/shop/`;
 useEffect(()=>{if(menu){drawer.current?.showModal();document.body.style.overflow='hidden';}else{drawer.current?.close();document.body.style.overflow='';}return ()=>{document.body.style.overflow='';};},[menu]);
 const close=()=>{setMenu(false);setMega(false);menuButton.current?.focus();};
 return <>
  <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
  <div className="announcement"><span>به دنیای زیبایی ستیا خوش اومدی ✨</span><Link href="/about">زیبایی، با انتخاب‌های آگاهانه</Link></div>
  <header className="site-header">
   <div className="header-main container">
    <button className="icon-button mobile-only" aria-label="باز کردن منو" aria-expanded={menu} ref={menuButton} onClick={()=>setMenu(true)}><Menu/></button>
    <Link href="/" className="logo-link" aria-label="ستیا میکاپ، صفحه اصلی"><img src="/brand/logo-horizontal.svg" alt="ستیا میکاپ | SETIA MAKEUP" width="188" height="58"/></Link>
    <form action={searchAction} className="header-search" role="search"><Search size={20}/><input name="q" aria-label="جستجوی محصول" placeholder="دنبال چی می‌گردی؟ محصول، دسته یا مجموعه..."/><button type="submit">جستجو</button></form>
    <div className="header-actions">
     <Link href="/account" className="account-link"><UserRound size={21}/><span>حساب من</span></Link><span className="header-divider"/>
     <Link className="icon-button" href="/wishlist" aria-label={`علاقه‌مندی‌ها، ${wishlist.length} محصول`}><Heart size={22}/>{wishlist.length>0&&<b className="count">{money(wishlist.length)}</b>}</Link>
     <Link className="icon-button" href="/cart" aria-label={`سبد خرید، ${cart.reduce((a,l)=>a+l.quantity,0)} محصول`}><ShoppingBag size={22}/><b className="count">{money(cart.reduce((a,l)=>a+l.quantity,0))}</b></Link>
    </div>
   </div>
   <nav className="desktop-nav container" aria-label="منوی اصلی">
    <div className="mega-wrap"><button aria-expanded={mega} className="category-trigger" onClick={()=>setMega(!mega)} onKeyDown={e=>{if(e.key==='Escape')setMega(false);}}><Menu size={17}/> دسته‌بندی محصولات <ChevronDown size={14}/></button>
     {mega&&<div className="mega-menu" onKeyDown={e=>{if(e.key==='Escape')setMega(false);}}><div><span className="eyebrow">دنیای ستیا</span><h3>هر روز، انتخابی برای خودت</h3><Link href="/shop" onClick={()=>setMega(false)}>مشاهده همه محصولات</Link></div><div className="mega-links">{categories.map(c=><Link key={c.slug} href={`/category/${c.slug}`} onClick={()=>setMega(false)}>{c.title}</Link>)}</div><img src="/images/lipstick.webp" alt="رژ لب مجموعه ستیا" width="150" height="150"/></div>}
    </div>
    {['face','eyes','lips','skin','hair','fragrance'].map(s=>{const c=categories.find(c=>c.slug===s)!;return <Link key={s} aria-current={path===`/category/${s}`?'page':undefined} href={`/category/${s}`}>{c.title}</Link>;})}
    <Link href="/brands">برندها</Link><Link href="/blog">مجله زیبایی</Link><Link className="sale-link" href="/shop?sale=1"><Sparkles size={15}/> پیشنهادهای ویژه</Link>
   </nav>
   <form action={searchAction} className="mobile-search" role="search"><Search size={18}/><input name="q" aria-label="جستجوی محصول در موبایل" placeholder="جستجو در دنیای ستیا"/><button type="submit">جستجو</button></form>
  </header>
  <dialog className="mobile-drawer" ref={drawer} onCancel={()=>setMenu(false)} aria-label="منوی محصولات"><div className="drawer-head"><img src="/brand/logo-horizontal.svg" alt="ستیا" width="150" height="46"/><button className="icon-button" aria-label="بستن منو" onClick={close}><X/></button></div><Link onClick={close} href="/shop">همه محصولات</Link>{categories.map(c=><Link key={c.slug} href={`/category/${c.slug}`} onClick={close}>{c.title}</Link>)}<Link href="/brands" onClick={close}>برندها</Link><Link href="/shop?sale=1" onClick={close}>تخفیف‌ها</Link><Link href="/blog" onClick={close}>مجله زیبایی</Link><Link href="/account" onClick={close}>حساب من</Link></dialog>
  {storageError&&<p className="storage-notice" role="status">ذخیره‌سازی مرورگر در دسترس نیست؛ سبد و علاقه‌مندی‌ها فقط تا زمان باز بودن صفحه حفظ می‌شوند.</p>}
 </>;
}
export function Benefits(){return <section className="benefits container" aria-label="تجربه خرید ستیا">{[[Leaf,'راهنمای انتخاب محصول','کمی آگاهی، انتخابی بهتر'],[Sparkles,'دنیایی از زیبایی','تنوع آرایش و مراقبت'],[PackageCheck,'خرید آسان و سریع','یک مسیر ساده برای انتخاب'],[MessageCircle,'همراه انتخاب‌های شما','راهنما و پرسش‌های متداول']].map(([Icon,title,copy],i)=>{const I=Icon as typeof Leaf;return <Link href={i===0?'/blog':i===1?'/shop':'/faq'} key={String(title)}><I size={28} strokeWidth={1.3}/><div><strong>{String(title)}</strong><span>{String(copy)}</span></div></Link>;})}</section>;}
export function Footer(){return <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><img src="/brand/logo-light.svg" alt="SETIA MAKEUP" width="190" height="60"/><p>زیبایی، در انتخاب‌های کوچک هر روز.<br/>دنیایی برای کشف، مراقبت و دوست‌داشتن خودت.</p><span className="demo-pill">فروشگاه نمایشی · بدون پرداخت واقعی</span></div><div><h3>گشت‌وگذار در ستیا</h3><Link href="/shop">همه محصولات</Link><Link href="/brands">مجموعه‌های ستیا</Link><Link href="/blog">مجله زیبایی</Link><Link href="/wishlist">علاقه‌مندی‌ها</Link></div><div><h3>همراه شما</h3><Link href="/about">درباره ستیا</Link><Link href="/contact">تماس با ما</Link><Link href="/faq">پرسش‌های متداول</Link><Link href="/faq#purchase">راهنمای خرید نمایشی</Link></div><div><h3>در ارتباط باشیم</h3><p>{contact.phone||'شماره تماس پس از راه‌اندازی اعلام می‌شود.'}</p><p>{contact.address||'اطلاعات فروشگاه و شبکه‌های اجتماعی به‌زودی تکمیل می‌شود.'}</p><Link className="footer-contact" href="/contact">مشاهده راه‌های ارتباطی</Link></div></div><div className="container footer-bottom"><span>© {money(1405)} ستیا میکاپ. نمونهٔ طراحی فروشگاه.</span><span dir="ltr">BEAUTY, IN YOUR OWN WAY.</span></div></footer>;}
