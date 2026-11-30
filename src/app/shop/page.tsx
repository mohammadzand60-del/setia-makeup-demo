import { Suspense } from 'react';
import { Catalog } from '@/components/catalog';
import { Breadcrumb,PageHeading } from '@/components/common';
export const metadata={title:'همه محصولات'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'فروشگاه'}]}/><PageHeading title="انتخاب‌های زیبای تو" copy="از آرایش روزمره تا لحظه‌های مراقبت؛ دنیای ستیا را کشف کن."/><Suspense fallback={<p>در حال آماده‌سازی محصولات…</p>}><Catalog/></Suspense></div>;}
