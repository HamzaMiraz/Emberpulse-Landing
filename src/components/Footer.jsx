import { motion } from 'framer-motion'
import { footerColumns, socials } from '../data'
import { Reveal, img } from './ui'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bg" style={{ backgroundImage: `url(${img('footer-bg.jpg')})` }} />
      <div className="container footer__inner">
        <Reveal className="footer__top">
          <div className="footer__brand">
            <img src={img('footer-logo.svg')} alt="Inforisen" className="footer__logo" />
            <p>
              We are the World's best and cheapest wholesale SMM Panel services provider. All of our panels are
              cost-effective and genuine, with no bots or fake content.
            </p>
          </div>
          <div className="footer__social">
            <h4>Follow Us On Social Media</h4>
            <div className="footer__icons">
              {socials.map((s) => (
                <a key={s} href="#" aria-label={s}>
                  <img src={img(`social-${s}.png`)} alt="" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="footer__cols">
          <Reveal className="footer__col footer__col--address">
            <h4>Address</h4>
            <p>Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh</p>
            <h4>Email</h4>
            <a href="mailto:info@dummy.com">info@dummy.com</a>
          </Reveal>
          {footerColumns.map((col, i) => (
            <Reveal key={col.title} delay={0.08 * (i + 1)} className="footer__col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#">{l}</a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="footer__copy">
          <p>© Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)</p>
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>

      <div className="footer__big">
        <motion.div
          className="footer__big-logo"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={img('footer-big-logo.svg')} alt="" aria-hidden="true" />
        </motion.div>
        <div className="footer__glass">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
    </footer>
  )
}
