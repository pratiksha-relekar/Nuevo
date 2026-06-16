import { Check } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import './About.css'

const whatWeDo = [
  {
    title: 'Laptops & MacBooks',
    description: 'For business, education, development, design, and remote work.',
  },
  {
    title: 'Desktops & Workstations',
    description: 'Ideal for offices, editing, design, and high-performance tasks.',
  },
  {
    title: 'Printers & Scanners',
    description: 'Laser, inkjet, and multi-function devices for office and event needs.',
  },
  {
    title: 'Projectors & Display Solutions',
    description: 'Perfect for meetings, training sessions, conferences, and exhibitions.',
  },
]

const whoWeServe = [
  'Startups & growing businesses',
  'Corporates & enterprises',
  'Training institutes & educational centers',
  'Event & exhibition organizers',
  'Remote workers & freelancers',
  'Students & professionals',
  'Production houses & creative teams',
]

const ourApproach = [
  {
    number: 1,
    title: 'Convenience',
    description:
      'From browsing to booking, KYC, payment, and delivery — everything is designed to be smooth and digital-first.',
  },
  {
    number: 2,
    title: 'Reliability',
    description:
      'We understand that our devices often power important work. That\'s why we ensure quality checks, quick replacements, and support when needed.',
  },
  {
    number: 3,
    title: 'Flexibility',
    description:
      'Customers can choose durations that match their needs — daily, monthly, or long-term rentals. Upgrades and extensions are always possible.',
  },
]

const whyBusinessTrust = [
  'Pan-India metro city coverage',
  'Transparent and fair pricing',
  'Quick online KYC process',
  'Doorstep delivery & setup',
  'Maintenance and replacement support',
  'GST invoices for businesses',
  'Flexible rental durations',
  'Dedicated customer assistance',
  'Bulk & corporate solutions',
]

const ourValues = [
  {
    title: 'Customer First',
    description: 'Every decision we make starts with customer benefit.',
  },
  {
    title: 'Transparency',
    description: 'Clear pricing, clear terms, no hidden surprises.',
  },
  {
    title: 'Quality',
    description: 'Devices and service standards we are proud to deliver.',
  },
  {
    title: 'Innovation',
    description: 'We continuously improve our processes and technology.',
  },
  {
    title: 'Responsibility',
    description:
      'We support sustainable usage by promoting shared and rental-based technology access.',
  },
]

export default function About() {
  return (
    <div className="about-page">
      <Header
        selectedCity="Pune"
        onCityChange={() => {}}
        searchQuery=""
        onSearchChange={() => {}}
        onLoginClick={() => {}}
      />

      <section className="about-hero">
        <div className="about-hero-inner">
          <h1>About Nuevo Rental</h1>
          <p className="about-tagline">
            Powering Work, Ideas &amp; Growth — One Device at a Time
          </p>
        </div>
      </section>

      <main className="about-content">
        <div className="about-inner">
          <section className="about-intro">
            <p>
              Nuevo Rental is a trusted electronics and IT equipment rental service built for
              today&apos;s fast-changing world. We provide laptops, desktops, printers,
              projectors, and a wide range of technology solutions on flexible rental plans
              across India&apos;s major metro cities.
            </p>
            <p>
              We help businesses and individuals access technology affordably without
              ownership burden. Our focus is reliability, transparency, and customer
              satisfaction.
            </p>
            <p>
              In a time where technology evolves rapidly and businesses must stay agile,
              owning devices is not always the smartest option. Nuevo Rental was created to
              offer a better alternative — access to the latest technology without the burden
              of ownership, high upfront costs, or maintenance worries.
            </p>
            <p className="about-closing">
              We believe technology should enable progress, not slow it down.
            </p>
          </section>

          <section className="about-story">
            <h2>Our Story</h2>
            <p className="story-lead">
              Nuevo Rental was founded with a simple observation:
            </p>
            <p>
              Businesses and individuals often need high-quality devices, but not always
              permanently. Startups scale up and down. Events need temporary setups.
              Professionals work remotely. Students need short-term access to powerful systems.
            </p>
            <p>
              Buying equipment for short-term or changing needs often leads to unnecessary
              expenses and underutilized assets.
            </p>
            <p>
              Nuevo Rental was born to solve this gap — by creating a reliable, transparent,
              and professional rental ecosystem for electronics and IT equipment.
            </p>
            <p className="about-closing">
              Today, we proudly serve startups, corporates, institutions, event organizers,
              and individuals who rely on us for dependable technology solutions.
            </p>
          </section>

          <section className="about-what-we-do">
            <h2>What We Do</h2>
            <p className="what-we-do-intro">
              We provide ready-to-use, professionally tested, and business-grade devices
              for rent, including:
            </p>
            <ul className="what-we-do-list">
              {whatWeDo.map((item) => (
                <li key={item.title} className="what-we-do-item">
                  <span className="what-we-do-check" aria-hidden="true">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="about-who-we-serve">
            <h2>Who We Serve</h2>
            <p className="who-we-serve-intro">
              Nuevo Rental supports a wide range of customers:
            </p>
            <ul className="who-we-serve-list">
              {whoWeServe.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="about-closing">
              Whether it is one device or hundreds, short-term or long-term, we provide
              scalable solutions.
            </p>
          </section>

          <section className="about-approach">
            <h2>Our Approach</h2>
            <p className="approach-intro">We focus on three pillars:</p>
            <div className="approach-grid">
              {ourApproach.map((pillar) => (
                <article key={pillar.number} className="approach-card">
                  <span className="approach-number">{pillar.number}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-trust">
            <h2>Why Businesses Trust Nuevo Rental</h2>
            <ul className="trust-list">
              {whyBusinessTrust.map((item) => (
                <li key={item} className="trust-item">
                  <span className="trust-check" aria-hidden="true">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="about-closing">
              We aim to build long-term relationships, not just short-term rentals.
            </p>
          </section>

          <section className="about-mission">
            <h2>Our Mission</h2>
            <p>
              To make technology accessible, affordable, and flexible for everyone — from
              individuals to large organizations — through smart rental solutions.
            </p>
          </section>

          <section className="about-vision">
            <h2>Our Vision</h2>
            <p>
              To become India&apos;s most trusted and preferred electronics rental platform,
              known for service quality, reliability, and customer-first solutions.
            </p>
          </section>

          <section className="about-values">
            <h2>Our Values</h2>
            <div className="values-grid">
              {ourValues.map((value) => (
                <article key={value.title} className="value-card">
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-looking-ahead">
            <h2>Looking Ahead</h2>
            <p>
              As work styles evolve and digital needs grow, Nuevo Rental is committed to
              expanding its reach, improving service speed, and offering smarter rental
              solutions.
            </p>
            <p className="about-closing">
              We are building not just a rental platform, but a dependable technology
              partner for our customers.
            </p>
          </section>

          <section className="about-promise">
            <h2>Our Promise</h2>
            <p>At Nuevo Rental, we don&apos;t just rent devices.</p>
            <p>We support ambitions, projects, businesses, and dreams.</p>
            <p>
              When you rent from us, you get more than equipment — you get reliability,
              support, and peace of mind.
            </p>
            <p className="about-closing">
              To be India&apos;s most trusted electronics rental platform.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  )
}
