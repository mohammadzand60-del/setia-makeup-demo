import { PageHeading,Breadcrumb } from '@/components/common';
import { ContactForm } from '@/components/contact-form';
import { contact } from '@/lib/catalog';
export const metadata={title:'تماس با ما'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'تماس با ما'}]}/><PageHeading title="همراه انتخاب‌های شما" kicker="ارتباط با ستیا"/><div className="contact-grid"><div className="contact-info"><h2>راه‌های ارتباطی</h2><p>اطلاعات رسمی کسب‌وکار پس از راه‌اندازی فروشگاه در این صفحه قرار می‌گیرد.</p><dl className="attributes"><div><dt>شماره تماس</dt><dd>{contact.phone||'هنوز اعلام نشده'}</dd></div><div><dt>ایمیل</dt><dd>{contact.email||'هنوز اعلام نشده'}</dd></div><div><dt>نشانی</dt><dd>{contact.address||'هنوز اعلام نشده'}</dd></div><div><dt>شبکه‌های اجتماعی</dt><dd>{contact.instagram||'هنوز اعلام نشده'}</dd></div></dl><p className="demo-note">لطفاً در فرم آزمایشی، اطلاعات شخصی یا حساس ننویسید.</p></div><ContactForm/></div></div>;}
