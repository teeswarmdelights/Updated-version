'use client'

import Image from 'next/image'
import { useId, useState } from 'react'
import { useCart, parseRand } from '@/components/cart-provider'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen, Calendar, Home, ShoppingBag } from 'lucide-react'
import type { CatalogueProduct } from '@/lib/catalogue-products'
import { getProductWhatsAppUrl } from '@/lib/catalogue-products'
import { getProductImageDimensions } from '@/lib/product-gallery'

export function CatalogueProductDetail({ product }: { product: CatalogueProduct }) {
  const { addItem } = useCart()
  const selectId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [addedFeedback, setAddedFeedback] = useState('')
  const selectedSize = product.sizes?.[selectedIndex]
  const displayPrice = selectedSize ? selectedSize.price : product.price
  const displayAmount = selectedSize ? selectedSize.amount : parseRand(product.price)
  const isPhysicalLimited = Boolean(product.physicalLimited)
  const imageDimensions = getProductImageDimensions(product.image)

  const handleAdd = () => {
    const cartName = isPhysicalLimited ? `${product.name} (Physical Book)` : product.name
    const cartSize = isPhysicalLimited
      ? 'Hardcopy · January Drop (Limited to 200 copies)'
      : selectedSize?.label

    addItem({
      id: selectedSize ? `${product.slug}-${selectedSize.label}` : product.slug,
      name: cartName,
      size: cartSize,
      price: displayAmount,
      image: product.image,
      imagePosition: product.imagePosition,
      imageBrighten: product.imageBrighten,
      imageAlt: product.imageAlt,
    })
    setAddedFeedback(selectedSize ? `${product.name} (${selectedSize.label})` : product.name)
  }

  const backHref = product.digital
    ? '/ebooks'
    : isPhysicalLimited
      ? '/catalogue'
      : '/catalogue'
  const backLabel = product.digital
    ? 'Back to eBooks'
    : isPhysicalLimited
      ? 'Browse Baked Goods'
      : 'Back to Baked Goods'

  return (
    <section className="catalogue-detail-page">
      <div className="catalogue-width">
        <nav className="catalogue-detail-nav" aria-label="Breadcrumb">
          <Link href={backHref}><ArrowLeft aria-hidden="true" /> {backLabel}</Link>
          <Link href="/"><Home aria-hidden="true" /> Homepage</Link>
        </nav>
        <article className="catalogue-detail">
          <div
            className={`catalogue-detail-image${
              product.digital
                ? ' catalogue-detail-image-digital'
                : isPhysicalLimited
                  ? ' catalogue-detail-image-book'
                  : ''
            }`}
          >
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={imageDimensions.width}
              height={imageDimensions.height}
              unoptimized
              sizes="(max-width: 760px) 100vw, 52vw"
              priority
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                filter: product.imageBrighten ? 'brightness(1.8) contrast(1.06)' : undefined,
              }}
            />
          </div>
          <div className="catalogue-detail-copy">
            <p className="catalogue-eyebrow">
              TEE&apos;S WARM DELIGHTS ·{' '}
              {product.physicalLimited
                ? product.physicalLimited.badge
                : product.digital
                  ? 'RECIPE EBOOK'
                  : '2026 BAKERY CATALOGUE'}
            </p>
            <h1>{product.name}</h1>
            <p className="catalogue-detail-price" aria-live="polite">{displayPrice}</p>
            <p className="catalogue-detail-meta">{product.description}</p>
            {product.physicalLimited && (
              <ul className="catalogue-detail-limited">
                <li><Calendar size={14} aria-hidden="true" /> {product.physicalLimited.releaseNote} · Physical collector&apos;s edition</li>
                <li><BookOpen size={14} aria-hidden="true" /> {product.physicalLimited.editionNote} ({product.recipeCount} signature biscuit recipes)</li>
              </ul>
            )}
            {product.digital && (
              <p className="catalogue-detail-meta">
                {product.recipeCount ? `${product.recipeCount} recipes · ` : ''}Digital recipe eBook
              </p>
            )}
            {product.sizes && product.sizes.length > 0 && (
              <label className="catalogue-detail-size" htmlFor={selectId}>
                <span>Select Size</span>
                <select
                  id={selectId}
                  value={selectedIndex}
                  onChange={(event) => {
                    setSelectedIndex(Number(event.target.value))
                    setAddedFeedback('')
                  }}
                >
                  {product.sizes.map((option, index) => (
                    <option value={index} key={option.label}>
                      {option.label} — {option.price}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <p className="catalogue-detail-note">
              {isPhysicalLimited
                ? 'Reserve your copy ahead of the January release — add your pre-order to cart or message Tee directly on WhatsApp (067 810 6965). Collection and delivery are arranged separately.'
                : product.digital
                  ? 'Digital recipe eBooks are sent directly after order confirmation on WhatsApp (067 810 6965).'
                  : 'Add your selection to your order or enquire directly on WhatsApp (067 810 6965). Collection and delivery are arranged separately.'}
            </p>
            {product.digital && (
              <p className="ebook-policy-notice ebook-policy-notice-detail" role="note">
                <strong>eBook Policy:</strong> Please save your file safely once received. If you lose an eBook you have already bought, no new copy will be sent to you—this is our policy.
              </p>
            )}
            <div className="catalogue-detail-actions">
              <button className="catalogue-detail-order" type="button" onClick={handleAdd}>
                <ShoppingBag size={15} aria-hidden="true" />
                {isPhysicalLimited ? `Pre-Order Copy — ${displayPrice}` : 'Add to Cart'}
              </button>
              <a className="catalogue-detail-whatsapp" href={getProductWhatsAppUrl(product, selectedSize)} target="_blank" rel="noreferrer">
                {isPhysicalLimited ? 'Pre-order via WhatsApp' : 'Order via WhatsApp'}{' '}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link className="catalogue-detail-cart-link" href="/cart">Review order</Link>
            </div>
            {addedFeedback && (
              <p className="catalogue-cart-feedback" role="status" style={{ textAlign: 'left', marginTop: '12px' }}>
                {isPhysicalLimited ? `Pre-order for ${addedFeedback}` : `Added ${addedFeedback}`} ({displayPrice}) added to your shared cart.
              </p>
            )}
            <Link className="catalogue-detail-back" href={product.digital ? '/ebooks' : '/catalogue'}>
              {product.digital ? 'Continue browsing eBooks' : 'Continue browsing Baked Goods'}
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}
