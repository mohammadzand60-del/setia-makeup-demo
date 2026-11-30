import { Checkout } from '@/components/commerce';
import { Breadcrumb,PageHeading } from '@/components/common';
export const metadata={title:'خرید نمایشی'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'سبد خرید',href:'/cart'},{title:'خرید نمایشی'}]}/><PageHeading title="یک قدم تا تکمیل تجربه" kicker="خرید آزمایشی"/><Checkout/></div>;}
