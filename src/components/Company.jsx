// «بيانات الشركة / Company information»: the legal identity, written exactly
// as registered. Bilingual in every language mode and present in the
// prerendered HTML, so it reads without JavaScript.
export const LEGAL = {
  nameAr: 'شركة إسبيس تيك',
  nameEn: 'SPEACE TECH Company',
  entityAr: 'شركة ذات مسؤولية محدودة (شخص واحد)',
  entityEn: 'Limited liability company (one person)',
  unn: '7054590067',
  addressAr: 'شارع عثمان بن صدقه، حي العدامة، الخرج 16245، المملكة العربية السعودية',
  addressEn: 'Othman Ibn Sadaqa St, Al Adamah Dist., Al Kharj 16245, Saudi Arabia',
  phone: '+966 58 053 9968',
  phoneHref: 'tel:+966580539968',
  email: 'founder@speacetech.com',
}

function Panel({ lang }) {
  const ar = lang === 'ar'
  const rows = [
    [ar ? 'الاسم النظامي' : 'Legal name', ar ? LEGAL.nameAr : LEGAL.nameEn],
    [ar ? 'الكيان' : 'Entity', ar ? LEGAL.entityAr : LEGAL.entityEn],
    [ar ? 'الرقم الوطني الموحد' : 'Unified National Number', <bdi key="unn">{LEGAL.unn}</bdi>],
    [ar ? 'العنوان' : 'Address', ar ? LEGAL.addressAr : LEGAL.addressEn],
    [
      ar ? 'الهاتف' : 'Phone',
      <a key="tel" href={LEGAL.phoneHref} dir="ltr">{LEGAL.phone}</a>,
    ],
    [
      ar ? 'البريد الإلكتروني' : 'Email',
      <a key="mail" href={`mailto:${LEGAL.email}`} dir="ltr">{LEGAL.email}</a>,
    ],
  ]

  return (
    <div className={`c-panel ${ar ? 'ar-body' : 'en-body'}`} lang={lang} dir={ar ? 'rtl' : 'ltr'}>
      <p className={`c-name ${ar ? 'ar-disp' : 'en-disp'}`}>{ar ? LEGAL.nameAr : LEGAL.nameEn}</p>
      <dl>
        {rows.map(([k, v]) => (
          <div className="c-row" key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function Company() {
  return (
    <section className="company bi" id="company" aria-labelledby="company-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 className="sec-title bi-title" id="company-title">
            <span className="ar-disp" lang="ar" dir="rtl">بيانات الشركة</span>
            <span className="en-disp" lang="en" dir="ltr">Company information</span>
          </h2>
        </div>
        <div className="c-grid">
          <div className="reveal d1"><Panel lang="ar" /></div>
          <div className="reveal d2"><Panel lang="en" /></div>
        </div>
      </div>
    </section>
  )
}
