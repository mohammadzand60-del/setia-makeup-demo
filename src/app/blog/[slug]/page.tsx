import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '@/lib/articles';
import { Breadcrumb,PageHeading } from '@/components/common';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:articles.find(a=>a.slug===slug)?.title||'مطلب پیدا نشد'};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=articles.find(a=>a.slug===slug);if(!a)notFound();return <div className="container page-space"><Breadcrumb items={[{title:'مجله زیبایی',href:'/blog'},{title:a.title}]}/><article className="article"><PageHeading title={a.title} kicker={a.topic} copy={a.intro}/><div className="article-image"><img src={a.image} alt="تصویر نمایشی مجموعه ستیا" width="900" height="480"/></div><p className="muted small">مجله ستیا · {a.time} مطالعه · محتوای عمومی و غیرپزشکی</p>{a.sections.map(([title,copy])=><section key={title}><h2>{title}</h2><p>{copy}</p></section>)}<div className="article-cta"><h3>حالا نوبت کشف انتخاب‌های توست</h3><Link className="button primary" href="/shop">مشاهده محصولات</Link></div></article></div>;}
