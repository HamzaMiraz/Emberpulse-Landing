import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { features, advantages, audiences } from '../data'
import { Button, Reveal, SectionHead, Sparkles, Tag, img } from './ui'
import Accordion from './Accordion'

function useCardsPerView() {
  const get = () => (window.innerWidth < 768 ? 1 : window.innerWidth < 1100 ? 2 : 3)
  const [n, setN] = useState(get)
  useEffect(() => {
    const onResize = () => setN(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return n
}

export function KeyFeatures() {
  const perView = useCardsPerView()
  const [index, setIndex] = useState(0)
  const max = Math.max(0, features.length - perView)
  const current = Math.min(index, max)

  return (
    <section className="features">
      <div className="container">
        <SectionHead
          tag="Key Features"
          text="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
        >
          Key Features of <span className="text-orange">Our SMM Panel</span>
        </SectionHead>

        <div className="slider">
          <motion.div
            className="slider__track"
            animate={{ x: `calc(-${current} * (100% + var(--gap)) / ${perView})` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            style={{ '--per': perView }}
          >
            {features.map((f) => (
              <article key={f.title} className="feature-card">
                <div className="feature-card__icon">
                  <img src={img(f.icon)} alt="" />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </motion.div>
        </div>

        <div className="slider__nav">
          <button onClick={() => setIndex(Math.max(0, current - 1))} disabled={current === 0} aria-label="Previous">
            ‹
          </button>
          <div className="slider__dots">
            {Array.from({ length: max + 1 }).map((_, i) => (
              <span key={i} className={i === current ? 'is-active' : ''} onClick={() => setIndex(i)} />
            ))}
          </div>
          <button onClick={() => setIndex(Math.min(max, current + 1))} disabled={current === max} aria-label="Next">
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export function Story() {
  return (
    <section className="story">
      <div className="container story__inner">
        <Reveal className="story__content">
          <Sparkles />
          <Tag>SMM Panel Services Provider</Tag>
          <h2 className="section-title">
            The Story Behind <span className="text-orange">Inforisen</span>
          </h2>
          <p>
            Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and
            poor refunds firsthand. So we built what the market was missing.
          </p>
          <p>
            Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including the USA,
            UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade
            License is publicly listed, and every transaction runs through verified payment gateways.
          </p>
          <p>We exist because resellers, creators, and businesses deserve a panel they can actually trust.</p>
          <Button icon="lock">Sign Up for Free</Button>
        </Reveal>
        <Reveal delay={0.2} className="story__visual">
          <div className="coin">
            <span className="coin__ring r1" />
            <span className="coin__ring r2" />
            <span className="coin__ring r3" />
            <img src={img('bitcoin.png')} alt="Bitcoin coin with orbit rings" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Advantages() {
  return (
    <section className="advantages">
      <div className="container">
        <SectionHead
          tag="The key Power"
          text="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
        >
          Advantages of Using <span className="text-orange">Our Top SMM Panels Services</span>
        </SectionHead>

        <div className="adv-grid">
          {advantages.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.1} className={`adv-card ${i % 2 ? 'adv-card--flip' : ''}`}>
              <div className="adv-card__icon">
                <img src={img(`power-icon-${i + 1}.png`)} alt="" />
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="center">
          <Button arrow className="btn-glow">Buy Now</Button>
        </Reveal>
      </div>
    </section>
  )
}

export function WhoBenefits() {
  return (
    <section className="benefit">
      <img className="benefit__bg" src={img('benefit-bg.png')} alt="" aria-hidden="true" />
      <div className="container benefit__inner">
        <Reveal className="benefit__left">
          <Sparkles />
          <Tag>Who can benefit</Tag>
          <h2 className="section-title">
            <span className="text-orange">Who Can Benefit</span> From Our SMM Services?
          </h2>
          <p className="section-text">
            From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media
            growth at a price that makes sense for their budget.
          </p>
          <Button arrow>Don't Wait</Button>
        </Reveal>
        <Reveal delay={0.15}>
          <Accordion items={audiences.map((a) => ({ q: a.title, a: a.text }))} />
        </Reveal>
      </div>
    </section>
  )
}

export function Affiliate() {
  return (
    <section className="affiliate">
      <img className="affiliate__bg" src={img('affiliate-bg.png')} alt="" aria-hidden="true" />
      <div className="container affiliate__inner">
        <Reveal className="story__content">
          <Sparkles />
          <Tag>Affiliate &amp; Child Panel</Tag>
          <h2 className="section-title">
            Want To Earn Money With <span className="text-orange">Affiliate &amp; Child Panel In Bangladesh?</span>
          </h2>
          <p>
            If you're interested in partnering with us and starting to earn through our Affiliate or Child Panel program,
            this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a
            super easy earning system — even if you have no technical skills.
          </p>
          <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
          <Button icon="lock">Sign Up for Free</Button>
        </Reveal>
        <Reveal delay={0.2} className="affiliate__visual">
          <img src={img('affiliate-image.png')} alt="Woman giving thumbs up next to a control panel and network icon" />
        </Reveal>
      </div>
    </section>
  )
}
