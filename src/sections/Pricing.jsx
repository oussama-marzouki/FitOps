import { useState } from 'react'
import { CURRENCY, FREE_MONTHS_YEARLY, LINKS, PLANS, PRICING_IS_PLACEHOLDER } from '../config'
import { track } from '../analytics'
import { useLang } from '../i18n'
import { Icon, Reveal, SectionHead } from '../ui'

export default function Pricing() {
  const { t } = useLang()
  const p = t.pricing
  const [yearly, setYearly] = useState(false)

  return (
    <section className="section" id="pricing">
      <SectionHead eyebrow={p.eyebrow} title={p.title} sub={p.sub} />
      {PRICING_IS_PLACEHOLDER && <p className="placeholder-note">{p.placeholder}</p>}

      <div className="billing" role="group" aria-label={`${p.monthly} / ${p.yearly}`}>
        <button className={!yearly ? 'on' : ''} onClick={() => { setYearly(false); track('pricing_billing_toggle', { billing: 'monthly' }) }}>{p.monthly}</button>
        <button className={yearly ? 'on' : ''} onClick={() => { setYearly(true); track('pricing_billing_toggle', { billing: 'yearly' }) }}>
          {p.yearly} <em>{p.yearlyBadge}</em>
        </button>
      </div>

      <div className="plans">
        {PLANS.map((plan, i) => {
          const copy = p.plans[plan.id]
          const free = plan.price === 0
          const total = plan.price * (12 - FREE_MONTHS_YEARLY)
          const full = plan.price * 12
          return (
            <Reveal key={plan.id} delay={i * 0.07} className={`plan${plan.featured ? ' featured' : ''}`}>
              {plan.featured && <span className="badge">{p.popular}</span>}
              <h3>{copy.name}</h3>
              <p className="desc">{copy.desc}</p>

              <div className="price">
                <b>{free ? 0 : yearly ? total : plan.price}</b>
                <span>{CURRENCY} {yearly && !free ? p.perYear : p.per}</span>
              </div>
              <p className={`price-note${!free && yearly ? ' show' : ''}`}>
                {!free && yearly ? (
                  <>{p.yearlyNote(FREE_MONTHS_YEARLY)} · {p.instead} <s>{full}</s></>
                ) : ' '}
              </p>

              <ul>
                <li className="main"><Icon name="tick" size={18} stroke={2.4} />{plan.clients ? p.clients(plan.clients) : p.unlimited}</li>
                <li><Icon name="tick" size={18} stroke={2.4} />{p.allTools}</li>
                <li><Icon name="tick" size={18} stroke={2.4} />{p.mobile}</li>
                {plan.marketplace ? (
                  <li><Icon name="tick" size={18} stroke={2.4} />{p.onMarket}</li>
                ) : (
                  <li className="off"><Icon name="close" size={18} stroke={2.4} />{p.offMarket}</li>
                )}
              </ul>

              <a
                className={`btn ${plan.featured ? 'primary' : 'dark'} block`}
                href={LINKS.signup}
                onClick={() => {
                  track('pricing_plan_cta', { plan: plan.id, billing: yearly ? 'yearly' : 'monthly' })
                  track('signup_click', { location: 'pricing', plan: plan.id })
                }}
              >
                {free ? p.ctaFree : p.cta}
              </a>
            </Reveal>
          )
        })}
      </div>
      <p className="limit-note">{p.limitNote}</p>
    </section>
  )
}
