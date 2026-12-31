/** محتوای دپارتمان فولاد و محصولات فلزی — از سند GIIG */

import type { SteelPriceBoardRow } from '../types/steel';

export const steelDept = {
  id: 'steel',
  title: 'فولاد و محصولات فلزی',
  titleEn: 'STEEL & METAL PRODUCTS DEPARTMENT',
  path: '/steel',
  slogan: 'از استعلام تا تأمین؛ همراه مطمئن پروژه‌های ساختمانی و صنعتی.',
  intro:
    'دپارتمان فولاد و محصولات فلزی گروه صنعتی و سرمایه‌گذاری حسن قاسمی (GIIG) با تمرکز بر بازرگانی، تأمین و فروش انواع محصولات فولادی، در راستای ایجاد ارتباط مؤثر میان تولیدکنندگان، تأمین‌کنندگان، پیمانکاران، سازندگان و مصرف‌کنندگان عمده فعالیت می‌کند.',
  approach:
    'این دپارتمان با ارائه اطلاعات قیمت روز، معرفی مشخصات فنی محصولات، بررسی ظرفیت تأمین و فراهم‌سازی امکان استعلام و سفارش، تلاش می‌کند فرایند خرید آهن‌آلات و ملزومات فلزی را برای مشتریان شفاف‌تر و قابل پیگیری‌تر سازد.',
  tagline: 'GIIG؛ همراه مطمئن در مسیر تأمین و تجارت محصولات فولادی.',
  coverImage: '/images/departement-hero/steel_hero.webp',
};

export const steelScopes = [
  'تأمین و فروش انواع میلگرد و تیرآهن',
  'عرضه ورق‌های فولادی و محصولات تخت',
  'تأمین نبشی، ناودانی، پروفیل و لوله',
  'تأمین انواع ملزومات فلزی ساختمانی و صنعتی',
  'همکاری با کارخانه‌ها و تولیدکنندگان معتبر',
  'تأمین سفارش‌های عمده و پروژه‌ای',
  'ارائه اطلاعات روز بازار و قیمت محصولات فولادی',
  'هماهنگی حمل و تحویل سفارش‌ها',
];

export const steelSections = [
  { id: 'prices', title: 'قیمت روز آهن‌آلات و فولاد', titleEn: 'Daily Steel & Metal Prices', desc: 'قیمت روز، تغییرات بازار و استعلام خرید میلگرد، تیرآهن و سایر مقاطع.', path: '/steel#prices' },
  { id: 'products', title: 'محصولات و ملزومات فولادی', titleEn: 'Steel Products & Metal Supplies', desc: 'معرفی، مشخصات، کارخانه‌ها، سایزها و موجودی محصولات.', path: '/steel#products' },
  { id: 'mills', title: 'کارخانه‌ها و تولیدکنندگان', titleEn: 'Manufacturers & Steel Mills', desc: 'معرفی کارخانه‌های داخلی، برندها و محصولات آن‌ها.', path: '/steel#mills' },
  { id: 'wholesale', title: 'تأمین و فروش عمده', titleEn: 'Wholesale Supply & Sales', desc: 'تأمین تناژ بالا، سفارش‌های عمده و قراردادهای خرید.', path: '/contact?topic=steel-wholesale' },
  { id: 'project', title: 'تأمین آهن‌آلات پروژه‌ای', titleEn: 'Project-Based Steel Supply', desc: 'تأمین مصالح فولادی برای ساختمان‌ها، کارخانه‌ها و پروژه‌های عمرانی.', path: '/contact?topic=steel-project' },
  { id: 'logistics', title: 'حمل‌ونقل و تحویل کالا', titleEn: 'Transportation & Delivery', desc: 'حمل، بارگیری، ارسال و تحویل کالا در مقصد.', path: '/contact?topic=steel-logistics' },
  { id: 'qc', title: 'کنترل کیفیت و مشخصات فنی', titleEn: 'Quality Control & Technical Specs', desc: 'استانداردها، وزن، مشخصات فنی و مدارک کیفیت محصولات.', path: '/steel#qc' },
  { id: 'consulting', title: 'مشاوره و خدمات تخصصی', titleEn: 'Consulting & Specialized Services', desc: 'مشاوره خرید، محاسبه وزن، برآورد هزینه و دریافت پیش‌فاکتور.', path: '/contact?topic=steel-consult' },
];

export const steelTrustItems = [
  { title: 'هویت حقوقی', desc: 'نام ثبتی و مشخصات قابل استعلام مجموعه' },
  { title: 'شبکه تأمین', desc: 'کارخانه‌ها و تأمین‌کنندگان واقعی' },
  { title: 'کیفیت کالا', desc: 'گواهی فنی و مدارک کیفی قابل ارائه' },
  { title: 'شفافیت قیمت', desc: 'تاریخ، واحد، شرایط مالی و محل تحویل' },
  { title: 'امنیت معامله', desc: 'قرارداد، پیش‌فاکتور و فاکتور معتبر' },
  { title: 'پاسخگویی', desc: 'کارشناسان فروش و ارتباط مستقیم' },
];

export const steelSeo = {
  title: 'قیمت روز آهن مشهد | میلگرد و تیرآهن | حسن قاسمی GIIG',
  description:
    'قیمت روز میلگرد و تیرآهن در مشهد — دپارتمان فولاد گروه صنعتی و سرمایه‌گذاری حسن قاسمی (GIIG): جدول به‌روز، تأمین عمده و پروژه‌ای، استعلام و پیش‌فاکتور رسمی.',
  keywords: [
    'قیمت روز آهن مشهد',
    'قیمت میلگرد مشهد',
    'قیمت تیرآهن مشهد',
    'قیمت روز میلگرد',
    'قیمت روز تیرآهن',
    'خرید آهن آلات مشهد',
    'فروش آهن آلات مشهد',
    'میلگرد نیشابور',
    'میلگرد آجدار',
    'تیرآهن اصفهان',
    'تأمین فولاد مشهد',
    'آهن آلات ساختمانی',
    'پیش فاکتور آهن',
    'حسن قاسمی',
    'GIIG',
    'گروه صنعتی و سرمایه‌گذاری حسن قاسمی',
  ].join(', '),
  canonicalPath: '/steel',
  h1: 'قیمت روز آهن‌آلات مشهد — میلگرد و تیرآهن',
  lead:
    'گروه صنعتی و سرمایه‌گذاری حسن قاسمی (GIIG) در مشهد، قیمت روز میلگرد و تیرآهن را اعلام می‌کند و خدمات تأمین عمده، پروژه‌ای و پیش‌فاکتور رسمی ارائه می‌دهد.',
};

export const steelFaqs = [
  {
    q: 'قیمت روز میلگرد و تیرآهن در مشهد چگونه اعلام می‌شود؟',
    a: 'جدول قیمت در همین صفحه به‌روزرسانی می‌شود و شامل قیمت بازار آزاد اعلامی GIIG است. قیمت نهایی خرید پس از تأیید موجودی، شرایط پرداخت و محل تحویل توسط کارشناس فروش مشخص می‌گردد.',
  },
  {
    q: 'آیا امکان خرید عمده و تأمین پروژه‌ای آهن‌آلات وجود دارد؟',
    a: 'بله. دپارتمان فولاد GIIG سفارش‌های عمده و تأمین آهن‌آلات پروژه‌های ساختمانی، صنعتی و عمرانی را با امکان دریافت پیش‌فاکتور رسمی انجام می‌دهد.',
  },
  {
    q: 'تفاوت قیمت هر کیلو و قیمت شاخه تیرآهن چیست؟',
    a: 'میلگرد معمولاً بر اساس قیمت هر کیلوگرم اعلام می‌شود. تیرآهن اغلب با قیمت هر شاخه و وزن تقریبی شاخه نمایش داده می‌شود؛ در صورت نیاز قیمت هر کیلو نیز محاسبه و نشان داده می‌شود.',
  },
  {
    q: 'چطور استعلام قیمت یا پیش‌فاکتور بگیرم؟',
    a: 'از دکمه استعلام در ردیف جدول یا فرم تماس با موضوع پیش‌فاکتور استفاده کنید. مشخصات سایز، تناژ تقریبی و محل تحویل را اعلام کنید تا کارشناس پاسخ دهد.',
  },
];

const now = new Date().toISOString();

type SeedIbeam = { size: string; weight: number; branch: number };
type SeedRebar = { name: string; mill: string; grade: string | null; size: string; kg: number };

const IBEAMS: SeedIbeam[] = [
  { size: '12', weight: 125, branch: 21100000 },
  { size: '14', weight: 153, branch: 21700000 },
  { size: '16', weight: 198, branch: 26700000 },
  { size: '18', weight: 228, branch: 32000000 },
  { size: '20', weight: 270, branch: 57000000 },
  { size: '22', weight: 315, branch: 56000000 },
  { size: '24', weight: 370, branch: 60100000 },
  { size: '27', weight: 440, branch: 70100000 },
  { size: '30', weight: 510, branch: 100100000 },
];

const REBARS: SeedRebar[] = [
  { name: 'میلگرد نیشابور', mill: 'مجتمع فولاد خراسان', grade: 'A3', size: '14-28', kg: 122700 },
  { name: 'میلگرد نیشابور', mill: 'مجتمع فولاد خراسان', grade: null, size: '12', kg: 129500 },
  { name: 'میلگرد سمنان', mill: 'فولاد سمنان', grade: 'A3', size: '8', kg: 134700 },
  { name: 'میلگرد سمنان', mill: 'فولاد سمنان', grade: 'A2', size: '8', kg: 133700 },
  { name: 'میلگرد سیرجان', mill: 'فولاد سیرجان', grade: null, size: '10', kg: 131900 },
  { name: 'میلگرد متفرقه', mill: 'متفرقه / بازار', grade: null, size: '12', kg: 127200 },
];

function row(
  partial: Partial<SteelPriceBoardRow> &
    Pick<
      SteelPriceBoardRow,
      'productId' | 'categoryId' | 'categoryName' | 'categorySlug' | 'productName' | 'sizeLabel' | 'unit'
    >
): SteelPriceBoardRow {
  return {
    grade: null,
    sizeValue: null,
    lengthM: null,
    weightPerBranchKg: null,
    standardCode: null,
    productImage: null,
    millId: null,
    millName: null,
    priceType: 'market',
    pricePerKg: null,
    pricePerBranch: null,
    pricePerTon: null,
    changePercent: null,
    sourceLabel: 'اعلام GIIG',
    isStale: false,
    effectiveAt: now,
    updatedAt: now,
    ...partial,
  };
}

export const seedSteelBoard = {
  updatedAt: now,
  items: [
    ...IBEAMS.map((b, i) =>
      row({
        productId: i + 1,
        categoryId: 2,
        categoryName: 'تیرآهن',
        categorySlug: 'ibeam',
        productName: 'تیرآهن',
        grade: 'IPE',
        sizeLabel: b.size,
        sizeValue: Number(b.size),
        unit: 'branch',
        weightPerBranchKg: b.weight,
        pricePerBranch: b.branch,
        pricePerKg: Math.round(b.branch / b.weight),
      })
    ),
    ...REBARS.map((r, i) =>
      row({
        productId: 100 + i,
        categoryId: 1,
        categoryName: 'میلگرد',
        categorySlug: 'rebar',
        productName: r.name,
        grade: r.grade,
        sizeLabel: r.size,
        sizeValue: r.size.includes('-') ? null : Number(r.size),
        unit: 'kg',
        millName: r.mill,
        pricePerKg: r.kg,
      })
    ),
  ] as SteelPriceBoardRow[],
};
