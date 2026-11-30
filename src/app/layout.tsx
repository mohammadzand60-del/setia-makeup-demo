import type { Metadata } from 'next';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import './promotions.css';
import { Header,Footer } from '@/components/shell';
export const metadata:Metadata={title:{default:'ستیا میکاپ | زیبایی، به سبک ستیا',template:'%s | ستیا میکاپ'},description:'نسخه نمایشی فروشگاه ستیا میکاپ؛ کشف دنیای آرایش، مراقبت پوست و زیبایی روزمره.',robots:{index:false,follow:false},icons:{icon:'/brand/favicon.svg'}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="fa" dir="rtl"><body><Header/><main id="main">{children}</main><Footer/></body></html>;}
