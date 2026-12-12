'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useState } from 'react'
import { ArrowRight, Plus, ShoppingBag } from 'lucide-react'
import { formatRand, parseRand, useCart } from '@/components/cart-provider'
import { catalogueProducts, type CatalogueProduct } from '@/lib/catalogue-products'

const featuredSlugs = [
  'assorted-biscuits',
  'assorted-scones-3-flavours',
  'tees-assorted-choc-creams',
  'coconut-scones',
]

const featuredProducts = featuredSlugs
  .map((slug) => catalogueProducts.find((product) => product.slug === slug))
  .filter((product): product is CatalogueProduct => product !== undefined)

function FeaturedProductCard({
  product,
  onAdd,
}: {
  product: CatalogueProduct
  onAdd: (label: string) => void
}) {
  const { addItem } = useCart()
  const selectId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedSize = product.sizes?.[selectedIndex]
  const displayAmount = selectedSize ? selectedSize.amount : parseRand(product.price)
  const displayPrice = selectedSize ? selectedSize.price : formatRand(displayAmount)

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
    onAdd(`${product.name}${selectedSize ? ` (${selectedSize.label})` : ''}`)
  }

  return (
    <article className="home-product-card">
      <div className="home-product-image-wrap">
        <Link className="home-product-image" href={`/catalogue/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            unoptimized
            sizes="(max-width: 600px) 48vw, (max-width: 1000px) 30vw, 280px"
            style={{
              objectPosition: product.imagePosition ?? '50% 49%',
              filter: product.imageBrighten ? 'brightness(1.8) contrast(1.06)' : undefined,
            }}
          />
        </Link>
        <button
          className="home-product-add"
          type="button"
          aria-label={`Add ${product.name}${selectedSize ? ` (${selectedSize.label})` : ''} to cart`}
          title={`Add ${product.name} to cart`}
          onClick={handleAdd}
        >
          <ShoppingBag size={19} aria-hidden="true" />
          <Plus className="home-product-add-plus" size={10} aria-hidden="true" />
        </button>
      </div>
      <div className="home-product-details">
        <div>
          <h3><Link href={`/catalogue/${product.slug}`}>{product.name}</Link></h3>
          {selectedSize && <p>{selectedSize.label}</p>}
        </div>
        <strong aria-live="polite">{displayPrice}</strong>
      </div>
      {product.sizes && product.sizes.length > 0 && (
        <label className="home-product-size" htmlFor={selectId}>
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
    </article>
  )
}

export default function HomeFeaturedProducts() {
  const [addedLabel, setAddedLabel] = useState<string | null>(null)

  return (
    <section className="home-products section-pad" aria-labelledby="home-products-title">
      <div className="page-width">
        <header className="home-products-heading">
          <div>
            <p className="eyebrow"><span /> TEE&apos;S WARM DELIGHTS</p>
            <h2 id="home-products-title">Explore baking <em>products.</em></h2>
          </div>
          <Link className="home-products-more" href="/catalogue">Browse the full catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
        </header>
        <div className="home-products-grid">
          {featuredProducts.map((product) => (
            <FeaturedProductCard
              key={product.slug}
              product={product}
              onAdd={(label) => setAddedLabel(label)}
            />
          ))}
        </div>
        <p className="home-product-feedback" role="status" aria-live="polite">
          {addedLabel ? `Added ${addedLabel} to your shared cart.` : ''}
        </p>
      </div>
    </section>
  )
}
