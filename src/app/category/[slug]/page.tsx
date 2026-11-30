import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { categories } from '@/lib/catalog';
import { Catalog } from '@/components/catalog';
import { Breadcrumb,PageHeading } from '@/components/common';
export function generateStaticParams(){return categories.map(c=>({slug:c.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:categories.find(c=>c.slug===slug)?.title||'دسته‌بندی پیدا نشد'};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const c=categories.find(c=>c.slug===slug);if(!c)notFound();return <div className="container page-space"><Breadcrumb items={[{title:'فروشگاه',href:'/shop'},{title:c.title}]}/><PageHeading title={c.title} copy="انتخابی به سلیقه خودت، از مجموعه محصولات نمایشی ستیا."/><Suspense fallback={<p>در حال آماده‌سازی…</p>}><Catalog category={c.slug}/></Suspense></div>;}
