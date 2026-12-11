// All the static content for the landing page lives here,
// so the section components stay focused on layout.

export const navLinks = ['Home', 'Service', 'API', 'About Us', 'Contact Us', 'Blog']

export const stats = [
  { label: 'Total Active Users', value: 13485, icon: 'counter-icon-1.svg' },
  { label: 'Total Services', value: 4298, icon: 'counter-icon-2.svg' },
  { label: 'Total Users', value: 13590, icon: 'counter-icon-3.svg' },
  { label: 'Total Orders', value: 1390199, icon: 'counter-icon-4.svg' },
  { label: 'Total Completed Orders', value: 1109869, icon: 'counter-icon-5.svg' },
  { label: 'Total Ticket', value: 10561, icon: 'counter-icon-6.svg' },
]

export const platforms = [
  { id: 'facebook', name: 'Facebook' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'youtube', name: 'YouTube' },
  { id: 'linkedin', name: 'LinkedIn' },
  { id: 'x', name: 'X (Twitter)' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'telegram', name: 'Telegram' },
  { id: 'spotify', name: 'Spotify' },
  { id: 'soundcloud', name: 'Sound Cloud' },
  { id: 'threads', name: 'Threads' },
  { id: 'discord', name: 'Discord' },
  { id: 'traffic', name: 'Traffic' },
  { id: 'shopee', name: 'Shopee' },
]

// Only the Facebook copy is in the design, the rest follow the same pattern
export function platformCopy(name) {
  if (name === 'Facebook') {
    return "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts."
  }
  return `Grow on ${name} with followers, likes, views and engagement that start within minutes. Our ${name} SMM panel services are built for resellers, creators and brands who want real results at wholesale prices, without risking the safety of their accounts.`
}

export const steps = [
  {
    num: 'I',
    title: 'Sign Up',
    text: 'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    cta: 'Sign Up Now',
    primary: true,
  },
  {
    num: 'II',
    title: 'Add Funds',
    text: 'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    cta: 'Check Payment Methods',
  },
  {
    num: 'III',
    title: 'Browse Our Services',
    text: '4,562+ services across 12 platforms — find the right service for your campaign.',
    cta: 'Check Our Service',
  },
  {
    num: 'IV',
    title: 'Place Your Order',
    text: 'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    cta: 'Sign Up Now',
  },
  {
    num: 'V',
    title: 'Get Result',
    text: 'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    cta: 'Sign Up Now',
  },
]

// positions are in % of the orbit box, taken from the figma layout
export const orbitLogos = [
  { name: 'amex', x: 22, y: 19 },
  { name: 'mastercard', x: 76, y: 19 },
  { name: 'nexus', x: 47, y: 37 },
  { name: 'bkash', x: 31, y: 58 },
  { name: 'nagad', x: 65, y: 58 },
  { name: 'visa', x: 9, y: 70 },
  { name: 'upay', x: 88, y: 70 },
  { name: 'unionpay', x: 47, y: 84 },
]

export const features = [
  {
    title: 'API Integration',
    icon: 'feature-icon-1.png',
    text: 'Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.',
  },
  {
    title: 'Mass Order',
    icon: 'feature-icon-2.png',
    text: 'Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.',
  },
  {
    title: 'Drip Feed System',
    icon: 'feature-icon-3.png',
    text: 'Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.',
  },
  {
    title: 'Refill Guarantee',
    icon: 'power-icon-9.png',
    text: 'Most services come with a refill window. If your numbers drop during that period, request a refill from the order page in one click and we top it back up at no extra cost. No tickets, no back and forth, no waiting.',
  },
  {
    title: 'Live Order Tracking',
    icon: 'power-icon-6.png',
    text: 'Every order shows its live status, start count and remaining quantity right in your dashboard. You always know exactly where your campaign stands, from the moment it starts to the moment it completes.',
  },
]

export const advantages = [
  {
    title: 'High-Quality Engagements',
    text: 'Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.',
  },
  {
    title: 'Wide Range of Services',
    text: 'From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.',
  },
  {
    title: 'User-Friendly Dashboard',
    text: 'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance',
  },
  {
    title: 'Cost-Effective SMM Services (From $0.01)',
    text: 'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.',
  },
  {
    title: '10+ methods Payment Systems',
    text: 'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.',
  },
  {
    title: 'Orders start in 1 minute',
    text: 'Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.',
  },
  {
    title: 'Avg response under 5 minutes (24/7 Support)',
    text: 'Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.',
  },
  {
    title: 'Refund Opportunity',
    text: 'Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.',
  },
  {
    title: 'Country-Specific Services',
    text: 'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.',
  },
]

export const audiences = [
  {
    title: 'Digital Marketing Agencies',
    text: 'Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.',
  },
  {
    title: 'E-commerce & Local Businesses',
    text: 'Social proof sells. Followers, reviews and engagement on your business pages help new customers trust you before they buy. Boost your store and local pages at a fraction of the cost of paid ads, and keep your budget for the products.',
  },
  {
    title: 'Influencers & Content Creators',
    text: 'The algorithm rewards momentum. Give new posts, reels and videos the early push they need to reach the explore page, and let organic reach do the rest. Drip feed keeps the growth looking natural.',
  },
  {
    title: 'Musicians & Artists',
    text: 'Get your tracks heard on Spotify, SoundCloud and YouTube. Plays, followers and saves help your releases land on more playlists and in front of new listeners.',
  },
  {
    title: 'Startups & New Brands',
    text: 'Launching from zero is hard. Build a credible presence across every platform on day one, so your first real visitors see an active, trusted brand instead of an empty page.',
  },
  {
    title: 'Non-Profits & Event Organisers',
    text: 'Spread the word about your cause or event to a bigger audience. Affordable engagement helps your announcements, fundraisers and ticket sales reach more people quickly.',
  },
]

export const reviewSites = ['review-card-1.png', 'review-card-2.png', 'review-card-3.png']

const reviewText =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!"

export const testimonials = [
  { name: 'Emily', role: 'Social Media Influencer', avatar: 'avatar-1.png', text: reviewText },
  { name: 'Zin Min Khant', role: 'Business Owner', avatar: 'avatar-2.png', text: reviewText },
  { name: 'Emily', role: 'Social Media Influencer', avatar: 'avatar-3.png', text: reviewText },
  { name: 'Zin Min Khant', role: 'Business Owner', avatar: 'avatar-4.png', text: reviewText },
  { name: 'Emily', role: 'Social Media Influencer', avatar: 'avatar-1.png', text: reviewText },
  { name: 'Zin Min Khant', role: 'Business Owner', avatar: 'avatar-2.png', text: reviewText },
]

export const countries = [
  {
    title: 'Best SMM Panel in the USA',
    text: 'YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.',
  },
  {
    title: 'Best SMM Panel in India',
    text: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    title: 'Best SMM Panel in Bangladesh',
    text: 'bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.',
  },
  {
    title: 'Best SMM Panel in the UK',
    text: 'Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.',
  },
]

export const faqs = [
  {
    q: 'What is an SMM panel?',
    a: 'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.',
  },
  {
    q: 'Is my account safe? Do you need my password?',
    a: 'Yes, it is safe. We never ask for your password or any login details. All we need is the public link to your profile, post or video. Your account stays fully in your control the whole time.',
  },
  {
    q: 'How fast does delivery start?',
    a: 'Most orders start within 1 minute of placement. Every service lists its own start time and speed on the service page, so you know what to expect before you order.',
  },
  {
    q: 'Do you offer refills?',
    a: 'Yes. Services marked with refill come with a refill window. If your count drops during that period, request a refill from your orders page and it gets topped up for free.',
  },
  {
    q: 'Can I get a refund?',
    a: 'If an order fails, delivers partially or runs into a payment issue, you are eligible for a refund. The amount is credited back to your panel balance within 12 hours.',
  },
  {
    q: 'What is drip feed delivery?',
    a: 'Drip feed splits a large order into smaller runs delivered over time. It makes growth look natural and avoids sudden spikes that platforms might flag.',
  },
  {
    q: 'What is the minimum order?',
    a: 'Most services start at a minimum of 100 units, with prices starting from $0.01. You can test any service on a small budget before scaling up.',
  },
]

export const blogs = [
  {
    img: 'blog-1.png',
    tag: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'What is SMM Panel? Why SMM Panels are important in 2024?',
    text: "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
  },
  {
    img: 'blog-2.png',
    tag: 'Marketing',
    date: 'Sunday, 08 Mar 2026',
    title: 'Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from',
    text: 'Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...',
  },
  {
    img: 'blog-3.png',
    tag: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh',
    text: 'Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...',
  },
]

export const footerColumns = [
  { title: 'Quick Links', links: ['Home', 'Services', 'Sign Up'] },
  { title: 'Help', links: ['API', 'Payment Method', 'Blog', 'Tutorial Video'] },
  {
    title: 'Our Services',
    links: [
      'Facebook SMM Panel',
      'Youtube SMM Channel',
      'TikTok SMM Channel',
      'X(Twitter) SMM Channel',
      'Telegram SMM Channel',
      'Spotify SMM Channel',
    ],
  },
  {
    title: 'Service Area',
    links: [
      'SMM Panel BD',
      'SMM Panel UK',
      'SMM Panel India',
      'SMM Panel Indonesia',
      'SMM Panel Thailand',
      'SMM Panel Pakistan',
    ],
  },
]

export const socials = ['facebook', 'instagram', 'linkedin', 'x', 'tiktok', 'telegram']
