import { Wishlist } from '@/components/commerce';
import { Breadcrumb,PageHeading } from '@/components/common';
export const metadata={title:'علاقه‌مندی‌ها'};
export default function Page(){return <div className="container page-space"><Breadcrumb items={[{title:'علاقه‌مندی‌ها'}]}/><PageHeading title="دوست‌داشتنی‌های تو" copy="انتخاب‌هایی که می‌خواهی دوباره به آن‌ها سر بزنی."/><Wishlist/></div>;}
