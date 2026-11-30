export type Category = { slug: string; title: string; short: string; image: string };
export const categories: Category[] = [
  {slug:'face',title:'آرایش صورت',short:'کرم پودر',image:'foundation'},
  {slug:'lips',title:'آرایش لب',short:'رژ لب',image:'lipstick'},
  {slug:'eyes',title:'آرایش چشم و ابرو',short:'ریمل',image:'mascara'},
  {slug:'sun',title:'ضد آفتاب',short:'ضد آفتاب',image:'tube'},
  {slug:'skin',title:'مراقبت پوست',short:'آبرسان',image:'cream'},
  {slug:'cleanse',title:'پاک‌کننده‌ها',short:'شوینده صورت',image:'cleanser'},
  {slug:'hair',title:'مراقبت مو',short:'ماسک مو',image:'cream'},
  {slug:'fragrance',title:'عطر و ادکلن',short:'عطر',image:'perfume'},
  {slug:'body',title:'بهداشت و مراقبت بدن',short:'مراقبت بدن',image:'cleanser'},
];
export type Variant = { name: string; color?: string };
export type Product = {
  id: string; slug: string; title: string; english: string; brand: string; category: string;
  price: number; previousPrice?: number; image: string; short: string; description: string;
  attributes: Record<string,string>; available: boolean; variants: Variant[]; popularity: number;
};
type Seed = [string,string,string,string,string,number,string,string];
const seeds: Seed[] = [
 ['daily-serum','سرم آبرسان روزانه','Daily Dew Serum','skin','serum',685000,'SETIA BOTANIC','۳۰ میلی‌لیتر'],
 ['velvet-lipstick','رژ لب مخملی رز','Velvet Rose Lipstick','lips','lipstick',395000,'SETIA ATELIER','۴ گرم'],
 ['cloud-cream','کرم مرطوب‌کننده ابر','Cloud Moisture Cream','skin','cream',520000,'SETIA BOTANIC','۵۰ میلی‌لیتر'],
 ['silk-foundation','کرم پودر سیلک فینیش','Silk Finish Foundation','face','foundation',740000,'SETIA ATELIER','۳۰ میلی‌لیتر'],
 ['soft-cleanser','ژل شوینده ملایم','Soft Cleanse Gel','cleanse','cleanser',380000,'SETIA BOTANIC','۲۰۰ میلی‌لیتر'],
 ['daily-sunscreen','ضد آفتاب روزانه','Daily Sun Cream','sun','tube',590000,'SETIA BOTANIC','۵۰ میلی‌لیتر'],
 ['volume-mascara','ریمل حجم‌دهنده ولوت','Velvet Volume Mascara','eyes','mascara',465000,'SETIA ATELIER','۱۰ میلی‌لیتر'],
 ['rose-perfume','عطر رز و چوب','Rose & Wood Eau de Parfum','fragrance','perfume',1490000,'SETIA ESSENCE','۵۰ میلی‌لیتر'],
 ['silk-hair-mask','ماسک موی ابریشم','Silk Hair Mask','hair','cream',485000,'SETIA BOTANIC','۲۰۰ میلی‌لیتر'],
 ['body-wash','ژل شست‌وشوی بدن','Gentle Body Wash','body','cleanser',345000,'SETIA BOTANIC','۲۵۰ میلی‌لیتر'],
 ['night-serum','سرم مراقبت شب','Evening Care Serum','skin','serum',790000,'SETIA BOTANIC','۳۰ میلی‌لیتر'],
 ['rose-lip-balm','بالم لب رز','Rose Lip Balm','lips','lipstick',245000,'SETIA ATELIER','۴ گرم'],
 ['soft-primer','پرایمر لطیف صورت','Soft Focus Primer','face','foundation',495000,'SETIA ATELIER','۳۰ میلی‌لیتر'],
 ['brow-gel','ژل حالت‌دهنده ابرو','Shape Brow Gel','eyes','mascara',315000,'SETIA ATELIER','۸ میلی‌لیتر'],
 ['repair-cream','کرم مراقبت و ترمیم','Comfort Care Cream','skin','cream',560000,'SETIA BOTANIC','۵۰ میلی‌لیتر'],
 ['gentle-shampoo','شامپو روزانه ملایم','Everyday Gentle Shampoo','hair','cleanser',410000,'SETIA BOTANIC','۲۵۰ میلی‌لیتر'],
 ['amber-perfume','عطر کهربای گرم','Warm Amber Eau de Parfum','fragrance','perfume',1690000,'SETIA ESSENCE','۵۰ میلی‌لیتر'],
 ['hand-cream','کرم دست لطیف','Soft Touch Hand Cream','body','cream',225000,'SETIA BOTANIC','۷۵ میلی‌لیتر'],
 ['tinted-sunscreen','ضد آفتاب رنگی روزانه','Tinted Sun Cream','sun','tube',645000,'SETIA BOTANIC','۵۰ میلی‌لیتر'],
 ['cleansing-milk','شیر پاک‌کن لطیف','Gentle Cleansing Milk','cleanse','cleanser',425000,'SETIA BOTANIC','۲۰۰ میلی‌لیتر'],
 ['glow-foundation','کرم پودر گلو','Natural Glow Foundation','face','foundation',820000,'SETIA ATELIER','۳۰ میلی‌لیتر'],
 ['coral-lipstick','رژ لب مرجانی','Coral Satin Lipstick','lips','lipstick',420000,'SETIA ATELIER','۴ گرم'],
 ['hair-serum','سرم نرم‌کننده مو','Silky Hair Serum','hair','serum',535000,'SETIA BOTANIC','۵۰ میلی‌لیتر'],
 ['body-lotion','لوسیون مرطوب‌کننده بدن','Comfort Body Lotion','body','cleanser',455000,'SETIA BOTANIC','۲۵۰ میلی‌لیتر'],
];
const categoryCopy: Record<string,string> = {
 skin:'بافت سبک و حس لطافت؛ همراهی ساده برای لحظه‌های مراقبت روزانه.',
 lips:'رنگ‌های آرام و بافت لطیف برای تکمیل یک آرایش روزمره.',
 face:'پوششی یکنواخت با جلوه‌ای طبیعی؛ انتخابی برای آرایش به سبک خودتان.',
 eyes:'جزئیاتی ظریف برای جلوه‌دادن به چشم‌ها و مرتب‌کردن ابروها.',
 sun:'یک نمونه از دسته محصولات مراقبت روزانه در برابر آفتاب.',
 cleanse:'شروع یک روتین ساده، با پاک‌کردن آرایش و آلودگی‌های روزمره.',
 hair:'لحظه‌ای برای رسیدگی به موها با مجموعه مراقبت ستیا.',
 fragrance:'ترکیبی خیالی از نت‌های لطیف و گرم، در یک شیشه مینیمال.',
 body:'مراقبتی ساده برای احساس لطافت و تازگی پوست بدن.',
};
export const products: Product[] = seeds.map((s,i) => ({
 id:`setia-${i+1}`,slug:s[0],title:s[1],english:s[2],category:s[3],image:`/images/${s[4]}.webp`,price:s[5],brand:s[6],
 previousPrice:i%3===0 || i===1 ? Math.round(s[5]*1.25/1000)*1000 : undefined,
 short:categoryCopy[s[3]],description:`${s[1]} از مجموعه ${s[6]}، نمونه‌ای طراحی‌شده برای تجربه انتخاب محصول در ستیا است. ${categoryCopy[s[3]]} بسته‌بندی، قیمت، ترکیبات و مشخصات این محصول صرفاً برای نمایش فروشگاه هستند و بیانگر کالای قابل خرید یا اثربخشی تأییدشده نیستند.`,
 attributes:{'حجم / وزن':s[7],'مجموعه':s[6],'نوع محصول':categories.find(c=>c.slug===s[3])!.title,'وضعیت':'محصول نمایشی'},
 available:i!==23,
 variants:['face','lips'].includes(s[3]) || s[0]==='tinted-sunscreen' ? [{name:'رز طبیعی',color:'#b67a77'},{name:'بژ روشن',color:'#d5b597'},{name:'نود گرم',color:'#9f6661'}] : [{name:s[7]}],
 popularity:100-i*3+(i%4)*9,
}));
export const brands = ['SETIA BOTANIC','SETIA ATELIER','SETIA ESSENCE'];
export const money = (n: number) => new Intl.NumberFormat('fa-IR').format(n);
export const getProduct = (slug: string) => products.find(p=>p.slug===slug);
export const normalize = (s: string) => s.toLowerCase().replaceAll('ي','ی').replaceAll('ك','ک').replaceAll('\u200c',' ').trim();
export const contact = {email:'',phone:'',address:'',instagram:''};
