'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, ShoppingBag, Sparkles } from 'lucide-react'
import { parseRand, useCart } from '@/components/cart-provider'
import { getProductWhatsAppUrl, ultimateBiscuitBookProduct } from '@/lib/catalogue-products'

export default function PhysicalBookSpotlight() {
  const { addItem } = useCart()
  const [preordered, setPreordered] = useState(false)
  const book = ultimateBiscuitBookProduct
  const limited = book.physicalLimited

  const handlePreOrder = () => {
    addItem({
      id: book.slug,
      name: `${book.name} (Physical Book)`,
      size: 'Hardcopy · January Drop (Limited to 200 copies)',
      price: parseRand(book.price),
      image: book.image,
      imagePosition: book.imagePosition,
      imageBrighten: book.imageBrighten,
      imageAlt: book.imageAlt,
    })
    setPreordered(true)
  }

  return (
    <section className="book-spotlight section-pad" id="ultimate-biscuit-book" aria-labelledby="book-spotlight-title">
      <div className="page-width book-spotlight-grid">
        <div className="book-spotlight-visual">
          <div className="book-spotlight-frame">
            <div className="book-spotlight-ribbon">
              <Sparkles size={13} aria-hidden="true" />
              <span>JANUARY DROP · ONLY 200 COPIES MADE</span>
            </div>
            <Link href={`/catalogue/${book.slug}`} className="book-spotlight-cover" aria-label={`View ${book.name} pre-order details`}>
              <Image
                src={book.image}
                alt={book.imageAlt}
                fill
                unoptimized
                sizes="(max-width: 760px) 86vw, 440px"
                style={{
                  objectPosition: book.imagePosition ?? '50% 49%',
                  transform: 'scale(1.1)',
                }}
              />
            </Link>
          </div>
          <div className="book-spotlight-caption">
            <span>PHYSICAL COLLECTOR&apos;S COPY</span>
            <span>SPIRAL-BOUND HARDCOPY · {book.recipeCount} RECIPES</span>
          </div>
        </div>

        <div className="book-spotlight-copy">
          <p className="eyebrow eyebrow-light">
            <span />
            {limited?.badge ?? 'NEW PHYSICAL BOOK · PRE-ORDER'}
          </p>
          <h2 id="book-spotlight-title">
            The Ultimate <em>Biscuit Collection.</em>
          </h2>
          <p className="book-spotlight-description">
            Tee&apos;s debut physical recipe book is dropping in January. Featuring 20 signature biscuit recipes, simple step-by-step methods, and baking &amp; storage tips from Tiyiselani Maluleke&apos;s kitchen — strictly limited to 200 printed copies.
          </p>

          <dl className="book-spotlight-highlights">
            <div>
              <dt><Calendar size={14} aria-hidden="true" /> Release</dt>
              <dd>{limited?.releaseNote ?? 'Dropping in January'}</dd>
            </div>
            <div>
              <dt><BookOpen size={14} aria-hidden="true" /> Print Run</dt>
              <dd>{limited?.editionNote ?? 'Only 200 copies will be made'}</dd>
            </div>
          </dl>

          <div className="book-spotlight-price-row">
            <div>
              <span>PRE-ORDER PRICE</span>
              <strong>{book.price}</strong>
            </div>
            <p>Physical hardcopy edition · Secure yours before all 200 copies are claimed.</p>
          </div>

          <div className="book-spotlight-actions">
            <button className="button button-cream book-spotlight-cart" type="button" onClick={handlePreOrder}>
              <ShoppingBag size={16} strokeWidth={1.6} aria-hidden="true" />
              {preordered ? 'Pre-Order Added to Cart' : `Pre-Order Copy — ${book.price}`}
            </button>
            <a
              className="button book-spotlight-whatsapp"
              href={getProductWhatsAppUrl(book)}
              target="_blank"
              rel="noreferrer"
            >
              Pre-Order via WhatsApp <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <div className="book-spotlight-links">
            <Link className="book-spotlight-details-link" href={`/catalogue/${book.slug}`}>
              See full book details <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            {preordered && (
              <Link className="book-spotlight-cart-note" href="/cart" role="status">
                Added to your basket — View cart <ArrowRight size={13} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
