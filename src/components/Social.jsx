import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { reviewSites, testimonials, countries, faqs, blogs } from '../data'
import { Button, Reveal, SectionHead, Sparkles, Tag, img } from './ui'
import Accordion from './Accordion'

export function WhyChoose() {
  return (
    <section className="why">
      <div className="container">
        <SectionHead tag="Why Choose Us">Why Users Choose Us?</SectionHead>
        <div className="why__grid">
          {reviewSites.map((r, i) => (
            <Reveal key={r} delay={i * 0.12} className="why__card">
              <img src={img(r)} alt="5 star rating" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const Star = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
  </svg>
)

export function Testimonials() {
  const [active, setActive] = useState(1)
  const paused = useRef(false)

  // auto play, pauses while hovering the cards
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  const progress = (active / (testimonials.length - 1)) * 100

  return (
    <section className="testimonials">
      <div className="container">
        <SectionHead
          tag="Testimonial"
          text="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients."
        >
          Client feedback on our
          <br />
          <span className="text-orange">Cheap SMM Panel Services</span>
        </SectionHead>
      </div>

      <div
        className="t-viewport"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        <motion.div
          className="t-track"
          animate={{ x: `calc(50vw - var(--card-w) / 2 - ${active} * (var(--card-w) + 30px))` }}
          transition={{ type: 'spring', stiffness: 90, damping: 20 }}
        >
          {testimonials.map((t, i) => (
            <article key={i} className={`t-card ${i === active ? 'is-active' : ''}`} onClick={() => setActive(i)}>
              <div className="t-card__box">
                <div className="t-card__stars">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} />
                  ))}
                </div>
                <p>{t.text}</p>
              </div>
              <div className="t-card__author">
                <img src={img(t.avatar)} alt={t.name} />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      <div className="container">
        <div className="t-progress">
          <motion.div className="t-progress__fill" animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} />
          {testimonials.map((_, i) => (
            <button
              key={i}
              className="t-progress__tick"
              style={{ left: `${(i / (testimonials.length - 1)) * 100}%` }}
              onClick={() => setActive(i)}
              aria-label={`Show review ${i + 1}`}
            />
          ))}
          <motion.span className="t-progress__knob" animate={{ left: `${progress}%` }} transition={{ duration: 0.6 }} />
        </div>
      </div>
    </section>
  )
}

export function Countries() {
  return (
    <section className="countries">
      <div className="container">
        <SectionHead
          tag="SMM Panel Provider"
          text="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions"
        >
          Best SMM Panel Provider <span className="text-orange">By Countries</span>
        </SectionHead>

        <div className="timeline">
          <motion.span
            className="timeline__line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          {countries.map((c, i) => (
            <div key={c.title} className={`timeline__row ${i % 2 ? 'right' : 'left'}`}>
              <span className="timeline__dot" />
              <Reveal className="country-card" y={30}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal className="countries__bottom">
          <p>
            These providers excel in their respective countries by offering tailored solutions, understanding local
            dynamics, and delivering results that meet the unique needs of businesses and individuals in the{' '}
            <span className="text-orange">UK, USA, India, and Bangladesh.</span>
          </p>
          <div className="flags">
            {['usa', 'india', 'bd', 'uk'].map((f) => (
              <img key={f} src={img(`flag-${f}.png`)} alt={`${f} flag`} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="faq">
      <div className="faq__bg" style={{ backgroundImage: `url(${img('faq-bg.jpg')})` }} />
      <div className="container faq__inner">
        <Reveal className="faq__left">
          <Sparkles />
          <Tag>Frequently Asked Question</Tag>
          <h2 className="section-title">
            <span className="text-orange">Most Asked Questions</span>
            <br />
            On Our SMM Panel
          </h2>
          <p className="section-text">See our replies to some of the most asked questions about SMM panels.</p>
          <Button arrow>Contact Us</Button>
        </Reveal>
        <Reveal delay={0.15}>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}

const ArrowUpRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M17 7 7 17M8 7h9v9" />
  </svg>
)

export function Blogs() {
  return (
    <section className="blogs">
      <div className="container">
        <SectionHead
          tag="Our Blogs"
          text="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
        >
          Recently Posted <span className="text-orange">Blog</span>
        </SectionHead>
        <div className="blog-grid">
          {blogs.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.12} as="article" className="blog-card">
              <a href="#" className="blog-card__img">
                <img src={img(b.img)} alt="" />
                <span className="badge">{b.tag}</span>
              </a>
              <span className="blog-card__date">{b.date}</span>
              <h3>
                <a href="#">{b.title}</a>
              </h3>
              <p>{b.text}</p>
              <a href="#" className="read-more">
                Read More <ArrowUpRight />
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="center">
          <Button arrow className="btn-glow">View Our All Blog Post</Button>
        </Reveal>
      </div>
    </section>
  )
}

export function Payments() {
  return (
    <section className="payments">
      <div className="container">
        <Reveal className="pay-box">
          <img className="pay-box__tab" src={img('paystation-tab.png')} alt="Verified by Pay Station" />
          <div className="pay-grid pay-grid--8">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="pay-card">
                <img src={img(`ps-card-${i + 1}.png`)} alt="" />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="pay-box pay-box--eps">
          <img className="pay-box__tab pay-box__tab--eps" src={img('eps-tab.png')} alt="Pay with EPS" />
          <div className="pay-grid pay-grid--7">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className="pay-card">
                <img src={img(`eps-card-${i + 1}.png`)} alt="" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

