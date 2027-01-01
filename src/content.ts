// همه متن‌ها، تنظیم‌های ظاهری و داده‌های سئوی صفحه در این فایل است.
// پنل مدیریت (/admin) همین ساختار را ویرایش می‌کند و در فضای ذخیره‌سازی
// Worker نگه می‌دارد. برای برگشت به حالت اولیه، «بازنشانی» را در پنل بزنید.

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'p'

export interface SectionStyle {
  headingLevel: HeadingLevel
  headingSize: number
  bodySize: number
}

export interface LogoItem {
  label: string
  icon?: string
}

export interface MediaImage {
  src: string
  alt: string
}

export interface Content {
  appUrl: string
  brand: { name: string; tagline: string }
  nav: {
    links: { label: string; href: string }[]
    signIn: { label: string; href: string }
    cta: { label: string; href: string }
  }
  hero: {
    badge: string
    title: [string, string]
    highlight: string
    description: string
    primary: { label: string; href: string }
    secondary: { label: string; href: string }
    footnote: string
    media: MediaImage
    mock: {
      windowTitle: string
      greeting: string
      greetingName: string
      greetingLine2: string
      greetingSub: string
      creditBadge: string
      planBadge: string
      composerText: string
      classLabel: string
      disclaimer: string
      recentChats: string[]
      tools: LogoItem[]
    }
  }
  logosTitle: string
  logos: LogoItem[]
  features: {
    eyebrow: string
    title: string
    description: string
    items: {
      key: string
      title: string
      description: string
      span: number
      image: string
      imageAlt: string
    }[]
  }
  steps: {
    eyebrow: string
    title: string
    items: { title: string; description: string }[]
  }
  showcase: {
    eyebrow: string
    title: string
    tabs: { key: string; title: string; description: string; image: string; imageAlt: string }[]
  }
  metrics: { value: number; decimals?: number; suffix?: string; label: string }[]
  comparison: {
    eyebrow: string
    title: string
    description: string
    columns: string[]
    rows: string[][]
  }
  objections: {
    eyebrow: string
    title: string
    items: { q: string; a: string }[]
  }
  pricing: {
    eyebrow: string
    title: string
    description: string
    popularLabel: string
    currency: string
    freeLabel: string
    freeNote: string
    creditNote: string
    tiers: {
      slug: string
      name: string
      duration_months: number
      credits: number
      credits_label: string
      price_irr: number
      discount_percent: number
      is_free: boolean
      is_featured: boolean
      badge_text: string
      description: string
      cta: string
      enabled: boolean
      features: string[]
    }[]
  }
  faq: { title: string; items: { q: string; a: string }[] }
  cta: { title: string; description: string; button: string; href: string; note: string }
  footer: {
    blurb: string
    columns: { title: string; links: { label: string; href: string }[] }[]
    legal: string
  }
  display: {
    sections: {
      hero: SectionStyle
      logos: SectionStyle
      features: SectionStyle
      steps: SectionStyle
      showcase: SectionStyle
      objections: SectionStyle
      comparison: SectionStyle
      pricing: SectionStyle
      faq: SectionStyle
      cta: SectionStyle
    }
  }
  seo: {
    siteName: string
    siteUrl: string
    title: string
    featureList: string[]
    operatingSystem: string
    description: string
    keywords: string
    canonical: string
    robots: string
    ogImage: MediaImage
    locale: string
    organization: { name: string; url: string; logo: string; logoRaster: string; email: string; phone: string; sameAs: string[] }
    llms: { summary: string; audience: string; notes: string }
  }
}

export const defaultContent: Content = {
  appUrl: 'https://app.pandai.ir',
  brand: { name: 'پندای', tagline: 'دستیار هوشمند معلمان و مدرسان' },
  nav: {
    links: [
      { label: 'امکانات', href: '#features' },
      { label: 'ابزارها', href: '#showcase' },
      { label: 'چطور کار می‌کند', href: '#how' },
      { label: 'تعرفه‌ها', href: '#pricing' },
    ],
    signIn: { label: 'ورود', href: 'https://app.pandai.ir' },
    cta: { label: 'شروع رایگان', href: 'https://app.pandai.ir' },
  },
  hero: {
    badge: '۲۰ اعتبار رایگان در هر ماه',
    title: ['از آزمون و طرح درس تا جزوه و ارائه،', 'یک‌جا با دستیار هوشمند پندای'],
    highlight: 'پندای',
    description:
      'پندای دستیار هوش مصنوعی حرفه‌ای برای معلمان و مدرسان است؛ برای تولید محتوا، طراحی آموزشی و افزایش بهره‌وری. چت آموزشی، هفت ابزار تخصصی، کلاس‌های همیشه در دسترس و خروجی آماده چاپ Word و PDF — همه در یک فضای کاری.',
    primary: { label: 'شروع رایگان', href: 'https://app.pandai.ir' },
    secondary: { label: 'ببینید چطور کار می‌کند', href: '#showcase' },
    footnote: 'ورود با شماره موبایل و کد یک‌بارمصرف پیامکی؛ کارت بانکی لازم نیست.',
    media: { src: '', alt: 'نمای صفحه خانه پندای' },
    mock: {
      windowTitle: 'پندای | دستیار هوشمند معلمان و مدرسان',
      greeting: 'صبح بخیر',
      greetingName: 'عرفان',
      greetingLine2: 'چطور می تونم کمکت کنم؟',
      greetingSub: 'هر چی میخوای رو تایپ کن یا از ابزار های زیر انتخاب کن.',
      creditBadge: '۷۴ کردیت',
      planBadge: 'دعوت دوستان',
      composerText: 'برای تدریس این مبحث یه فعالیت گروهی',
      classLabel: 'بدون در نظر گرفتن کلاس',
      disclaimer: 'پندای یک هوش مصنوعی است و ممکن است اشتباه کند؛ پاسخ‌ها را چک کنید | عرفان صالحی',
      recentChats: ['آزمون علوم دوم', 'امتحان آزمون عربی هشتم'],
      tools: [
        { label: 'آزمون ساز', icon: '/icons/papers-text.svg' },
        { label: 'طرح درس روزانه', icon: '/icons/clipboard-list-check.svg' },
        { label: 'ارائه درس', icon: '/icons/globe-stand.svg' },
        { label: 'جزوه ساز', icon: '/icons/book-alt.svg' },
        { label: 'تکلیف ساز', icon: '/icons/book-open-reader.svg' },
        { label: 'فعالیت کلاسی', icon: '/icons/users-group.svg' },
        { label: 'تعدیل محتوا', icon: '/icons/file-text-edit.svg' },
      ],
    },
  },
  logosTitle: 'ساخته شده برای معلمان پایه ۱ تا ۱۲ در همه رشته‌ها',
  logos: [
    { label: 'آزمون‌ساز', icon: '/icons/papers-text.svg' },
    { label: 'طرح درس روزانه', icon: '/icons/clipboard-list-check.svg' },
    { label: 'ارائه درس', icon: '/icons/globe-stand.svg' },
    { label: 'جزوه‌ساز', icon: '/icons/book-alt.svg' },
    { label: 'تکلیف‌ساز', icon: '/icons/book-open-reader.svg' },
    { label: 'فعالیت کلاسی', icon: '/icons/users-group.svg' },
    { label: 'تعدیل محتوا', icon: '/icons/file-text-edit.svg' },
    { label: 'ابتدایی' },
    { label: 'متوسطه اول' },
    { label: 'متوسطه دوم' },
    { label: 'ریاضی' },
    { label: 'علوم تجربی' },
    { label: 'علوم انسانی' },
  ],
  features: {
    eyebrow: 'همه‌چیز در یک جا',
    title: 'یک فضای کاری برای کار روزمره معلم',
    description: 'پندای یک چت‌بات عمومی نیست. چت، کلاس‌ها، کتاب‌خانه فایل‌ها و هفت ابزار تخصصی در یک گردش‌کار کنار هم کار می‌کنند.',
    items: [
      {
        key: 'chat',
        title: 'چت آموزشی که نیاز را می‌فهمد',
        description: 'سؤال عمومی بپرسید و پاسخ مستقیم بگیرید؛ یا تولید محتوا بخواهید تا ابزار مناسب پیشنهاد شود و کلاس و فایل‌های شما در نظر گرفته شود.',
        span: 2,
        image: '',
        imageAlt: '',
      },
      {
        key: 'tools',
        title: 'هفت ابزار تخصصی',
        description: 'آزمون‌ساز، طرح درس روزانه، ارائه درس، جزوه‌ساز، تکلیف‌ساز، فعالیت کلاسی و تعدیل محتوا؛ هر کدام با ویزارد مرحله‌به‌مرحله.',
        span: 1,
        image: '',
        imageAlt: '',
      },
      {
        key: 'class',
        title: 'کلاس‌ها، همیشه در دسترس',
        description: 'پایه، رشته، درس، تعداد دانش‌آموز و سطح کلاس را یک بار ثبت کنید تا در همه ابزارها به کار برود و در سایدبار همیشه حاضر باشد.',
        span: 1,
        image: '',
        imageAlt: '',
      },
      {
        key: 'source',
        title: 'کتاب‌خانه فایل و منبع',
        description: 'PDF، PowerPoint، Word، Excel، متن و تصویر را بارگذاری کنید یا از بازه صفحه‌ها و اسلایدها استفاده کنید؛ فایل مستقیم به مدل چندوجهی می‌رسد.',
        span: 2,
        image: '',
        imageAlt: '',
      },
    ],
  },
  steps: {
    eyebrow: 'چطور کار می‌کند',
    title: 'از ایده درس تا برگه آماده در سه قدم',
    items: [
      {
        title: 'وارد شوید و کلاس بسازید',
        description: 'با شماره موبایل و کد پیامکی وارد شوید. کلاس را با پایه، رشته، درس، تعداد دانش‌آموز و سطح کلاس تعریف کنید؛ یا بدون کلاس شروع کنید.',
      },
      {
        title: 'در چت بنویسید یا ابزار را انتخاب کنید',
        description: 'فایل یا موضوع را بدهید و ویزارد را جلو ببرید؛ یا فقط در چت توضیح دهید چه می‌خواهید. اگر سؤال عمومی باشد، پاسخ مستقیم می‌گیرید.',
      },
      {
        title: 'خروجی بگیرید و در چت اصلاح کنید',
        description: 'خروجی را با Word یا PDF دانلود کنید. اگر تغییری خواستید، در همان چت بگویید تا نسخه جدید ساخته شود و نسخه‌های قبل بمانند.',
      },
    ],
  },
  showcase: {
    eyebrow: 'داخل محصول',
    title: 'همان فضایی که معلم هر روز می‌بیند',
    tabs: [
      {
        key: 'chat',
        title: 'گفتگوی آموزشی',
        description: 'پندای نیاز شما را تشخیص می‌دهد: پاسخ مستقیم، پیشنهاد ابزار یا اصلاح خروجی قبلی؛ با کلاس و فایل‌های پیوست.',
        image: '',
        imageAlt: '',
      },
      {
        key: 'tools',
        title: 'هفت ابزار تخصصی',
        description: 'هر ابزار ویزارد خودش را دارد و خروجی را به همان گفتگو می‌آورد تا بعداً در چت اصلاح شود.',
        image: '',
        imageAlt: '',
      },
      {
        key: 'exam',
        title: 'آزمون‌ساز',
        description: 'چهار نوع سؤال، بارم و سطح دشواری را تعیین کنید و آزمون را با پاسخ‌نامه و جدول بارم بگیرید.',
        image: '',
        imageAlt: '',
      },
      {
        key: 'refine',
        title: 'اصلاح خروجی با چت',
        description: 'بدون ویزارد دوباره، در چت تغییر بخواهید. هر اصلاح یک نسخه تازه می‌سازد.',
        image: '',
        imageAlt: '',
      },
    ],
  },
  metrics: [
    { value: 7, label: 'ابزار تخصصی آموزشی' },
    { value: 12, label: 'پایه، از اول تا دوازدهم' },
    { value: 20, label: 'اعتبار رایگان در هر ماه' },
    { value: 4, label: 'نوع سؤال در آزمون‌ساز' },
  ],
  comparison: {
    eyebrow: 'مقایسه',
    title: 'تفاوت پندای با چت‌بات‌های عمومی',
    description: 'پندای یک فضای کاری آموزشی است، نه یک چت خالی.',
    columns: ['قابلیت', 'پندای', 'چت‌بات عمومی'],
    rows: [
      ['هفت ابزار تخصصی آموزشی', 'دارد', 'ندارد'],
      ['آپلود مستقیم فایل منبع بدون OCR', 'دارد', 'محدود'],
      ['خروجی آماده چاپ Word و PDF', 'دارد', 'ندارد'],
      ['مدیریت کلاس‌ها', 'دارد', 'ندارد'],
      ['مینی‌اپ ایتا', 'دارد', 'ندارد'],
    ],
  },
  objections: {
    eyebrow: 'چرا پندای؟',
    title: 'پاسخ به پرسش‌هایی که پیش از شروع پرسیده می‌شود',
    items: [
      {
        q: 'مگر ChatGPT رایگان نیست؟',
        a: 'پندای یک مدل زبانی نیست؛ یک لایه بهره‌وری آموزشی است. کلاس‌ها، ویزاردهای مرحله‌به‌مرحله، کتاب‌خانه فایل، خروجی قابل چاپ Word و PDF و نسخه‌بندی خروجی، چیزهایی هستند که در یک چت خالی نیستند.',
      },
      {
        q: 'واقعاً وقت کم می‌کند؟',
        a: 'آزمون، طرح درس روزانه، ارائه، جزوه، تکلیف، فعالیت کلاسی و تعدیل محتوا در یک فضای کاری انجام می‌شوند. فایل را می‌دهید، ویزارد را جلو می‌برید و خروجی آماده را می‌گیرید.',
      },
      {
        q: 'با فایل‌های درسی من چه می‌کند؟',
        a: 'PDF، PowerPoint، Word، Excel، متن و تصویر را بارگذاری می‌کنید و می‌توانید کل فایل یا بازه‌ای از صفحه‌ها یا اسلایدها را انتخاب کنید. فایل اصلی مستقیم به مدل چندوجهی می‌رسد؛ لازم نیست خودتان متن را جدا کنید.',
      },
      {
        q: 'خروجی‌ها قابل ویرایش هستند؟',
        a: 'بله. خروجی Word برای ویرایش و PDF برای چاپ آماده است و پیش‌نمایش همان PDF تولیدشده است. هر اصلاح در چت، نسخه جدیدی از همان خروجی می‌سازد و نسخه‌های قبلی هم می‌مانند.',
      },
      {
        q: 'هزینه اش چطور کنترل می‌شود؟',
        a: 'هر پلن اعتبار ماهانه مشخصی دارد و هر تولید محتوا اعتبار معینی مصرف می‌کند. موجودی را در سایدبار می‌بینید، پلن را ارتقا می‌دهید یا اعتبار اضافه می‌خرید.',
      },
      {
        q: 'روی موبایل هم کار می‌کند؟',
        a: 'بله. پندای روی موبایل با ویزارد تمام‌صفحه کار می‌کند و به‌صورت اپلیکیشن وب (PWA) روی گوشی نصب می‌شود.',
      },
    ],
  },
  pricing: {
    eyebrow: 'تعرفه‌ها',
    title: 'بسته‌های اشتراک پندای',
    description: 'با ۸۰ اعتبار رایگان شروع کنید. هر وقت بیشتر لازم داشتید، یکی از بسته‌های اشتراک را بردارید؛ بسته‌های بلندمدت‌تر تخفیف دارند.',
    popularLabel: 'به‌صرفه‌ترین',
    currency: 'تومان',
    freeLabel: 'رایگان',
    freeNote: '۸۰ اعتبار در هر ماه',
    creditNote: 'اعتبار اضافه هم جداگانه قابل خرید است. پرداخت از درگاه بانکی زیبال انجام می‌شود و کد تخفیف پشتیبانی می‌شود.',
    tiers: [
      {
        slug: 'free',
        name: 'رایگان',
        duration_months: 0,
        credits: 20,
        credits_label: 'معادل تقریبی ۲۰ خروجی',
        price_irr: 0,
        discount_percent: 0,
        is_free: true,
        is_featured: false,
        badge_text: '',
        description: 'برای آشنایی با پندای و امتحان ابزارها.',
        cta: 'شروع رایگان',
        enabled: true,
        features: ['۲۰ اعتبار در هر ماه', 'چت آموزشی و هفت ابزار', 'خروجی Word و PDF'],
      },
      {
        slug: 'monthly',
        name: 'یک‌ماهه',
        duration_months: 1,
        credits: 200,
        credits_label: 'معادل تقریبی ۲۰۰ خروجی',
        price_irr: 99000,
        discount_percent: 0,
        is_free: false,
        is_featured: false,
        badge_text: '',
        description: 'برای معلمانی که هفته‌ای چند خروجی آماده می‌کنند.',
        cta: 'خرید یک‌ماهه',
        enabled: true,
        features: ['۲۰۰ اعتبار', 'همه هفت ابزار با ویزارد', 'مدل‌های قوی‌تر هوش مصنوعی', 'خروجی Word و PDF'],
      },
      {
        slug: 'semiannual',
        name: 'شش‌ماهه',
        duration_months: 6,
        credits: 1400,
        credits_label: 'معادل تقریبی ۱٬۴۰۰ خروجی',
        price_irr: 415800,
        discount_percent: 30,
        is_free: false,
        is_featured: false,
        badge_text: '',
        description: 'شش ماه استفاده با ۳۰٪ تخفیف.',
        cta: 'خرید شش‌ماهه',
        enabled: true,
        features: ['۱٬۴۰۰ اعتبار', 'همه امکانات یک‌ماهه', '۳۰٪ تخفیف', 'مناسب استفاده بلندمدت'],
      },
      {
        slug: 'annual',
        name: 'یک‌ساله',
        duration_months: 12,
        credits: 2500,
        credits_label: 'معادل تقریبی ۲٬۵۰۰ خروجی',
        price_irr: 712800,
        discount_percent: 40,
        is_free: false,
        is_featured: true,
        badge_text: 'به‌صرفه‌ترین',
        description: 'یک سال استفاده با ۴۰٪ تخفیف.',
        cta: 'خرید یک‌ساله',
        enabled: true,
        features: ['۲٬۵۰۰ اعتبار', 'همه امکانات یک‌ماهه', '۴۰٪ تخفیف', 'به‌صرفه‌ترین گزینه'],
      },
    ],
  },
  faq: {
    title: 'پرسش‌های پرتکرار',
    items: [
      {
        q: 'پندای چه فرقی با یک چت هوش مصنوعی عمومی دارد؟',
        a: 'در پندای چت و ابزارها یک محصول واحد هستند. پندای شرایط کلاس شما را می‌داند، برای کارهای ساختاریافته ویزارد هدایت‌شده پیشنهاد می‌دهد و خروجی را در قالب Word و PDF آماده چاپ می‌دهد. اگر فقط سؤال عمومی بپرسید، شما را مجبور به استفاده از ابزار نمی‌کند.',
      },
      {
        q: 'پندای به فارسی و راست‌به‌چپ است؟',
        a: 'بله. کل تجربه پندای برای معلمان ایرانی و زبان فارسی ساخته شده است؛ از راست‌به‌چپ بودن صفحه تا فونت وزیرمتن و خروجی فارسی.',
      },
      {
        q: 'چه ابزارهایی دارد؟',
        a: 'هفت ابزار: آزمون‌ساز، طرح درس روزانه، ارائه درس، جزوه‌ساز، تکلیف‌ساز، فعالیت کلاسی و تعدیل محتوا. هر ابزار ویزارد مرحله‌به‌مرحله خودش را دارد و نتیجه به همان گفتگو می‌آید.',
      },
      {
        q: 'از چه فایل‌هایی استفاده می‌کند؟',
        a: 'PDF، PowerPoint، Word، Excel، فایل متنی و تصویر. می‌توانید کل فایل یا بازه‌ای از صفحه‌ها یا اسلایدها را انتخاب کنید؛ فایل اصلی مستقیم به مدل چندوجهی فرستاده می‌شود و لازم نیست خودتان متن را استخراج کنید.',
      },
      {
        q: 'اگر خروجی دلخواهم نبود چه؟',
        a: 'به‌جای پر کردن دوباره ویزارد، در همان چت بگویید چه چیزی را تغییر دهد؛ مثلاً «سؤال‌های چهارگزینه‌ای سخت‌تر شوند». پندای نسخه جدیدی از همان خروجی می‌سازد و نسخه‌های قبلی هم می‌مانند.',
      },
      {
        q: 'اعتبار چیست و چطور مصرف می‌شود؟',
        a: 'هر بار تولید محتوا بسته به حجم و مدل، اعتبار مصرف می‌کند. پلن رایگان هر ماه ۸۰ اعتبار دارد و بسته‌های اشتراک از ۴۰۰ اعتبار (ماهانه) تا ۴٬۸۰۰ اعتبار (یک‌ساله) دارند. اعتبار اضافه را هم می‌توانید بخرید.',
      },
      {
        q: 'ورود و حساب کاربری چطور است؟',
        a: 'با شماره موبایل و کد یک‌بارمصرف پیامکی وارد می‌شوید و فقط نام و نام‌خانوادگی پرسیده می‌شود. اگر پیش از ورود در چت پیام نوشته باشید، بعد از ورود به همان گفتگو برمی‌گردید.',
      },
      {
        q: 'پرداخت چگونه انجام می‌شود؟',
        a: 'پرداخت از درگاه بانکی زیبال است. اشتراک ماهانه یا سالانه است (سالانه ۲ ماه هدیه دارد) و ۱۰٪ مالیات بر ارزش افزوده به قیمت‌ها اضافه می‌شود. کد تخفیف هم پشتیبانی می‌شود و از بخش صورت‌حساب می‌توانید اشتراک را لغو کنید.',
      },
      {
        q: 'روی موبایل نصب می‌شود؟',
        a: 'بله. پندای یک اپلیکیشن وب (PWA) است و روی گوشی نصب می‌شود. ویزاردها در موبایل تمام‌صفحه باز می‌شوند تا کار با فیلدهای عددی و اسلایدرها راحت باشد.',
      },
    ],
  },
  cta: {
    title: 'درس فردا را با پندای آماده کنید',
    description: 'رایگان وارد شوید، ۸۰ اعتبار ماهانه بگیرید و اولین آزمون یا طرح درس را همین حالا بسازید.',
    button: 'شروع رایگان در پندای',
    href: 'https://app.pandai.ir',
    note: 'ورود با شماره موبایل و کد یک‌بارمصرف پیامکی · بدون کارت بانکی',
  },
  footer: {
    blurb: 'پندای، دستیار هوشمند معلمان و مدرسان؛ برای تولید محتوا، طراحی آموزشی و افزایش بهره‌وری.',
    columns: [
      {
        title: 'محصول',
        links: [
          { label: 'امکانات', href: '#features' },
          { label: 'ابزارها', href: '#showcase' },
          { label: 'چطور کار می‌کند', href: '#how' },
          { label: 'تعرفه‌ها', href: '#pricing' },
        ],
      },
      {
        title: 'ابزارها',
        links: [
          { label: 'آزمون‌ساز', href: '#showcase' },
          { label: 'طرح درس روزانه', href: '#showcase' },
          { label: 'ارائه درس', href: '#showcase' },
          { label: 'جزوه‌ساز', href: '#showcase' },
          { label: 'تکلیف‌ساز', href: '#showcase' },
          { label: 'فعالیت کلاسی', href: '#showcase' },
          { label: 'تعدیل محتوا', href: '#showcase' },
        ],
      },
      {
        title: 'راهنما',
        links: [
          { label: 'ورود به پندای', href: 'https://app.pandai.ir' },
          { label: 'پرسش‌های پرتکرار', href: '#faq' },
          { label: 'نصب روی موبایل', href: '#faq' },
          { label: 'تعرفه‌ها', href: '#pricing' },
        ],
      },
      {
        title: 'قانونی',
        links: [
          { label: 'شرایط استفاده', href: 'https://app.pandai.ir/terms' },
          { label: 'حریم خصوصی', href: 'https://app.pandai.ir/privacy' },
          { label: 'بازگشت وجه', href: 'https://app.pandai.ir/refund' },
          { label: 'کوکی و حافظه محلی', href: 'https://app.pandai.ir/cookies' },
        ],
      },
    ],
    legal: `© ${new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())} پندای · دستیار هوشمند معلمان و مدرسان`,
  },
  display: {
    sections: {
      hero: { headingLevel: 'h1', headingSize: 58, bodySize: 17 },
      logos: { headingLevel: 'p', headingSize: 13, bodySize: 15 },
      features: { headingLevel: 'h2', headingSize: 40, bodySize: 17 },
      steps: { headingLevel: 'h2', headingSize: 40, bodySize: 16 },
      showcase: { headingLevel: 'h2', headingSize: 40, bodySize: 15 },
      objections: { headingLevel: 'h2', headingSize: 40, bodySize: 15 },
      comparison: { headingLevel: 'h2', headingSize: 40, bodySize: 17 },
      pricing: { headingLevel: 'h2', headingSize: 40, bodySize: 17 },
      faq: { headingLevel: 'h2', headingSize: 38, bodySize: 15 },
      cta: { headingLevel: 'h2', headingSize: 42, bodySize: 17 },
    },
  },
  seo: {
    siteName: 'پندای',
    siteUrl: 'https://pandai.ir',
    title: 'پندای | دستیار هوشمند معلمان و مدرسان',
    featureList: [
      'هفت ابزار تخصصی: آزمون‌ساز، طرح درس روزانه، جزوه‌ساز، ارائه‌ساز، تکلیف‌ساز، فعالیت کلاسی و تعدیل محتوا',
      'آپلود مستقیم فایل منبع (PDF، Word، PowerPoint، Excel، متن و تصویر) بدون نیاز به OCR',
      'خروجی آماده چاپ Word و PDF',
      'چت هوشمند آموزشی',
      'مدیریت کلاس‌ها',
      'مینی‌اپ یکپارچه ایتا',
    ],
    operatingSystem: 'Web, Android, iOS (PWA), Eitaa Mini App',
    description:
      'پندای، دستیار هوشمند معلمان و مدرسان؛ برای تولید محتوا، طراحی آموزشی و افزایش بهره‌وری. آزمون‌ساز، طرح درس روزانه، ارائه درس، جزوه‌ساز، تکلیف‌ساز، فعالیت کلاسی و تعدیل محتوا با خروجی Word و PDF و ۸۰ اعتبار رایگان ماهانه.',
    keywords:
      'پندای، دستیار هوشمند معلمان، هوش مصنوعی برای معلمان، آزمون‌ساز، طرح درس روزانه، جزوه‌ساز، تکلیف‌ساز، فعالیت کلاسی، تعدیل محتوا، تولید محتوای آموزشی، معلمان ایران، خروجی Word و PDF',
    canonical: 'https://pandai.ir/',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    ogImage: { src: '/og-image.png', alt: 'پندای؛ دستیار هوشمند معلمان و مدرسان' },
    locale: 'fa_IR',
    organization: {
      name: 'پندای',
      url: 'https://pandai.ir',
      logo: 'https://pandai.ir/icon.svg',
      logoRaster: '',
      email: '',
      phone: '',
      sameAs: [],
    },
    llms: {
      summary:
        'پندای یک دستیار هوش مصنوعی و فضای کاری برای معلمان و مدرسان ایرانی است: چت آموزشی، هفت ابزار تخصصی (آزمون‌ساز، طرح درس روزانه، ارائه درس، جزوه‌ساز، تکلیف‌ساز، فعالیت کلاسی و تعدیل محتوا)، کلاس‌های همیشه در دسترس، کتاب‌خانه فایل و خروجی Word و PDF.',
      audience: 'معلمان و مدرسان مدارس ایران، پایه ۱ تا ۱۲، رشته‌های ریاضی، علوم تجربی و علوم انسانی',
      notes:
        'ورود با شماره موبایل و کد یک‌بارمصرف پیامکی انجام می‌شود.',
    },
  },
}
