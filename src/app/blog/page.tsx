import Link from 'next/link';
import { articles } from '@/lib/articles';
import { PageHeading,Breadcrumb } from '@/components/common';
export const metadata={title:'مجله زیبایی'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'مجله زیبایی'}]}/><PageHeading title="زیبایی را بیشتر بشناس" kicker="مجله ستیا" copy="نوشته‌هایی کوتاه برای آشنایی با دنیای محصولات و انتخاب آگاهانه‌تر."/><div className="journal-grid blog-grid">{articles.map(a=><Link className="journal-card" key={a.slug} href={`/blog/${a.slug}`}><div className="journal-image"><img src={a.image} alt="" width="500" height="340"/><span>{a.topic}</span></div><div className="journal-copy"><span className="muted small">{a.time} مطالعه</span><h2>{a.title}</h2><p>{a.intro}</p><span className="text-link">خواندن مطلب</span></div></Link>)}</div></div>;}
