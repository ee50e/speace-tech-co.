import { LEGAL } from './Company'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <span className="logo">SPEACE TECH</span>
          <a className="ec" href={`mailto:${LEGAL.email}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 5L2 7" />
            </svg>
            {LEGAL.email}
          </a>
        </div>
        <div className="legal">
          <p className="ar-body" lang="ar" dir="rtl">
            {LEGAL.nameAr} — {LEGAL.entityAr} · الرقم الوطني الموحد <bdi>{LEGAL.unn}</bdi> · {LEGAL.addressAr} · <a href={LEGAL.phoneHref} dir="ltr">{LEGAL.phone}</a> · © 2026 {LEGAL.nameAr}.
          </p>
          <p className="en-body" lang="en" dir="ltr">
            {LEGAL.nameEn} — {LEGAL.entityEn} · Unified National Number {LEGAL.unn} · {LEGAL.addressEn} · <a href={LEGAL.phoneHref}>{LEGAL.phone}</a> · © 2026 {LEGAL.nameEn}.
          </p>
        </div>
      </div>
    </footer>
  )
}
