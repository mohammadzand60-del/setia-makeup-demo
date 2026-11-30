'use client';
export default function Error({reset}:{reset:()=>void}){return <div className="container empty-state"><h1>صفحه کامل بارگذاری نشد</h1><p>دوباره تلاش کنید. انتخاب‌های شما در مرورگر محفوظ هستند.</p><button className="button primary" onClick={reset}>تلاش دوباره</button></div>;}
