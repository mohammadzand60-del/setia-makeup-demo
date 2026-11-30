import { Cart } from '@/components/commerce';
import { Breadcrumb,PageHeading } from '@/components/common';
export const metadata={title:'سبد خرید'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'سبد خرید'}]}/><PageHeading title="انتخاب‌های زیبای شما" kicker="سبد خرید"/><Cart/></div>;}
