'use client'

import Image from 'next/image'
import { useId, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, Home, Plus, ShoppingBag, Sparkles } from 'lucide-react'
import { catalogueCategories, getProductWhatsAppUrl, type CatalogueProduct } from '@/lib/catalogue-products'
import { parseRand, useCart } from '@/components/cart-provider'

function LimitedBookFeatureCard({
  product,
  isAdded,
  onAdd,
}: {
  product: CatalogueProduct
  isAdded: boolean
  onAdd: () => void
}) {
  const { addItem } = useCart()
  const amount = parseRand(product.price)

  const handlePreOrder = () => {
    addItem({
      id: product.slug,
      name: `${product.name} (Physical Book)`,
      size: 'Hardcopy · January Drop (Limited to 200 copies)',
      price: amount,
      image: product.image,
      imagePosition: product.imagePosition,
      imageBrighten: product.imageBrighten,
      imageAlt: product.imageAlt,
    })
    onAdd()
  }

  return (
    <article className="catalogue-limited-feature">
      <div className="catalogue-limited-media">
        <div className="catalogue-limited-pill">
          <Sparkles size={12} aria-hidden="true" />
          <span>JANUARY DROP · ONLY 200 COPIES</span>
        </div>
        <Link href={`/catalogue/${product.slug}`} className="catalogue-limited-image" aria-label={`View details for ${product.name}`}>
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            unoptimized
            sizes="(max-width: 760px) 86vw, 380px"
            style={{
              objectPosition: product.imagePosition ?? '50% 50%',
            }}
          />
        </Link>
      </div>
      <div className="catalogue-limited-copy">
        <p className="catalogue-eyebrow">{product.physicalLimited?.badge ?? 'NEW PHYSICAL BOOK · PRE-ORDER'}</p>
        <h3><Link href={`/catalogue/${product.slug}`}>{product.name}</Link></h3>
        <p className="catalogue-limited-desc">{product.description}</p>
        <ul className="catalogue-limited-facts">
          <li><Calendar size={14} aria-hidden="true" /> {product.physicalLimited?.releaseNote ?? 'Dropping in January'}</li>
          <li><BookOpen size={14} aria-hidden="true" /> {product.physicalLimited?.editionNote ?? 'Only 200 copies will be made'}</li>
        </ul>
        <div className="catalogue-limited-footer">
          <div className="catalogue-limited-price">
            <span>PRE-ORDER PRICE</span>
            <strong>{product.price}</strong>
          </div>
          <div className="catalogue-limited-actions">
            <button className="catalogue-add-button catalogue-limited-button" type="button" onClick={handlePreOrder}>
              <ShoppingBag size={15} aria-hidden="true" />
              Pre-Order Copy — {product.price}
            </button>
            <a
              className="catalogue-limited-whatsapp"
              href={getProductWhatsAppUrl(product)}
              target="_blank"
              rel="noreferrer"
            >
              Pre-Order on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link className="catalogue-details-action" href={`/catalogue/${product.slug}`}>
              View full details <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        {isAdded && (
          <p className="catalogue-cart-feedback" role="status" style={{ textAlign: 'left', marginTop: '12px' }}>
            Pre-order added to your shared cart — <Link href="/cart" style={{ textDecoration: 'underline' }}>review cart</Link>
          </p>
        )}
      </div>
    </article>
  )
}

function CatalogueProductCard({
  product,
  isAdded,
  onAdd,
}: {
  product: CatalogueProduct
  isAdded: boolean
  onAdd: (selectedLabel?: string) => void
}) {
  const { addItem } = useCart()
  const selectId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedSize = product.sizes?.[selectedIndex]
  const displayPrice = selectedSize ? selectedSize.price : product.price
  const displayAmount = selectedSize ? selectedSize.amount : parseRand(product.price)

  const handleAdd = () => {
    addItem({
      id: selectedSize ? `${product.slug}-${selectedSize.label}` : product.slug,
      name: product.name,
      size: selectedSize?.label,
      price: displayAmount,
      image: product.image,
      imagePosition: product.imagePosition,
      imageBrighten: product.imageBrighten,
      imageAlt: product.imageAlt,
    })
    onAdd(selectedSize?.label)
  }

  return (
    <article className={`catalogue-card${product.digital ? ' catalogue-card-digital' : ''}`}>
      <div className="catalogue-card-image-wrap">
        <Link className="catalogue-card-image" href={`/catalogue/${product.slug}`} aria-label={`View details for ${product.name}`}>
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            unoptimized
            sizes="(max-width: 390px) 48vw, (max-width: 760px) 46vw, (max-width: 1100px) 30vw, 360px"
            style={{
              objectPosition: product.imagePosition ?? '50% 49%',
              transform: product.imageScale ? `scale(${product.imageScale})` : undefined,
              filter: product.imageBrighten ? 'brightness(1.8) contrast(1.06)' : undefined,
            }}
          />
        </Link>
        <button
          className="catalogue-image-add"
          type="button"
          aria-label={`Add ${product.name}${selectedSize ? ` (${selectedSize.label})` : ''} to cart`}
          title={`Add ${product.name}${selectedSize ? ` (${selectedSize.label})` : ''} to cart`}
          onClick={handleAdd}
        >
          <ShoppingBag size={18} aria-hidden="true" />
          <Plus className="catalogue-image-add-plus" size={9} aria-hidden="true" />
        </button>
      </div>
      <div className="catalogue-card-content">
        <div className="catalogue-product-heading">
          <h3><Link href={`/catalogue/${product.slug}`}>{product.name}</Link></h3>
          <strong className="catalogue-price" aria-live="polite">{displayPrice}</strong>
        </div>
        <p className="catalogue-product-description">{product.description}</p>
        {product.digital && (
          <p className="catalogue-product-meta">
            {product.recipeCount ? `${product.recipeCount} recipes · ` : ''}Digital recipe eBook
          </p>
        )}
        <div className="catalogue-card-footer">
          {product.sizes && product.sizes.length > 0 && (
            <label className="catalogue-size-field" htmlFor={selectId}>
              <span>Select Size</span>
              <select
                id={selectId}
                value={selectedIndex}
                onChange={(event) => setSelectedIndex(Number(event.target.value))}
              >
                {product.sizes.map((option, index) => (
                  <option value={index} key={option.label}>
                    {option.label} — {option.price}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="catalogue-card-actions">
            <button className="catalogue-add-button" type="button" onClick={handleAdd}>
              <ShoppingBag size={14} aria-hidden="true" />
              Add to order
            </button>
            <div className="catalogue-card-links">
              <Link className="catalogue-details-action" href={`/catalogue/${product.slug}`}>
                View details <ArrowUpRight aria-hidden="true" />
              </Link>
              <a
                className="catalogue-whatsapp-link"
                href={getProductWhatsAppUrl(product, selectedSize)}
                target="_blank"
                rel="noreferrer"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
          {isAdded && (
            <span className="catalogue-cart-feedback" role="status">
              Added {selectedSize ? `${selectedSize.label} ` : ''}to cart
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export function CatalogueShop({ view = 'baked-goods' }: { view?: 'baked-goods' | 'ebooks' }) {
  const [addedKey, setAddedKey] = useState('')
  const isEbooks = view === 'ebooks'
  const visibleCategories = catalogueCategories.filter((category) =>
    isEbooks
      ? category.id === 'recipe-ebooks'
      : category.id === 'biscuits' || category.id === 'muffins' || category.id === 'scones-baked-goods',
  )

  return (
    <section className="catalogue-page">
      <div className="catalogue-width">
        <header className="catalogue-intro">
          <p className="catalogue-eyebrow">
            {isEbooks ? "TEE'S WARM DELIGHTS · RECIPE EBOOKS" : "TEE'S WARM DELIGHTS · BAKED GOODS"}
          </p>
          <h1>
            {isEbooks ? (
              <>Baking recipes to <em>keep &amp; share.</em></>
            ) : (
              <>Something lovely for <em>every table.</em></>
            )}
          </h1>
          <p className="catalogue-lede">
            {isEbooks
              ? 'Browse digital recipe collections and beginner baking journals from Tee’s kitchen. Add an eBook to your order, or send your selection to Tee on WhatsApp.'
              : 'Browse freshly baked biscuits, muffins, scones and queen cakes from Tee’s kitchen. Choose a container size to see the 2026 price, add items to your order, or send your selection to Tee on WhatsApp.'}
          </p>
          <div className="catalogue-intro-links">
            <Link className="catalogue-home-link" href="/"><Home aria-hidden="true" /> Return to homepage</Link>
            <span>
              {isEbooks
                ? 'Digital recipe eBooks are arranged directly with Tee after order confirmation.'
                : 'Collection and delivery are arranged separately when confirming with Tee.'}
            </span>
          </div>
        </header>

        <nav className="catalogue-jump" aria-label={isEbooks ? 'Shop pages' : 'Baked goods categories'}>
          {!isEbooks && visibleCategories.map((category) => (
            <a href={`#${category.id}`} key={category.id}>{category.heading}<ArrowRight aria-hidden="true" /></a>
          ))}
          {isEbooks ? (
            <>
              <Link href="/catalogue">Baked Goods<ArrowRight aria-hidden="true" /></Link>
              <Link href="/ultimate-biscuit-book">Ultimate Biscuit Book (Pre-Order)<ArrowRight aria-hidden="true" /></Link>
            </>
          ) : (
            <>
              <Link href="/ebooks">Recipe eBooks<ArrowRight aria-hidden="true" /></Link>
              <Link href="/ultimate-biscuit-book">Ultimate Biscuit Book (Pre-Order)<ArrowRight aria-hidden="true" /></Link>
            </>
          )}
        </nav>

        {isEbooks && (
          <p className="ebook-policy-notice" role="note">
            <strong>eBook Policy:</strong> Please save your file safely once received. If you lose an eBook you have already bought, no new copy will be sent to you—this is our policy.
          </p>
        )}

        {visibleCategories.map((category, categoryIndex) => (
          <section className="catalogue-section" id={category.id} key={category.id} aria-labelledby={`${category.id}-heading`}>
            <header className="catalogue-section-heading">
              <div>
                <p className="catalogue-eyebrow">CATEGORY · 0{categoryIndex + 1}</p>
                <h2 id={`${category.id}-heading`}>{category.heading}</h2>
              </div>
              <p>{category.intro}</p>
            </header>
            {category.id === 'limited-edition-book' ? (
              <div className="catalogue-limited-wrap">
                {category.products.map((product) => (
                  <LimitedBookFeatureCard
                    key={product.slug}
                    product={product}
                    isAdded={addedKey === `${product.slug}:preorder`}
                    onAdd={() => setAddedKey(`${product.slug}:preorder`)}
                  />
                ))}
              </div>
            ) : (
              <div className="catalogue-grid">
                {category.products.map((product) => (
                  <CatalogueProductCard
                    key={product.slug}
                    product={product}
                    isAdded={addedKey.startsWith(`${product.slug}:`)}
                    onAdd={(label) => setAddedKey(`${product.slug}:${label ?? 'default'}`)}
                  />
                ))}
              </div>
            )}
          </section>
        ))}

      </div>
    </section>
  )
}
