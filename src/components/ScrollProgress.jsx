import { motion, useScroll, useSpring } from 'framer-motion'

// thin orange bar on top of the page showing how far you scrolled
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}
