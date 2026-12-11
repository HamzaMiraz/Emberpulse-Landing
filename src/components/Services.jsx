import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { platforms, platformCopy, steps, orbitLogos } from '../data'
import { Button, Reveal, SectionHead, img } from './ui'

export function Services() {
  const [active, setActive] = useState(platforms[0])

  return (
    <section className="services">
      <div className="container">
        <div className="services__line" />
        <SectionHead
          tag="SMM Panel Services"
          text="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
        >
          Our Affordable <span className="text-orange">SMM Panel Services</span> for Your Brand Success
        </SectionHead>

        <Reveal className="platform-tabs" y={20}>
          {platforms.map((p) => (
            <button
              key={p.id}
              className={`platform-tab ${active.id === p.id ? 'is-active' : ''}`}
              onClick={() => setActive(p)}
            >
              <img src={img(`tab-${p.id}.png`)} alt="" onError={(e) => (e.currentTarget.style.display = 'none')} />
              {p.name}
            </button>
          ))}
        </Reveal>

        <Reveal className="service-card">
          <div className="service-card__img">
            <img src={img('services-illustration.png')} alt="Woman with laptop surrounded by social media icons" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="service-card__text"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <h3>Best SMM Panel for {active.name}</h3>
              <p>{platformCopy(active.name)}</p>
              <Button arrow>Our {active.name} Service</Button>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <Reveal className="center">
          <Button arrow className="btn-glow">View More Services &amp; Prices</Button>
        </Reveal>
        <div className="services__line services__line--bottom" />
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="steps">
      <div className="container">
        <SectionHead tag="How does SMM Panel Work?">
          Want To Start Placing Orders On Our Panel?
          <br />
          <span className="text-orange">Follow These Easy Steps.</span>
        </SectionHead>

        <div className="steps__body">
          <img className="steps__map" src={img('world-map.png')} alt="" aria-hidden="true" />
          <div className="steps__grid">
            {steps.map((s, i) => (
              <Reveal key={s.num} delay={(i % 2) * 0.12} className="step-card">
                <span className="step-card__num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Button variant={s.primary ? 'primary' : 'outline'} icon={s.primary ? 'lock' : null}>
                  {s.cta}
                </Button>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="center">
          <Button arrow className="btn-glow">Get Started</Button>
        </Reveal>
      </div>
    </section>
  )
}

export function PaymentMethods() {
  return (
    <section className="pay-methods">
      <div className="container">
        <SectionHead
          tag="Payment Methods"
          text="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways."
        >
          <span className="text-orange">10+ Payment Methods Available</span>
          <br />
          For International User and Local Users
        </SectionHead>
        <Reveal className="center">
          <Button arrow className="btn-glow">Create An Account</Button>
        </Reveal>

        <div className="orbit">
          <img className="orbit__rings" src={img('payment-orbit.svg')} alt="" aria-hidden="true" />
          {orbitLogos.map((l, i) => (
            <motion.div
              key={l.name}
              className="orbit__logo"
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, type: 'spring', stiffness: 160, damping: 14 }}
            >
              <div className="orbit__float" style={{ animationDelay: `${i * -0.7}s` }}>
                <img src={img(`pm-${l.name}.png`)} alt={l.name} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
