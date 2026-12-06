// «منتجاتنا / Our products»: bilingual in every language mode, so the
// static (prerendered) HTML always carries both the Arabic and English text.
const PRODUCTS = [
  {
    key: 'fateen',
    href: 'https://myfateen.com',
    nameAr: 'فطين',
    nameEn: 'Fateen',
    descAr: 'تطبيق الاستعداد لاختبار القدرات',
    descEn: 'Qudurat exam prep for Saudi students',
    alt: 'أيقونة تطبيق فطين: نجمة مضيئة فوق حلقة بيضاء على خلفية برتقالية محمرّة',
  },
  {
    key: 'sahsah',
    href: 'https://speacetech.com/sahsah/',
    nameAr: 'صحصح',
    nameEn: 'Sahsah',
    descAr: 'منبّه وتذكيرات',
    descEn: 'Alarm and reminders',
    alt: 'أيقونة تطبيق صحصح: بومة مستيقظة بعينين على شكل ساعة على خلفية فاتحة',
  },
]

function CardBody({ p }) {
  return (
    <>
      <img
        className="p-icon"
        src={`/products/${p.key}-256.png`}
        srcSet={`/products/${p.key}-256.png 1x, /products/${p.key}-512.png 2x`}
        width="64"
        height="64"
        alt={p.alt}
        loading="lazy"
        decoding="async"
      />
      <div className="p-body">
        <div className="p-text" lang="ar" dir="rtl">
          <h3 className="p-name ar-disp">{p.nameAr}</h3>
          <p className="p-desc ar-body">{p.descAr}</p>
        </div>
        <div className="p-text" lang="en" dir="ltr">
          <p className="p-name en-disp">{p.nameEn}</p>
          <p className="p-desc en-body">{p.descEn}</p>
        </div>
      </div>
      {p.href ? (
        <span className="p-go" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      ) : (
        <span className="p-soon">
          <span lang="ar">قريبًا</span> / <span lang="en">Coming soon</span>
        </span>
      )}
    </>
  )
}

export default function Products() {
  return (
    <section className="products bi" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 className="sec-title bi-title" id="products-title">
            <span className="ar-disp" lang="ar" dir="rtl">منتجاتنا</span>
            <span className="en-disp" lang="en" dir="ltr">Our products</span>
          </h2>
        </div>
        <ul className="p-grid" role="list">
          {PRODUCTS.map((p, i) => (
            <li key={p.key} className={`reveal d${i + 1}`}>
              {p.href ? (
                <a className="p-card" href={p.href} target="_blank" rel="noopener">
                  <CardBody p={p} />
                  <span className="sr-only">
                    <span lang="ar">(يفتح في تبويب جديد)</span> <span lang="en">(opens in a new tab)</span>
                  </span>
                </a>
              ) : (
                <div className="p-card is-static">
                  <CardBody p={p} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
