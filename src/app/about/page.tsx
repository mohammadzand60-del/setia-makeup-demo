import Link from 'next/link';
import { PageHeading,Breadcrumb } from '@/components/common';
import { Benefits } from '@/components/shell';
export const metadata={title:'درباره ستیا'};
export default function Page(){return <><div className="container page-space"><Breadcrumb items={[{title:'درباره ستیا'}]}/><div className="about-grid"><div><PageHeading title="زیبایی، به سبک خودت" kicker="داستان ستیا"/><p>ستیا از یک ایده ساده شروع می‌شود: زیبایی، انتخاب شخصی توست. جایی برای کشف رنگ‌ها، آشنایی با مراقبت و ساختن لحظه‌های کوچک و دوست‌داشتنی.</p><p>این وب‌سایت نمونهٔ طراحی یک فروشگاه آرایشی فارسی است. هویت بصری، مجموعه‌ها و محصولات برای نمایش تجربه خرید طراحی شده‌اند و در حال حاضر فروش واقعی، درگاه پرداخت، خدمات ارسال یا حساب مشتری متصل ندارد.</p><Link className="button primary" href="/shop">کشف دنیای ستیا</Link></div><img src="/images/hero.webp" alt="دنیای محصولات نمایشی ستیا" width="700" height="650"/></div></div><Benefits/></>;}
