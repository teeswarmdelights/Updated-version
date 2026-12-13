'use client'

import Image from 'next/image'
import { useId, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { parseRand, useCart } from '@/components/cart-provider'
import { galleryPhotos, type GalleryPhoto } from '@/lib/product-gallery'

type PriceTableData = {
  caption: string
  columns: string[]
  rows: string[][]
}

type ProductOption = {
  label: string
  displayPrice: string
  amount: number
}

type MenuProduct = {
  id: string
  name: string
  details: string
  photo: GalleryPhoto | null
  options: ProductOption[]
}

function productPhoto(productName: string, caption: string): GalleryPhoto | null {
  const label = productName.toLowerCase()
  const section = caption.toLowerCase()

  if (label.includes('snowball')) return galleryPhotos[6]
  if (label.includes('ginger')) return galleryPhotos[5]
  if (label.includes('shortbread')) return galleryPhotos[4]
  if (label.includes('choc coconut')) return galleryPhotos[3]
  if (label.includes('assorted choc')) return galleryPhotos[1]
  if (label.includes('assorted biscuits')) return galleryPhotos[0]
  if (label.includes('queen cake')) return galleryPhotos[15]
  if (label.includes('assorted scones') || section.includes('assorted scones')) return galleryPhotos[8]
  if (section.includes('scone')) {
    if (label.includes('orange cinnamon')) return galleryPhotos[9]
    if (label.includes('lemon blueberry')) return galleryPhotos[10]
    if (label.includes('apple cinnamon')) return galleryPhotos[11]
    if (label.includes('condensed milk')) return galleryPhotos[14]
    if (label.includes('vanilla custard')) return galleryPhotos[12]
    if (label.includes('lemon poppyseed')) return galleryPhotos[13]
    if (label.includes('coconut')) return galleryPhotos[7]
  }
  if (section.includes('muffin')) {
    if (label.includes('chocolate')) return galleryPhotos[18]
    if (label.includes('lemon blueberry')) return galleryPhotos[19]
  }
  return null
}

function getMenuProducts(table: PriceTableData): MenuProduct[] {
  const firstColumn = table.columns[0].toLowerCase()

  if (firstColumn === 'size') {
    const captionLower = table.caption.toLowerCase()
    const cleanName = captionLower.includes('assorted muffins')
      ? 'Assorted Muffins (3 flavours)'
      : captionLower.includes('assorted scones')
        ? 'Assorted Scones (3 flavours)'
        : table.caption
    return [{
      id: table.caption.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: cleanName,
      details: 'Choose a package size from the 2026 price list.',
      photo: productPhoto(cleanName, table.caption),
      options: table.rows.map((row) => ({ label: row[0], displayPrice: row[1], amount: parseRand(row[1]) })),
    }]
  }

  if (firstColumn === 'box') {
    return table.rows.map((row) => {
      const [boxName, includes, price] = row
      const [name, size] = boxName.split('·').map((part) => part.trim())
      return {
        id: `${table.caption}-${boxName}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name,
        details: includes,
        photo: null,
        options: [{ label: size ?? 'Box', displayPrice: price, amount: parseRand(price) }],
      }
    })
  }

  return table.rows.map((row) => {
    const label = row[0]
    const lowerLabel = label.toLowerCase()
    const name = table.caption.toLowerCase().includes('muffin') && !lowerLabel.includes('muffin')
      ? `${label} muffins`
      : table.caption.toLowerCase().includes('scone') && !lowerLabel.includes('scone')
        ? `${label} scones`
        : label
    const options = row.slice(1).flatMap((value, index) => value.trim().startsWith('R')
      ? [{ label: table.columns[index + 1], displayPrice: value, amount: parseRand(value) }]
      : [])

    return {
      id: `${table.caption}-${label}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      details: '',
      photo: productPhoto(label, table.caption),
      options,
    }
  })
}

function MenuProductCard({ product }: { product: MenuProduct }) {
  const { addItem } = useCart()
  const selectId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [added, setAdded] = useState(false)
  const selectedOption = product.options[selectedIndex]

  return (
    <article className="menu-product-card">
      {product.photo ? (
        <div className="menu-product-image">
          <Image
            src={product.photo.src}
            alt={product.photo.alt}
            fill
            unoptimized
            sizes="(max-width: 760px) 46vw, 260px"
            style={{
              objectPosition: product.photo.position ?? '50% 49%',
              filter: product.photo.brighten ? 'brightness(1.8) contrast(1.06)' : undefined,
            }}
          />
        </div>
      ) : (
        <div className="menu-product-monogram" aria-hidden="true">
          <span>TEE&apos;S WARM DELIGHTS</span>
          <p>{product.name}</p>
        </div>
      )}
      <div className="menu-product-content">
        <div className="menu-product-heading">
          <h3>{product.name}</h3>
          <strong aria-live="polite">{selectedOption.displayPrice}</strong>
        </div>
        {product.details && <p className="menu-product-includes">{product.details}</p>}
        {product.options.length > 1 ? (
          <label className="menu-product-size" htmlFor={selectId}>
            <span>Select Size</span>
            <select
              id={selectId}
              value={selectedIndex}
              onChange={(event) => {
                setSelectedIndex(Number(event.target.value))
                setAdded(false)
              }}
            >
              {product.options.map((option, index) => (
                <option value={index} key={option.label}>
                  {option.label} — {option.displayPrice}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p className="menu-product-size-fixed">Package size <strong>{selectedOption.label}</strong></p>
        )}
        <button
          className="menu-product-add"
          type="button"
          onClick={() => {
            addItem({
              id: `${product.id}-${selectedOption.label}`,
              name: product.name,
              size: selectedOption.label,
              price: selectedOption.amount,
              image: product.photo?.src ?? '',
              imagePosition: product.photo?.position,
              imageBrighten: product.photo?.brighten,
              imageAlt: product.photo?.alt ?? product.name,
            })
            setAdded(true)
          }}
        >
          <ShoppingBag aria-hidden="true" />
          {added ? 'Added to cart' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}

export default function MenuPriceCards({ table }: { table: PriceTableData }) {
  const products = getMenuProducts(table)
  return (
    <div className="menu-product-grid">
      {products.map((product) => <MenuProductCard key={product.id} product={product} />)}
    </div>
  )
}
