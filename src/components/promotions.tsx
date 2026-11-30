'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, BadgePercent } from 'lucide-react';
import { products } from '@/lib/catalog';
import { ProductCard } from './products';

const campaigns=[
 {tag:'جشنواره انتخاب‌های زیبای ستیا',title:'زیبایی بیشتر، قیمت دوست‌داشتنی‌تر',accent:'پیشنهادهای ویژه ستیا',copy:'منتخب آرایش و مراقبت، با تخفیف‌های نمایشی تا ۲۰٪',href:'/shop?sale=1',button:'مشاهده تخفیف‌ها',images:['lipstick','serum','foundation'],theme:'rose'},
 {tag:'وقت رسیدن به خودت است',title:'یک روتین تازه برای خودت',accent:'حال خوب پوستت',copy:'شوینده، آبرسان و سرم؛ انتخاب‌های مراقبت روزانه را کشف کن.',href:'/category/skin',button:'خرید محصولات مراقبت پوست',images:['cleanser','cream','serum'],theme:'mint'},
 {tag:'رنگ‌های محبوب، انتخاب‌های تازه',title:'آرایش به سلیقه خودت',accent:'امضای زیبایی تو',copy:'از رژ لب‌های لطیف تا ریمل و کرم پودر؛ مجموعه آرایشی ستیا.',href:'/shop?brand=SETIA%20ATELIER',button:'کشف مجموعه آرایشی',images:['mascara','lipstick','foundation'],theme:'lilac'},
];
export function CampaignSlider(){
 const [index,setIndex]=useState(0);const [paused,setPaused]=useState(false);const [interacting,setInteracting]=useState(false);const campaign=campaigns[index];
 useEffect(()=>{if(paused||interacting||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%campaigns.length);},6500);return()=>clearInterval(timer);},[paused,interacting]);
 function change(next:number){setIndex((next+campaigns.length)%campaigns.length);setPaused(true);}
 return <section className={`campaign-slider campaign-${campaign.theme}`} aria-label="جشنواره‌های ستیا" aria-roledescription="اسلایدر" onMouseEnter={()=>setInteracting(true)} onMouseLeave={()=>setInteracting(false)} onFocusCapture={()=>setInteracting(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setInteracting(false);}}>
  <div className="campaign-inner container"><div className="campaign-copy"><span className="campaign-kicker"><Sparkles size={17}/>{campaign.tag}</span><p className="campaign-accent">{campaign.accent}</p><h1>{campaign.title}</h1><p>{campaign.copy}</p><Link href={campaign.href} className="button primary">{campaign.button}</Link></div><div className="campaign-art" aria-hidden="true"><span className="campaign-orbit"/>{campaign.images.map((img,i)=><img className={`campaign-product product-${i}`} src={`/images/${img}.webp`} alt="" width="340" height="340" key={`${index}-${img}`}/>)}<span className="campaign-stamp">{index===0?<>تا <b>۲۰٪</b> تخفیف</>:<>انتخاب‌های <b>SETIA</b> روزانه تو</>}</span></div></div>
  <div className="campaign-navigation"><button onClick={()=>change(index-1)} aria-label="اسلاید قبلی"><ChevronRight size={20}/></button><div className="campaign-dots">{campaigns.map((c,i)=><button key={c.theme} aria-label={`نمایش اسلاید ${i+1}`} aria-current={index===i?'true':undefined} className={index===i?'active':''} onClick={()=>change(i)}/>)}</div><button onClick={()=>change(index+1)} aria-label="اسلاید بعدی"><ChevronLeft size={20}/></button><button onClick={()=>setPaused(!paused)} aria-label={paused?'پخش خودکار اسلایدر':'توقف اسلایدر'}>{paused?<Play size={16}/>:<Pause size={16}/>}</button></div>
 </section>;
}
export function DealsRail(){
 const rail=useRef<HTMLDivElement>(null);
 return <section className="deals-section container" aria-label="تخفیف‌های ستیا"><div className="deals-intro"><BadgePercent size={42} strokeWidth={1.3}/><span>انتخاب خوب، قیمت بهتر</span><h2>پیشنهادهای<br/>ویژه ستیا</h2><strong>تا ۲۰٪ تخفیف</strong><Link href="/shop?sale=1">همه پیشنهادها</Link><div className="deals-controls"><button aria-label="محصولات تخفیف‌دار قبلی" onClick={()=>rail.current?.scrollBy({left:300,behavior:'smooth'})}><ChevronRight/></button><button aria-label="محصولات تخفیف‌دار بعدی" onClick={()=>rail.current?.scrollBy({left:-300,behavior:'smooth'})}><ChevronLeft/></button></div><small>قیمت‌ها و تخفیف‌ها نمایشی‌اند</small></div><div className="deals-rail" ref={rail} tabIndex={0} aria-label="فهرست محصولات تخفیف‌دار">{products.filter(p=>p.previousPrice&&p.available).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>;
}
export function CampaignTiles(){return <section className="campaign-tiles container" aria-label="مجموعه‌های پیشنهادی"><Link href="/category/skin" className="campaign-tile skincare-tile"><div><span>برای لحظه‌های مراقبت</span><h2>پوستت رو<br/>بیشتر دوست داشته باش</h2><span className="tile-cta">کشف مراقبت پوست</span></div><img src="/images/cream.webp" alt="کرم مراقبت پوست ستیا" width="280" height="280"/></Link><Link href="/category/lips" className="campaign-tile makeup-tile"><div><span>یک رنگ تازه، یک حس تازه</span><h2>رنگ‌های محبوب<br/>منتظر تو هستند</h2><span className="tile-cta">کشف آرایش لب</span></div><img src="/images/lipstick.webp" alt="رژ لب ستیا" width="280" height="280"/></Link></section>;}
