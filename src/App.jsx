import Header from './components/Header'
import Hero from './components/Hero'
import { Services, Steps, PaymentMethods } from './components/Services'
import { KeyFeatures, Story, Advantages, WhoBenefits, Affiliate } from './components/Features'
import { WhyChoose, Testimonials, Countries, Faq, Blogs, Payments } from './components/Social'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Services />
        <Steps />
        <PaymentMethods />
        <KeyFeatures />
        <Story />
        <Advantages />
        <WhoBenefits />
        <Affiliate />
        <WhyChoose />
        <Testimonials />
        <Countries />
        <Faq />
        <Blogs />
        <Payments />
      </main>
      <Footer />
    </>
  )
}
