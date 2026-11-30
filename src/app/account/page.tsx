import Link from 'next/link';
import { PageHeading } from '@/components/common';
export const metadata={title:'حساب من'};
export default function Page(){return <div className="container page-space"><PageHeading title="فضای شخصی شما در ستیا" kicker="حساب نمایشی" copy="در این نسخه نیازی به ثبت‌نام نیست. سبد و علاقه‌مندی‌ها در همین مرورگر حفظ می‌شوند."/><div className="account-cards"><Link href="/wishlist"><h2>علاقه‌مندی‌های من</h2><p>انتخاب‌هایی برای بعد</p></Link><Link href="/cart"><h2>سبد خرید من</h2><p>مرور و ویرایش محصولات انتخاب‌شده</p></Link><Link href="/faq"><h2>راهنمای خرید</h2><p>آشنایی با تجربه نمایشی</p></Link></div><p className="demo-note">ورود، احراز هویت و تاریخچه سفارش واقعی در این نمونه فعال نیست.</p></div>;}
