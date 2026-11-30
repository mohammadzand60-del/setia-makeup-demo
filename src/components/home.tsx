'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CampaignSlider, DealsRail, CampaignTiles } from './promotions';
import { categories, products, brands } from '@/lib/catalog';
import { articles } from '@/lib/articles';
import { ProductGrid } from './products';
import { Benefits } from './shell';

export function Home(){
 const [tab,setTab]=useState('best');
 const selected=tab==='new'?[...products].reverse().slice(0,4):tab==='skin'?products.filter(p=>p.category==='skin').slice(0,4):tab==='makeup'?products.filter(p=>['face','lips','eyes'].includes(p.category)).slice(0,4):[...products].sort((a,b)=>b.popularity-a.popularity).slice(0,4);
 return <>
  <CampaignSlider/>
  <section className="category-section container"><div className="section-heading compact"><div><span className="eyebrow">از کجا شروع می‌کنی؟</span><h2>دنیای زیبایی تو</h2></div><Link href="/shop" className="text-link">همه دسته‌بندی‌ها</Link></div><div className="category-grid">{categories.slice(0,8).map(c=><Link className="category-tile" href={`/category/${c.slug}`} key={c.slug}><div><img src={`/images/${c.image}.webp`} alt="" width="150" height="150" loading="lazy"/></div><h3>{c.short}</h3></Link>)}</div></section>
  <DealsRail/><CampaignTiles/>
  <section className="container collection-section"><div className="section-heading"><div><span className="eyebrow">منتخب دنیای ستیا</span><h2>برای زیبایی هر روزت</h2></div><Link href="/shop" className="text-link">مشاهده همه محصولات</Link></div><div className="collection-tabs" role="tablist" aria-label="مجموعه محصولات">{[['best','پرفروش‌ترین‌ها'],['new','تازه‌رسیده‌ها'],['skin','منتخب مراقبت پوست'],['makeup','محبوب‌ترین محصولات آرایشی']].map(([id,label])=><button role="tab" id={`tab-${id}`} aria-controls="collection-panel" aria-selected={tab===id} className={tab===id?'active':''} key={id} onClick={()=>setTab(id)}>{label}</button>)}</div><div role="tabpanel" id="collection-panel" aria-labelledby={`tab-${tab}`}><ProductGrid items={selected}/></div><p className="section-footnote">چیدمان پرفروش و محبوب، نمونه است و بر اساس فروش واقعی نیست.</p></section>
  <section className="routine container"><div className="routine-image"><img src="/images/hero.webp" alt="محصولات مجموعه مراقبت ستیا" width="660" height="480" loading="lazy"/><span className="routine-tag">THE ART OF SELF-CARE</span></div><div className="routine-copy"><span className="eyebrow">زیبایی، یک حس خوب روزانه‌ست</span><h2>روتین زیبایی<br/>{' '}خودت رو پیدا کن</h2><p>چند دقیقه برای خودت، یک انتخاب آگاهانه و شروع یک عادت دوست‌داشتنی. با راهنمای ستیا، دنیای مراقبت را بهتر بشناس.</p><Link href="/blog/simple-routine" className="button primary">کشف روتین زیبایی</Link><span className="routine-script">a little moment for you</span></div></section>
  <section className="container brands-section"><div className="center-heading"><span className="eyebrow">هر مجموعه، یک دنیای تازه</span><h2>مجموعه‌های محبوب ستیا</h2></div><div className="brand-strip">{brands.map(b=><Link key={b} href={`/shop?brand=${encodeURIComponent(b)}`} dir="ltr"><strong>SETIA</strong><span>{b.split(' ')[1]}</span></Link>)}</div><p className="section-footnote">سه هویت نمایشی برای آرایش، مراقبت و رایحه.</p></section>
  <section className="journal container"><div className="section-heading"><div><span className="eyebrow">کمی بخوان، بهتر انتخاب کن</span><h2>از مجله زیبایی ستیا</h2></div><Link href="/blog" className="text-link">همه نوشته‌ها</Link></div><div className="journal-grid">{articles.slice(0,3).map(a=><Link href={`/blog/${a.slug}`} key={a.slug} className="journal-card"><div className="journal-image"><img src={a.image} alt="" width="500" height="340" loading="lazy"/><span>{a.topic}</span></div><div className="journal-copy"><span className="muted small">{a.time} مطالعه</span><h3>{a.title}</h3><p>{a.intro}</p><span className="text-link">ادامه مطلب</span></div></Link>)}</div></section>
  <Benefits/>
 </>;
}
