import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { stats } from '../data'
import { Button, Reveal, Tag, img } from './ui'

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame
    const start = performance.now()
    const duration = 1800
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(value * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  // the design uses the Indian grouping (13,90,199)
  return <span ref={ref}>{n.toLocaleString('en-IN')}</span>
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const imgY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <>
      <section className="hero" ref={ref}>
        <motion.img
          className="hero__bg"
          src={img('hero-bg.png')}
          alt=""
          style={{ y: bgY }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        />
        <div className="container hero__inner">
          <div className="hero__content">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Tag>World's #1 SMM PANEL</Tag>
            </motion.div>
            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            >
              World's Best and <br />
              <span className="text-orange">Cheapest SMM Panel</span> Services Provider
            </motion.h1>
            <motion.div
              className="hero__sub"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p>4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.</p>
              <p>Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
            </motion.div>
            <motion.div
              className="hero__btns"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              <Button icon="lock" className="btn-wide">Sign In</Button>
              <Button variant="outline">Create An Account</Button>
            </motion.div>
          </div>

          <motion.div
            className="hero__image"
            style={{ y: imgY }}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={img('hero-image.png')} alt="Smiling woman with growth chart and social media icons" />
          </motion.div>
        </div>
      </section>

      <section className="growth">
        <img className="growth__stars" src={img('growth-stars.png')} alt="" aria-hidden="true" />
        <div className="container growth__inner">
          <Reveal>
            <Tag>Global Leader in SMM</Tag>
            <h2 className="growth__title">#1 Global Growth Platform</h2>
            <p className="growth__lead">
              Join us today, and let's take your social media expertise to the next level!
            </p>
          </Reveal>
          <Reveal delay={0.15} className="growth__right">
            <p>
              We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators,
              agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually
              leaves room for profit.
            </p>
            <Button arrow className="btn-glow">Get In Touch</Button>
          </Reveal>
        </div>
      </section>

      <section className="counter">
        <img className="counter__bg" src={img('counter-bg.png')} alt="" aria-hidden="true" />
        <div className="container">
          <div className="counter__grid">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="stat-card">
                <img src={img(s.icon)} alt="" />
                <span className="stat-card__label">{s.label}</span>
                <strong className="stat-card__value">
                  <Counter value={s.value} />
                </strong>
              </Reveal>
            ))}
          </div>
          <Reveal className="center">
            <Button arrow className="btn-glow">Starting Prices</Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
