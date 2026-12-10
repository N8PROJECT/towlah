import Image from 'next/image';
import { BatteryCharging, CarFront, Check, Clock, KeyRound, MessageCircle, Phone, Star, Truck, Trophy, Wrench, Zap } from 'lucide-react';
import { Header, Reveal } from './motion';
import { android, award, directory, google, ios, name, navigation, phone, reviewsUrl, tel, whatsapp } from './business';

const services = [
  ['car-towing', Truck, 'Car Towing', 'Arrange a tow when your car breaks down or cannot be driven safely.'],
  ['vehicle-recovery', CarFront, 'Accident & Vehicle Recovery', 'Get help recovering accident-damaged and immobilised vehicles.'],
  ['jump-start', Zap, 'Battery Jump Start', 'Request on-site help if a flat battery leaves your car unable to start.'],
  ['battery-replacement', BatteryCharging, 'Battery Replacement', 'Arrange on-site replacement for a failed car battery.'],
  ['tyre-assistance', Wrench, 'Tyre Assistance', 'Get help with a flat tyre, puncture patching or tyre replacement.'],
  ['lockout-assistance', KeyRound, 'Car Lockout Assistance', 'Call for help when you are locked out of your car.'],
];

const checklist = [
  'Available 24 hours a day, 7 days a week',
  'Breakdown towing and accident recovery',
  'On-site jump starts and battery replacement',
  'Tyre changes and puncture patching',
  'Call or WhatsApp to arrange assistance',
];

const benefits = [
  [Clock, 'Around-the-Clock Assistance', 'Reach the towing team day or night for urgent roadside help.'],
  [Trophy, 'Sgcarmart Star Merchant 2024', 'Recognised in the Car Towing & Roadside Assistance category.'],
  [MessageCircle, 'Direct Contact', 'Share your location and vehicle details by phone or WhatsApp.'],
];

const gallery = [
  ['recovery', 'Off-Site Vehicle Recovery', 'A tipper truck being prepared for recovery.', 'Recovery'],
  ['award', 'Star Merchant Awards', 'Guests at the Sgcarmart awards event.', 'Events'],
  ['trophy', 'Recognition for Tow Lah', 'The award displayed in its presentation case.', 'Awards'],
];

const feedback = [
  ['Sridharan Elijah', 'Praised the team for reaching him during a breakdown in heavy rain in Changi and found the pricing affordable.'],
  ['Lionel Yeong', 'Highlighted the quick response and professional service.'],
  ['Archer Lee', 'Appreciated the driver’s patience, assistance with the tow and reasonable pricing.'],
];

function Brand() {
  return <><Image src="/assets/logo.webp" alt="" width={42} height={42} unoptimized /><span><span className="accent">Tow Lah</span> SG Recovery</span></>;
}

function Call({ children = 'Call Now', variant = '' }) {
  return <a className={`button ${variant}`} href={tel}>{children}</a>;
}

function Heading({ children }) {
  return <Reveal><h2 className="section-heading">{children}</h2></Reveal>;
}

export default function Home() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    name, telephone: '+6588128959', areaServed: { '@type': 'Country', name: 'Singapore' },
    openingHours: 'Mo-Su 00:00-23:59', sameAs: [directory, google],
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header brand={<Brand />} />
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <Image className="background-media hero-photo" src="/assets/hero.webp" alt="" fill unoptimized preload />
        <Reveal hero className="container hero-inner">
          <p className="eyebrow">24/7 Emergency Roadside Assistance</p>
          <h1 id="hero-title">Car Towing &amp; Roadside Assistance in Singapore</h1>
          <p>Breakdown, flat tyre or dead battery? Call Tow Lah any time to arrange help.</p>
          <div className="flex flex-wrap gap-3"><Call /><a className="button button-outline" href={whatsapp}>WhatsApp</a></div>
        </Reveal>
      </section>

      <section className="section" id="about">
        <Reveal className="container split">
          <figure className="cutout about-media">
            <Image src="/assets/recovery.webp" alt="Tow Lah recovery equipment beside a Mitsubishi Fuso tipper truck" width={680} height={339} unoptimized />
          </figure>
          <div>
            <p className="eyebrow">Welcome to</p>
            <h2 className="split-heading"><span className="accent">Tow Lah</span> SG Recovery</h2>
            <p className="supporting">We provide 24/7 towing and roadside assistance in Singapore for breakdowns, accidents, battery problems and flat tyres.</p>
            <ul className="checklist">{checklist.map(item => <li key={item}><span><Check className="icon" aria-hidden="true" /></span>{item}</li>)}</ul>
          </div>
        </Reveal>
      </section>

      <section className="section soft" id="services">
        <div className="container">
          <Heading>Our Services</Heading>
          <div className="card-grid">
            {services.map(([id, Icon, title, description], index) =>
              <Reveal key={id} className="h-full"><article id={id} className="service-card h-full">
                <span className="service-number" aria-hidden="true">{index + 1}</span>
                <Icon className="icon" aria-hidden="true" /><h3>{title}</h3><p>{description}</p>
              </article></Reveal>
            )}
          </div>
        </div>
      </section>

      <section className="emergency">
        <Image className="background-media" src="/assets/hero.webp" alt="" fill unoptimized />
        <Reveal className="container">
          <h2>Need an Emergency Tow?</h2>
          <p>Call our 24-hour hotline for towing and roadside assistance in Singapore.</p>
          <Call variant="button-inverse">Call {phone}</Call>
        </Reveal>
      </section>

      <section className="section soft why" id="why-us">
        <div className="container split">
          <Reveal className="why-content">
            <p className="eyebrow">On the Road With Tow Lah</p>
            <h2 className="split-heading">Why Choose <span className="accent">Us?</span></h2>
            <div className="benefits">
              {benefits.map(([Icon, title, description]) =>
                <article className="benefit-card" key={title}><Icon className="icon" aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></article>
              )}
            </div>
          </Reveal>
          <Reveal className="why-media">
            <figure className="cutout">
              <Image src="/assets/technician.webp" alt="" width={658} height={720} unoptimized />
              <figcaption>Illustrative image</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="container">
          <Heading>Tow Lah Gallery</Heading>
          <div className="card-grid">
            {gallery.map(([src, title, alt, category]) =>
              <Reveal key={src}><article className="gallery-card">
                <div className={`gallery-image ${src === 'recovery' ? '' : 'gallery-detail'}`}>
                  <Image src={`/assets/${src}.webp`} alt={alt} fill unoptimized />
                </div>
                <p className="gallery-category">{category}</p>
                <h3>{title}</h3>
              </article></Reveal>
            )}
          </div>
          <Reveal className="section-action"><a className="button" href={award}>See the Star Merchant Awards</a></Reveal>
        </div>
      </section>

      <section className="section muted" id="reviews">
        <div className="container">
          <Heading>Customer Feedback</Heading>
          <p className="rating flex items-center justify-center gap-2"><Star size={18} aria-hidden="true" /> 5.0 from 18 reviews on Sgcarmart</p>
          <div className="card-grid">
            {feedback.map(([author, summary]) =>
              <Reveal key={author}><figure className="feedback">
                <div className="feedback-panel"><MessageCircle className="icon" aria-hidden="true" /><p>{summary}</p></div>
                <figcaption><span className="avatar" aria-hidden="true">{author.split(' ').map(part => part[0]).join('')}</span><strong>{author}</strong></figcaption>
              </figure></Reveal>
            )}
          </div>
          <Reveal className="section-action"><a className="button" href={reviewsUrl}>Read All Reviews</a></Reveal>
        </div>
      </section>
    </main>

    <aside className="contact-strip" aria-label="Emergency towing hotline">
      <Reveal className="container"><p>Have a Towing Emergency?</p><Truck className="icon" aria-hidden="true" /><a href={tel}>Call us: {phone}</a></Reveal>
    </aside>
    <footer id="contact">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#home"><Brand /></a>
          <p>24/7 towing, vehicle recovery and roadside assistance in Singapore.</p>
          <a className="footer-phone" href={tel}><Phone className="icon" aria-hidden="true" />{phone}</a>
          <ul><li><a href={google}>Google Business Profile</a></li><li><a href={directory}>Sgcarmart Profile</a></li></ul>
        </div>
        <div><h2>Quick Links</h2><ul>{navigation.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></div>
        <div>
          <h2>Contact &amp; Quotes</h2>
          <p>Send your location, vehicle details and what happened so the team can confirm availability and pricing.</p>
          <a className="button" href={whatsapp}>WhatsApp Us</a>
          <ul><li><a href={android}>Tow Lah on Google Play</a></li><li><a href={ios}>Tow Lah on the App Store</a></li></ul>
        </div>
        <div><h2>Customer Services</h2><ul>{services.map(([id, , title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ul></div>
      </div>
      <div className="footer-bottom"><div className="container"><small>© {new Date().getFullYear()} {name}</small></div></div>
    </footer>
    <aside className="mobile-contact" aria-label="Quick towing actions"><Call /><a className="button button-light" href={whatsapp}>WhatsApp</a></aside>
  </>;
}
