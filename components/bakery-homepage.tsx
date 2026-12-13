'use client'

import Image from 'next/image'
import Link from 'next/link'
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react'
import { bakeryProducts } from '@/lib/bakery-products'
import { CartLink, MobileWhatsAppLink } from '@/components/global-actions'
import PhysicalBookSpotlight from '@/components/book-spotlight'
import HomeFeaturedProducts from '@/components/home-featured-products'
import MenuPriceCards from '@/components/menu-price-cards'
import { galleryPhotos, teePortrait, teePortraitCloseup, ebookCovers } from '@/lib/product-gallery'
import {
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'

const whatsappUrl = 'https://wa.me/27678106965'
const bakingClassesMessage = "Hello Tee's Warm Delights! I am interested in joining your baking classes. Please let me know how I can join and get more information."
const bakingClassesWhatsAppUrl = `${whatsappUrl}?text=${encodeURIComponent(bakingClassesMessage)}`

const brandImages = {
  logo: '/images/tee-warm-delights-logo.png',
}

const biscuitPrices = {
  caption: 'Biscuits & snowballs',
  columns: ['Product', '3L Box', '6L Box', '10L Bucket', '20L Bucket'],
  rows: [
    ['Assorted biscuits (8 flavours)', 'R350', 'R650', 'R1,050', 'R1,950'],
    ['Jam tarts', 'R350', 'R650', 'R1,050', 'R1,900'],
    ['Milky shortbread', 'R300', 'R550', 'R900', 'R1,650'],
    ['Ginger biscuits', 'R300', 'R550', '—', '—'],
    ['Coconut oat crunchies', 'R350', 'R650', 'R1,000', 'R1,850'],
    ['Choc coconut creams', 'R450', 'R850', 'R1,350', 'R2,100'],
    ['Melting moments', 'R280', 'R500', 'R800', 'R1,500'],
    ["Tee's assorted choc creams", 'R500', 'R900', 'R1,400', 'R2,600'],
    ['Snowballs with cream', 'R280', 'R520', '—', '—'],
  ],
}

const muffinPrices = {
  caption: 'Muffin flavours',
  columns: ['Flavour', '3L Box', '5L Bucket', '10L Bucket', '20L Bucket'],
  rows: [
    ['Chocolate', 'R320', 'R500', 'R900', 'R1,650'],
    ['Lemon blueberry', 'R370', 'R580', 'R1,050', 'R1,950'],
    ['Red velvet', 'R350', 'R550', 'R1,000', 'R1,850'],
    ['Vanilla', 'R300', 'R470', 'R850', 'R1,600'],
  ],
}

const assortedMuffinPrices = {
  caption: 'Assorted muffins (3 flavours)',
  columns: ['Size', 'Price'],
  rows: [['6L Box', 'R650'], ['10L Bucket', 'R1,150'], ['20L Bucket', 'R2,100']],
}

const queenCakePrices = {
  caption: 'Queen cakes',
  columns: ['Size', 'Price'],
  rows: [['3L Box', 'R300'], ['6L Box', 'R550'], ['10L Bucket', 'R850'], ['20L Bucket', 'R1,600']],
}

const sconePrices = {
  caption: 'Scone flavours',
  columns: ['Flavour', '3L Box', '6L Box', '10L Bucket', '20L Bucket'],
  rows: [
    ['Coconut', 'R300', 'R480', 'R750', 'R1,400'],
    ['Apple cinnamon', 'R310', 'R500', 'R780', 'R1,450'],
    ['Lemon blueberry', 'R300', 'R480', 'R750', 'R1,400'],
    ['Lemon poppyseed', 'R290', 'R460', 'R720', 'R1,350'],
    ['Vanilla custard', 'R290', 'R460', 'R720', 'R1,350'],
    ['Orange cinnamon', 'R300', 'R500', 'R750', 'R1,400'],
    ['Vanilla custard & condensed milk', 'R320', 'R520', 'R800', 'R1,500'],
    ['Plain scones', 'R280', 'R450', 'R700', 'R1,300'],
  ],
}

const assortedSconePrices = {
  caption: '3-flavour assorted scones',
  columns: ['Size', 'Price'],
  rows: [['6L Box', 'R550'], ['10L Bucket', 'R850'], ['20L Bucket', 'R1,600']],
}

const treatBoxPrices = {
  caption: 'Treat boxes',
  columns: ['Box', 'Includes', 'Price'],
  rows: [
    ['Box 1 · 6L', 'Plain scones · muffins · melting moments', 'R550'],
    ['Box 2 · 6L', 'Jam tarts · plain scones · snowballs', 'R580'],
    ['Box 3 · 10L', 'Plain scones · muffins · jam tarts · snowballs', 'R850'],
  ],
}


const socialAccounts = [
  {
    id: 'instagram',
    platform: 'Instagram',
    caption: '@tees_warmdelights',
    href: 'https://www.instagram.com/tees_warmdelights',
    icon: 'https://thesvg.org/icons/instagram/default.svg',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    caption: "Tee's Warm Delights",
    href: 'https://www.facebook.com/search/top?q=Tee%27s%20Warm%20Delights',
    icon: 'https://thesvg.org/icons/facebook/default.svg',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    caption: "Tee's Warm Delights",
    href: 'https://www.tiktok.com/@tees_warm_delghts',
    icon: 'https://thesvg.org/icons/tiktok/default.svg',
  },
] as const

const desktopNavLinks = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Baked Goods', href: '/catalogue' },
  { label: 'eBooks', href: '/ebooks' },
  { label: 'Baking Classes', href: bakingClassesWhatsAppUrl, external: true },
  { label: 'Get in Touch', href: '/contact' },
]

const mobileMenuLinks: { label: string; href: string; external?: boolean; caption?: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Ultimate Biscuit Book', href: '/ultimate-biscuit-book', caption: 'New' },
  { label: 'Baked Goods', href: '/catalogue' },
  { label: 'eBooks', href: '/ebooks' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Get in Touch', href: '/contact' },
  { label: 'Baking Classes', href: bakingClassesWhatsAppUrl, external: true },
]

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        toggleButtonRef.current?.focus()
      }
      return
    }

    wasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 60)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const desktopMedia = window.matchMedia('(min-width: 761px)')
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopMedia.addEventListener('change', handleViewportChange)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      desktopMedia.removeEventListener('change', handleViewportChange)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <button
        ref={toggleButtonRef}
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} strokeWidth={1.6} /> : <Menu size={21} strokeWidth={1.6} />}
      </button>
      <Link className="wordmark" href="/" aria-label="Tee's Warm Delights home">
        <span className="wordmark-logo" role="img" aria-label="Tee's Warm Delights logo" style={{ backgroundImage: `url("${brandImages.logo}")` }} />
      </Link>
      <nav className="desktop-nav" aria-label="Desktop navigation">
        {desktopNavLinks.map((item) => item.external ? (
          <a className="desktop-nav-link" href={item.href} key={item.label} target="_blank" rel="noreferrer">
            {item.label}
          </a>
        ) : (
          <Link className="desktop-nav-link" href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
      </nav>
      <button
        className={`menu-backdrop${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label="Close navigation menu"
        aria-hidden={!menuOpen}
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />
      <nav id="primary-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation" aria-hidden={!menuOpen}>
        <div className="main-nav-topbar">
          <button
            ref={closeButtonRef}
            className="main-nav-close"
            type="button"
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>
        <div className="main-nav-intro main-nav-reveal" style={{ '--nav-step': 0 } as CSSProperties}>
          <span>TEE&apos;S WARM DELIGHTS</span>
          <p>Find something lovely.</p>
        </div>
        <div className="main-nav-list">
          {mobileMenuLinks.map((item, index) => item.external ? (
            <a
              className="main-nav-link main-nav-classes main-nav-reveal"
              style={{ '--nav-step': index + 1 } as CSSProperties}
              href={item.href}
              key={item.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
            </a>
          ) : (
            <Link
              className={`main-nav-link${item.href === '/' ? ' main-nav-home' : ''} main-nav-reveal`}
              style={{ '--nav-step': index + 1 } as CSSProperties}
              href={item.href}
              key={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className="main-nav-link-copy">
                <span>{item.label}</span>
                {item.caption && <span className="main-nav-new-caption">{item.caption}</span>}
              </span>
            </Link>
          ))}
        </div>
      </nav>
      <div className="header-actions">
        <MobileWhatsAppLink />
        <CartLink />
      </div>
    </header>
  )
}

const heroProducts = [
  galleryPhotos[0],
  galleryPhotos[1],
  galleryPhotos[18],
  galleryPhotos[10],
  galleryPhotos[4],
  galleryPhotos[19],
  galleryPhotos[6],
  galleryPhotos[15],
  galleryPhotos[5],
  galleryPhotos[3],
  galleryPhotos[13],
]

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroProducts.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero hero-editorial" id="home">
      <Header />
      <div className="hero-banner page-width">
        {heroProducts.map((photo, index) => (
          <div
            className={`hero-banner-slide${index === activeSlide ? ' is-active' : ''}`}
            key={photo.src}
            aria-hidden={index !== activeSlide}
          >
            <Image
              src={photo.src}
              alt={index === activeSlide ? photo.alt : ''}
              fill
              unoptimized
              priority={index === 0}
              sizes="(max-width: 760px) 100vw, 88vw"
              style={{ objectPosition: photo.position ?? '50% 50%' }}
            />
          </div>
        ))}
        <div className="hero-banner-copy">
          <p className="eyebrow eyebrow-light"><span /> BAKED WITH LOVE · SPRINGS</p>
          <h1>Good things,<br /><em>made to share.</em></h1>
          <p className="hero-banner-description">Homemade biscuits, scones, cookies and more, baked with care by Tee.</p>
          <Link className="button button-cream" href="/our-delights">
            Explore our delights <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
        <span className="hero-banner-note">SMALL-BATCH BAKING · SELCOURT ESTATE</span>
      </div>
      <div className="hero-bottomline page-width">
        <span>MADE WITH CARE IN SPRINGS, SOUTH AFRICA</span>
        <Link href="/menu-prices">VIEW 2026 MENU &amp; PRICES <ArrowUpRight size={13} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}


export function Delights() {
  return (
    <section className="delights section-pad" id="delights">
      <div className="page-width">
        <Reveal className="section-heading delights-heading">
          <div>
            <p className="eyebrow"><span /> THE GOOD THINGS</p>
            <h2>A box of <em>little joys.</em></h2>
          </div>
          <p className="section-intro">A few of our much-loved homemade delights, ready to make an ordinary day feel a little more special.</p>
        </Reveal>
        <div className="treat-grid">
          {bakeryProducts.map((treat, index) => (
            <Reveal className={`treat-item treat-item-${index + 1}`} key={treat.slug}>
              <Link className="treat-card" href={`/delights/${treat.slug}`} aria-label={`Explore ${treat.title} with its animated 3D model`}>
                <div className="treat-image">
                  <Image
                    src={treat.image}
                    alt={treat.alt}
                    fill
                    unoptimized
                    loading={index === 0 ? 'eager' : 'lazy'}
                    sizes="(max-width: 600px) 46vw, (max-width: 1000px) 30vw, 22vw"
                    style={{
                      objectPosition: treat.position,
                      transform: `scale(${treat.scale})`,
                      transformOrigin: treat.position,
                      filter: treat.brighten ? 'brightness(1.8) contrast(1.06)' : undefined,
                    }}
                  />
                  <span className="treat-arrow"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
                </div>
                <div className="treat-details"><span className="treat-index">{String(index + 1).padStart(2, '0')}</span><div><h3>{treat.title}</h3><p>{treat.note}</p></div></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="treat-notes">
          <div><span>BISCUIT TIN FAVOURITES</span><p>Jam tarts · milky shortbread · ginger biscuits · coconut oat crunchies · chocolate coconut creams · melting moments</p></div>
          <div><span>FROM THE OVEN</span><p>Muffins in different flavours · queen cakes · plain and flavoured scones · snowballs with cream</p></div>
        </div>
        <div className="delight-footer"><span>GOOD THINGS TAKE A LITTLE LOVE.</span><Link className="text-link" href="/menu-prices">See menu &amp; prices <ArrowUpRight size={15} strokeWidth={1.5} /></Link></div>
      </div>
    </section>
  )
}

function PriceTable({ table }: { table: { caption: string; columns: string[]; rows: string[][] } }) {
  return <MenuPriceCards table={table} />
}

export function MenuPrices() {
  return (
    <section className="menu-prices section-pad" id="menu">
      <div className="page-width">
        <Reveal className="section-heading menu-heading">
          <div><p className="eyebrow"><span /> FROM TEE&apos;S KITCHEN</p><h2>Good things, <em>made to share.</em></h2></div>
          <p className="section-intro">Browse the bakery&apos;s 2026 prices for biscuits, muffins, queen cakes, scones and sharing treat boxes. Listed packaging is included; collection or delivery is arranged separately.</p>
        </Reveal>
        <div className="menu-accordion">
          <details className="menu-group" open>
            <summary><span className="menu-group-number">01</span><span>Biscuits &amp; snowballs</span><span className="menu-summary-note">9 favourites</span></summary>
            <PriceTable table={biscuitPrices} />
          </details>
          <details className="menu-group">
            <summary><span className="menu-group-number">02</span><span>Muffins &amp; queen cakes</span><span className="menu-summary-note">Flavours &amp; sizes</span></summary>
            <PriceTable table={muffinPrices} />
            <div className="menu-subtables"><PriceTable table={assortedMuffinPrices} /><PriceTable table={queenCakePrices} /></div>
          </details>
          <details className="menu-group">
            <summary><span className="menu-group-number">03</span><span>Flavoured &amp; plain scones</span><span className="menu-summary-note">8 flavours</span></summary>
            <PriceTable table={sconePrices} />
            <PriceTable table={assortedSconePrices} />
          </details>
          <details className="menu-group">
            <summary><span className="menu-group-number">04</span><span>Treat boxes</span><span className="menu-summary-note">3 ready-to-share boxes</span></summary>
            <p className="menu-group-description">A little bit of everything, freshly baked for you. Perfect for family treats, functions &amp; gifting.</p>
            <PriceTable table={treatBoxPrices} />
          </details>
        </div>
        <section className="ordering-information" aria-labelledby="ordering-information-title">
          <h3 id="ordering-information-title">Ordering information</h3>
          <ul>
            <li>Prices apply to the sizes shown on the 2026 price list.</li>
            <li>Prices include the baked goods and listed packaging.</li>
            <li>Collection or delivery is arranged separately.</li>
            <li>Please place larger orders in advance; products are made to order for freshness.</li>
          </ul>
        </section>
        <p className="menu-disclaimer">Prices are shown as listed on the supplied 2026 sheets. Please confirm current prices and availability when ordering.</p>
        <a className="button button-dark menu-order" href={`${whatsappUrl}?text=${encodeURIComponent('Hello Tee\'s Warm Delights, I\'d like to ask about your menu and prices.')}`} target="_blank" rel="noreferrer">Ask about an order <ArrowUpRight size={16} strokeWidth={1.5} /></a>
      </div>
    </section>
  )
}


export function About() {
  return (
    <section className="about about-story section-pad" id="about">
      <div className="page-width about-story-grid">
        <Reveal className="about-story-media">
          <div className="about-story-photo-gallery">
            <div className="about-story-photo about-story-photo-main">
              <Image src={teePortrait.src} alt={teePortrait.alt} fill unoptimized sizes="(max-width: 760px) 60vw, 30vw" />
            </div>
            <div className="about-story-photo about-story-photo-closeup">
              <Image src={teePortraitCloseup.src} alt={teePortraitCloseup.alt} fill unoptimized sizes="(max-width: 760px) 35vw, 18vw" />
            </div>
          </div>
          <p className="about-story-caption">TEE · TIYISELANI MALULEKE</p>
        </Reveal>
        <Reveal className="about-story-copy">
          <p className="eyebrow"><span /> MEET TEE</p>
          <h1>Made from a <em>dream.</em></h1>
          <p>Tee, formally known as Tiyiselani Maluleke, is a self-taught baker whose journey is guided by a dream, a deep passion and a genuine love for baking.</p>
          <p>In recent years, Tee began turning that love into something meaningful. Through patience, practice, creativity and a willingness to keep learning, she has grown her skills one bake at a time—creating homemade treats that bring people together.</p>
          <p>What started as a personal dream has grown into Tee&apos;s Warm Delights, supported by a community of more than 100,000 followers and supporters across social media. Their encouragement reflects the joy people find in her creations and the care she puts into every batch.</p>
          <p>Today, the brand represents more than baked goods. It is a story of determination, creativity and the courage to follow a dream, shared through warm moments and something delicious on the table.</p>
          <div className="about-signoff"><Sparkles className="signoff-flower" size={18} strokeWidth={1.3} aria-hidden="true" /><span>Thank you for being part of the journey.</span></div>
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-inner page-width">
        <Reveal className="contact-copy">
          <p className="eyebrow eyebrow-light"><span /> LET&apos;S MAKE SOMETHING DELICIOUS</p>
          <h2>Something on<br />your <em>mind?</em></h2>
          <p>For orders, class enquiries or a little more information, we&apos;d love to hear from you.</p>
          <a className="button button-cream contact-button" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={17} strokeWidth={1.6} /> WhatsApp Tee&apos;s <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
          <span className="contact-number">067 810 6965</span>
        </Reveal>
        <Reveal className="contact-details">
          <div className="contact-detail"><span className="detail-number">01</span><div><span className="detail-label">FIND US</span><p><MapPin size={16} strokeWidth={1.5} /> Selcourt Estate<br /><span className="address-indent">Springs, South Africa</span></p></div></div>
          <div className="contact-detail"><span className="detail-number">02</span><div><span className="detail-label">ORDERS & ENQUIRIES</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Chat with us on WhatsApp <ArrowUpRight size={14} strokeWidth={1.5} /></a></div></div>
          <div className="social-links" aria-label="Tee’s Warm Delights social media">
            {socialAccounts.map((account) => (
              <a href={account.href} target="_blank" rel="noreferrer" key={account.id}>
                <img src={account.icon} alt="" />
                <span>{account.platform}</span>
                <strong>{account.caption}</strong>
              </a>
            ))}
          </div>
          <p className="collection-note">Collection and delivery arrangements are made separately. Please get in touch to discuss what works for you.</p>
        </Reveal>
      </div>
      <div className="contact-footer page-width"><span>TEE&apos;S WARM DELIGHTS</span><span>MADE WITH CARE IN SPRINGS, SOUTH AFRICA</span></div>
    </section>
  )
}

function HomeDestinations() {
  const destinations = [
    { label: 'Baked Goods', note: 'Biscuits, scones & queen cakes', href: '/catalogue' },
    { label: 'eBooks', note: 'Digital recipe collections & baking journals', href: '/ebooks' },
    { label: 'Menu & Prices', note: 'Full 2026 package sizes & rates', href: '/menu-prices' },
    { label: 'Our Story', note: 'The journey behind Tee’s Warm Delights', href: '/our-story' },
    { label: 'Scenes', note: 'Fresh batches from Tee’s kitchen', href: '/scenes' },
    { label: 'Get in Touch', note: 'Orders, baking classes & enquiries', href: '/contact' },
  ]

  return (
    <section className="home-pathways section-pad" aria-labelledby="home-pathways-title">
      <div className="page-width home-pathways-split">
        <div className="home-pathways-heading">
          <p className="eyebrow"><span /> A LITTLE MORE TO EXPLORE</p>
          <h2 id="home-pathways-title">Find your <em>something lovely.</em></h2>
          <p className="home-pathways-intro">Explore our full bakehouse catalogue, check 2026 box sizes, or connect directly with Tee in Springs.</p>
        </div>
        <div className="home-path-list">
          {destinations.map((destination, index) => (
            <Link className="home-path-card" href={destination.href} key={destination.href}>
              <span className="home-path-index">0{index + 1}</span>
              <div className="home-path-copy">
                <span className="home-path-label">{destination.label}</span>
                <span className="home-path-note">{destination.note}</span>
              </div>
              <span className="home-path-action" aria-hidden="true">
                <ArrowUpRight size={16} strokeWidth={1.7} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function SocialIcon({ id }: { id: (typeof socialAccounts)[number]['id'] }) {
  if (id === 'instagram') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )
  }

  if (id === 'facebook') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }

  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

function SiteFooter() {
  return (
    <footer className="route-footer">
      <div className="page-width route-footer-inner">
        <div>
          <Link className="route-footer-brand" href="/">TEE&apos;S WARM DELIGHTS</Link>
          <p>Made with care in Springs, South Africa.</p>
        </div>
        <div className="route-footer-socials" aria-label="Tee’s Warm Delights social media">
          <span className="route-footer-social-label">SOCIAL MEDIA</span>
          <div className="route-footer-social-list">
            {socialAccounts.map((account) => (
              <a
                className="route-footer-social-link"
                href={account.href}
                target="_blank"
                rel="noreferrer"
                key={account.id}
              >
                <SocialIcon id={account.id} />
                <span className="route-footer-social-platform">{account.platform}</span>
                <span aria-hidden="true">·</span>
                <strong>{account.caption}</strong>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export function BakeryPageFrame({ children }: { children: ReactNode }) {
  return (
    <main className="bakery-site bakery-route">
      <Header />
      {children}
      <SiteFooter />
    </main>
  )
}

function BakingClassesInvite() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('tee-baking-classes-invite-seen')) return
    } catch {
      return
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem('tee-baking-classes-invite-seen', 'true')
      } catch {
        return
      }
      setIsVisible(true)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const previousFocus = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeButtonRef.current?.click()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [isVisible])

  function closeInvite() {
    if (isClosing) return
    setIsClosing(true)
    window.setTimeout(() => setIsVisible(false), 220)
  }

  if (!isVisible) return null

  return (
    <div
      className={`baking-invite-overlay${isClosing ? ' is-closing' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeInvite()
      }}
    >
      <section
        ref={dialogRef}
        className="baking-invite-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="baking-invite-title"
        aria-describedby="baking-invite-description"
      >
        <button
          ref={closeButtonRef}
          className="baking-invite-close"
          type="button"
          aria-label="Close baking classes invitation"
          onClick={closeInvite}
        >
          <X size={18} strokeWidth={1.6} />
        </button>
        <div className="baking-invite-image">
          <Image src="/assets/aistudio/WhatsApp_Image_2026-12-12_at_05.08.22__1__a7a48128.jpeg" alt="Freshly baked treats ready to share" fill sizes="(max-width: 600px) 100vw, 260px" />
          <span className="baking-invite-image-note"><Sparkles size={14} strokeWidth={1.4} /> LEARN · BAKE · CREATE</span>
        </div>
        <div className="baking-invite-copy">
          <p className="eyebrow"><span /> A LITTLE SOMETHING LOVELY</p>
          <h2 id="baking-invite-title">Want to join <em>Baking Classes?</em></h2>
          <p id="baking-invite-description">Ready to learn, bake and create something delicious? Join Tee&apos;s Warm Delights for a fun baking experience. Contact us on WhatsApp to find out how to join!</p>
          <div className="baking-invite-actions">
            <a className="button baking-invite-join" href={bakingClassesWhatsAppUrl} target="_blank" rel="noreferrer">
              JOIN NOW <ArrowUpRight size={16} strokeWidth={1.6} />
            </a>
            <button className="button baking-invite-later" type="button" onClick={closeInvite}>ANOTHER TIME</button>
          </div>
          <span className="baking-invite-number">067 810 6965 · SPRINGS, SOUTH AFRICA</span>
        </div>
      </section>
    </div>
  )
}

function FloatingEbooksTeaser() {
  const [entered, setEntered] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const enterTimer = window.setTimeout(() => {
      setEntered(true)
    }, 550)

    const exitTimer = window.setTimeout(() => {
      setEntered(false)
    }, 5550)

    const unmountTimer = window.setTimeout(() => {
      setDismissed(true)
    }, 6300)

    return () => {
      window.clearTimeout(enterTimer)
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
    }
  }, [])

  if (dismissed) return null

  return (
    <aside className={`ebooks-angle-teaser${entered ? ' is-entered' : ''}`} aria-label="Explore recipe eBooks">
      <button
        className="ebooks-angle-close"
        type="button"
        aria-label="Hide Explore eBooks shortcut"
        onClick={() => setDismissed(true)}
      >
        <X size={12} strokeWidth={2} />
      </button>
      <Link className="ebooks-angle-link" href="/ebooks">
        <span className="ebooks-angle-book">
          <Image
            src={ebookCovers.bakingJournal2.src}
            alt={ebookCovers.bakingJournal2.alt}
            fill
            unoptimized
            sizes="78px"
            style={{ objectPosition: ebookCovers.bakingJournal2.position ?? '50% 50%' }}
          />
        </span>
        <span className="ebooks-angle-caption">Explore eBooks</span>
      </Link>
    </aside>
  )
}

export default function BakeryHomepage() {
  return (
    <main className="bakery-site">
      <Hero />
      <PhysicalBookSpotlight />
      <HomeFeaturedProducts />
      <HomeDestinations />
      <SiteFooter />
      <FloatingEbooksTeaser />
      <BakingClassesInvite />
    </main>
  )
}
