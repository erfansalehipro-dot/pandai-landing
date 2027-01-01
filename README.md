# لندینگ پیج پندای

صفحه معرفی محصول «پندای» — دستیار هوشمند معلمان و مدرسان — با هویت بصری خود محصول
(تم روشن یاسی–بنفش، رنگ اصلی `#160548`، لوگوی رسمی پندای، فونت `Vazirmatn` و چیدمان
RTL). ماکت هیرو، صفحه خانه واقعی محصول است: سایدبار، خوش‌آمد، هفت چیپ ابزار، کامپوزر
«از پندای بپرس»، نشان اعتبار و پلن و جمله پایین صفحه.

## اجرا

```sh
bun install
bun run dev        # http://127.0.0.1:5173 (Vite + Worker در workerd)
bun run build      # dist/client (فایل‌ها) + dist/pandai_landing_page/index.js (Worker)
bun run typecheck
bun run test
```

## پنل مدیریت (`/admin`)

- آدرس: `http://127.0.0.1:5173/admin` (در Production: `https://<دامنه>/admin`)
- رمز پیش‌فرض: `pandai-admin` — آن را در `wrangler.jsonc` (`vars.ADMIN_PASSWORD`) یا
  به‌صورت Secret با نام `ADMIN_PASSWORD` عوض کنید. برای کوکی امن در HTTPS مقدار
  `ADMIN_COOKIE_SECURE` را `"true"` بگذارید.
- چه چیزهایی قابل ویرایش است:
  - همه متن‌های همه بخش‌ها (هیرو، ماکت صفحه خانه، نشان‌ها، امکانات، مراحل، نمایش محصول،
    آمار، چرا پندای، تعرفه‌ها، پرسش‌ها، دعوت پایانی، نوار بالا و فوتر)
  - قیمت ماهانه و سالانه هر پلن، واحد پول، یادداشت‌ها و ویژگی‌های پلن‌ها
  - نوع هدینگ (`h1` تا `h4` و `p`) و اندازه عنوان و متن برای هر بخش
  - تصاویر: تصویر هیرو (جایگزین ماکت)، تصویر هر کارت امکانات، هر تب نمایش محصول،
    آیکون‌ها و تصویر اشتراک‌گذاری؛ با بارگذاری فایل (تا ۴ مگابایت) یا نشانی دلخواه
  - سئو: عنوان، توضیح، کلیدواژه‌ها، canonical، robots، og:image، اطلاعات سازمان و
    خلاصه `llms.txt`، همراه با امتیاز سلامت سئو و پیش‌نمایش JSON-LD
  - پشتیبان‌گیری JSON، بارگذاری پشتیبان و بازگشت به محتوای اولیه

### ذخیره‌سازی

محتوا در فضای KV با نام `CONTENT_KV` و کلید `landing:content` ذخیره می‌شود و
تصاویر بارگذاری‌شده زیر `asset:<id>` می‌مانند. در `wrangler.jsonc` یک KV نمونه ثبت
شده است. پیش از انتشار، یک Namespace واقعی بسازید و `id` آن را جای‌گزین کنید:

```sh
bunx wrangler kv namespace create CONTENT_KV
```

اگر KV تنظیم نشده باشد (مثل پیش‌نمایش محلی)، Worker محتوا را در حافظه نگه می‌دارد و
با ری‌استارت صفر می‌شود.

## سئو و بهینه‌سازی برای هوش مصنوعی

- Worker پیش از ارسال HTML، تگ‌های `<title>`، description، keywords، robots،
  canonical، hreflang، Open Graph، Twitter و JSON-LD را از محتوای فعلی تزریق می‌کند.
- JSON-LD شامل `Organization`، `WebSite`، `SoftwareApplication` (با پلن‌ها و قیمت‌ها)
  و `FAQPage` است.
- فایل‌های پویا: `/robots.txt` (اجازه به خزنده‌های هوش مصنوعی و مسدودکردن `/admin`)،
  `/sitemap.xml` و `/llms.txt` (راهنمای Markdown برای عامل‌های هوش مصنوعی).
- در مرورگر هم پس از هر ویرایش در پنل، عنوان، متا و JSON-LD به‌روز می‌شوند.

## API

| مسیر | روش | کار |
|---|---|---|
| `/api/content` | GET | محتوای فعلی صفحه |
| `/api/admin/login` | POST | ورود با رمز عبور و کوکی HttpOnly |
| `/api/admin/logout` | POST | خروج |
| `/api/admin/session` | GET | وضعیت ورود |
| `/api/admin/content` | GET/PUT | خواندن و ذخیره محتوا |
| `/api/admin/reset` | POST | بازگشت به محتوای اولیه |
| `/api/admin/upload` | POST | بارگذاری تصویر (PNG/JPG/WebP/GIF/SVG تا ۴MB) |
| `/api/assets/:id` | GET | دریافت تصویر بارگذاری‌شده |

## ساختار

- `src/content.ts` ساختار و محتوای پیش‌فرض (نوع‌ها، بخش‌ها، نمایش، سئو)
- `src/lib/content.tsx` بارگذاری محتوا و به‌روزرسانی سئو در مرورگر
- `src/lib/seo.ts` ساخت متا، JSON-LD، sitemap، robots و llms.txt
- `src/home-mock.css` استایل صفحه خانه محصول برای ماکت هیرو
- `src/admin/*` پنل مدیریت
- `src/worker/index.ts` Worker: سئوی سمت سرور، API محتوا و ادمین، آپلود و فایل‌های سئو

## انتشار با Freebuff Sites

`deploy.json` خروجی build را نشان می‌دهد. پس از `bun run build`، پروژه را با ابزار
`sites_deploy` یا API مربوط به Sites از همین پوشه منتشر کنید.

## انتشار با Coolify (سرور خودتان)

پروژه با `Dockerfile` آماده است. در Coolify:

1. منبع: مخزن GitHub (`erfansalehipro-dot/pandai-landing`).
2. Build pack: **Dockerfile** (نه Railpack).
3. Port: `3000`.
4. Base directory: `/`.
5. در بخش Storage، یک volume به مسیر `/app/.wrangler` وصل کنید تا محتوای ذخیره‌شده در KV محلی (ادمین) پس از ریستارت باقی بماند.
6. متغیرهای محیطی: `ADMIN_PASSWORD` (پیش‌فرض `pandai-admin` اگر تنظیم نشود)، `ADMIN_COOKIE_SECURE` (برای HTTPS بگذارید `true`).
   - پس از تغییر هر متغیر، **Redeploy** بزنید (کانتینر باید `.dev.vars` را از متغیرهای محیطی بازسازی کند).
   - اگر رمز پیش‌فرض همچنان کار می‌کند، مطمئن شوید `ADMIN_PASSWORD` در Coolify با نام دقیق (حروف بزرگ) تعریف شده و Redeploy انجام شده است.

Build از میرور لیارا برای تصویر پایه و پکیج‌ها استفاده می‌کند و در صورت نبود پکیج در میرور، به registry رسمی npm fallback می‌کند.

### پیکربندی میرور داکر (سرور Coolify / Linux)

در صورت محدودیت دسترسی به Docker Hub، روی هاست Docker (سرور Coolify) میرورها را به ترتیب آروان سپس لیارا تنظیم کنید:

```sh
sudo bash scripts/setup-docker-mirrors.sh
```

یا دستی:

```sh
sudo bash -c 'cat > /etc/docker/daemon.json <<EOF
{
  "registry-mirrors": [
    "https://docker.arvancloud.ir",
    "https://docker-mirror.liara.ir"
  ]
}
EOF'
sudo systemctl daemon-reload
sudo systemctl restart docker
```

پس از این تنظیم، Docker ابتدا آروان و سپس لیارا را امتحان می‌کند و به Docker Hub نمی‌رود. تصاویر در Dockerfile با نام استاندارد (`oven/bun:1`، `node:22`) نوشته شده‌اند و به میرور هاردکد نشده‌اند.
