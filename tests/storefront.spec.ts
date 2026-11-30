import { test,expect } from '@playwright/test';
test('core routes, local assets, RTL and responsive bounds',async({page})=>{
 test.setTimeout(120000);
 const verifiedImages=new Set<string>();
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const path of ['/','/shop','/category/skin','/product/daily-serum','/brands','/blog','/blog/simple-routine','/about','/contact','/faq','/account','/wishlist','/cart','/checkout']){
  const response=await page.goto(path);expect(response?.status(),path).toBe(200);await expect(page.locator('html')).toHaveAttribute('dir','rtl');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`overflow on ${path}`).toBe(true);
  const images=await page.locator('img').evaluateAll(imgs=>imgs.map(i=>(i as HTMLImageElement).src));
  await Promise.all([...new Set(images)].filter(src=>!verifiedImages.has(src)).map(async src=>{expect((await page.request.get(src,{timeout:15000})).ok(),`image ${src}`).toBe(true);verifiedImages.add(src);}));
 }
 expect(errors).toEqual([]);
 const missing=await page.goto('/not-a-page');expect(missing?.status()).toBe(404);
});
test('search, filters, sorting and zero results',async({page,isMobile})=>{
 await page.goto('/shop');if(isMobile)await page.getByRole('button',{name:'فیلتر محصولات',exact:true}).click();
 await page.getByLabel('جستجوی محصول',{exact:true}).last().fill('سرم');await page.getByRole('button',{name:'جستجو در محصولات'}).click();await expect(page.locator('.product-card')).toHaveCount(3);
 await page.goto('/shop?category=skin');await expect(page.locator('.product-card')).toHaveCount(4);
 await page.goto('/shop?brand=SETIA%20ESSENCE');await expect(page.locator('.product-card')).toHaveCount(2);
 await page.getByLabel('مرتب‌سازی',{exact:true}).selectOption('price-asc');await expect(page.locator('.product-card h3').first()).toContainText('عطر رز');
 await page.getByLabel('مرتب‌سازی',{exact:true}).selectOption('price-desc');await expect(page.locator('.product-card h3').first()).toContainText('کهربای');
 await page.goto('/shop?min=200000&max=300000');await expect(page.locator('.product-card')).toHaveCount(2);
 await page.goto('/shop?q=nonexistent');await expect(page.getByRole('heading',{name:'چیزی با این انتخاب پیدا نشد'})).toBeVisible();
});
test('wishlist, independent variants, persistent cart, totals and removal',async({page})=>{
 await page.goto('/product/velvet-lipstick');await page.getByRole('button',{name:'علاقه‌مندی محصول',exact:true}).click();await page.reload();await expect(page.getByRole('button',{name:'علاقه‌مندی محصول',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'افزودن به سبد خرید',exact:true}).click();await page.getByRole('button',{name:'بژ روشن',exact:true}).click();await page.getByRole('button',{name:'افزایش تعداد',exact:true}).click();await page.getByRole('button',{name:'افزودن به سبد خرید',exact:true}).click();
 await page.goto('/cart');await expect(page.locator('.cart-line')).toHaveCount(2);await expect(page.locator('.summary-total')).toContainText('۱٬۱۸۵٬۰۰۰');await page.reload();await expect(page.locator('.cart-line')).toHaveCount(2);
 await page.getByRole('button',{name:'حذف رژ لب مخملی رز از سبد',exact:true}).first().click();await expect(page.locator('.cart-line')).toHaveCount(1);await expect(page.locator('.summary-total')).toContainText('۷۹۰٬۰۰۰');
 await page.goto('/wishlist');await expect(page.locator('.product-card')).toHaveCount(1);await page.locator('.favorite').click();await expect(page.getByRole('heading',{name:'جای انتخاب‌های محبوبت اینجاست'})).toBeVisible();
});
test('demo checkout validates and accepts Persian digits without network submission',async({page})=>{
 await page.goto('/product/daily-serum');await page.getByRole('button',{name:'افزودن به سبد خرید',exact:true}).click();await page.goto('/checkout');await page.getByRole('button',{name:'تکمیل خرید آزمایشی'}).click();await expect(page.locator('.field-error')).toHaveCount(6);
 await page.getByLabel('نام و نام خانوادگی',{exact:true}).fill('کاربر آزمایشی');await page.getByLabel('شماره همراه',{exact:true}).fill('۰۹۱۲۳۴۵۶۷۸۹');await page.getByLabel('استان',{exact:true}).fill('تهران');await page.getByLabel('شهر',{exact:true}).fill('تهران');await page.getByLabel('نشانی',{exact:true}).fill('خیابان نمونه، کوچه آزمایشی، پلاک ۱۲');await page.getByLabel('کد پستی ۱۰ رقمی',{exact:true}).fill('۱۲۳۴۵۶۷۸۹۰');
 const posts:string[]=[];page.on('request',r=>{if(r.method()==='POST')posts.push(r.url());});await page.getByRole('button',{name:'تکمیل خرید آزمایشی'}).click();await expect(page.getByRole('heading',{name:'تجربه خرید نمایشی کامل شد'})).toBeVisible();expect(posts).toEqual([]);
 const stored=await page.evaluate(()=>localStorage.getItem('setia-store-v1'));expect(stored).not.toContain('آزمایشی');expect(JSON.parse(stored!).cart).toEqual([]);
});
test('navigation, slider, collections and screenshots',async({page,isMobile},testInfo)=>{
 await page.goto('/');await page.getByRole('button',{name:'توقف اسلایدر',exact:true}).click();await page.evaluate(()=>document.fonts.ready);await expect(page.locator('.campaign-copy h1')).toContainText('زیبایی');
 await page.screenshot({path:`docs/screenshots/${testInfo.project.name}-home.png`,fullPage:true});
 await page.screenshot({path:`docs/screenshots/${testInfo.project.name}-home-viewport.png`});
 await page.getByRole('button',{name:'اسلاید بعدی'}).click();await expect(page.locator('.campaign-copy h1')).toContainText('خودت');
 await page.getByRole('tab',{name:'تازه‌رسیده‌ها'}).click();await expect(page.locator('#collection-panel .product-card').first()).toContainText('لوسیون');
 if(isMobile){await page.getByRole('button',{name:'باز کردن منو'}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('dialog').getByRole('link',{name:'مراقبت پوست',exact:true}).click();await expect(page).toHaveURL(/category\/skin/);await expect(page.getByRole('dialog')).not.toBeVisible();}
 else{await page.getByRole('button',{name:'دسته‌بندی محصولات'}).click();await expect(page.locator('.mega-menu')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('.mega-menu')).not.toBeVisible();}
 await page.goto('/product/daily-serum');await page.screenshot({path:`docs/screenshots/${testInfo.project.name}-product.png`,fullPage:true});
});
test('corrupt persistence safely recovers',async({page})=>{await page.goto('/');await page.evaluate(()=>localStorage.setItem('setia-store-v1','{"cart":[{"productId":"missing","quantity":999}],"wishlist":[null,"missing"]}'));await page.goto('/cart');await page.reload();await expect(page.getByRole('heading',{name:'سبدت منتظر یک انتخاب زیباست'})).toBeVisible();});

test('gallery, unavailable item, contact form and FAQ',async({page})=>{
 await page.goto('/product/daily-serum');await page.getByRole('button',{name:'تصویر مجموعه',exact:true}).click();await expect(page.locator('.gallery-main img')).toHaveAttribute('src','/images/hero.webp');
 await page.goto('/product/body-lotion');await expect(page.getByRole('button',{name:'افزودن به سبد خرید',exact:true})).toBeDisabled();
 await page.goto('/contact');await page.getByLabel('نام شما',{exact:true}).fill('کاربر نمونه');await page.getByLabel('ایمیل',{exact:true}).fill('demo@example.com');await page.getByLabel('پیام',{exact:true}).fill('این یک پیام آزمایشی برای بررسی فرم است.');await page.getByRole('button',{name:'بررسی پیام آزمایشی'}).click();await expect(page.getByRole('status')).toContainText('پیامی ارسال نشده');
 await page.goto('/faq');const faq=page.locator('details').nth(1);await faq.locator('summary').click();await expect(faq).toHaveAttribute('open','');
});

test('small phone and tablet layouts remain within the viewport',async({page})=>{
 for(const width of [320,768,1024]){
  await page.setViewportSize({width,height:900});
  for(const route of ['/','/shop','/product/daily-serum']){
   await page.goto(route);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${route} at ${width}`).toBe(true);
  }
 }
});
