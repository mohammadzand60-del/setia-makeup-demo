import Link from 'next/link';
import { brands } from '@/lib/catalog';
import { PageHeading,Breadcrumb } from '@/components/common';
export const metadata={title:'برندها و مجموعه‌ها'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'برندها'}]}/><PageHeading title="سه مجموعه، یک نگاه به زیبایی" copy="هویت‌های اختصاصی و نمایشی ستیا؛ نام‌ها و محصولات این صفحه متعلق به یک کاتالوگ نمونه هستند."/><div className="brand-cards">{brands.map((b,i)=><Link href={`/shop?brand=${encodeURIComponent(b)}`} className="brand-card" key={b}><img src={`/images/${['serum','lipstick','perfume'][i]}.webp`} alt={b} width="500" height="400"/><h2 dir="ltr">{b}</h2><p>{['لحظه‌های آرام مراقبت پوست و مو','رنگ‌ها و بافت‌های دوست‌داشتنی آرایش','داستان‌هایی از رایحه و خاطره'][i]}</p><span className="text-link">کشف مجموعه</span></Link>)}</div></div>;}
