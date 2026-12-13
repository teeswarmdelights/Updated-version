'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { formatRand, useCart } from '@/components/cart-provider'

export default function CartView() {
  const { items, subtotal, setQuantity, removeItem } = useCart()
  const [customerName, setCustomerName] = useState('')
  const message = useMemo(() => {
    const lines = items.map((item) => {
      const sizeText = item.size ? ` (${item.size})` : ''
      return `- ${item.name}${sizeText} × ${item.quantity} — ${formatRand(item.price)} each (Line total: ${formatRand(item.price * item.quantity)})`
    })
    return [
      "Hello Tee! I would like to place an order from Tee's Warm Delights.",
      '',
      `My Name: ${customerName.trim() || '[Customer Name]'}`,
      '',
      'My Order:',
      ...lines,
      '',
      `Order Total: ${formatRand(subtotal)}`,
      '',
      'Note: Collection and delivery are arranged separately. Please confirm the availability and details of my order. Thank you!',
    ].join('\n')
  }, [customerName, items, subtotal])
  const checkoutHref = `https://wa.me/27678106965?text=${encodeURIComponent(message)}`

  return (
    <section className="cart-page section-pad">
      <div className="page-width">
        <Link className="cart-back-link" href="/catalogue"><ArrowLeft size={15} aria-hidden="true" /> Continue browsing</Link>
        <header className="cart-heading">
          <p className="eyebrow"><span /> YOUR ORDER</p>
          <h1>Your shopping <em>basket.</em></h1>
        </header>
        {items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={28} strokeWidth={1.3} aria-hidden="true" />
            <h2>Your basket is waiting for something lovely.</h2>
            <p>Browse the catalogue or menu and add your favourites here.</p>
            <Link className="button button-dark" href="/catalogue">Browse the catalogue</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-lines" aria-label="Items in your cart">
              {items.map((item) => (
                <article className="cart-line" key={item.id}>
                  <div className="cart-line-image">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        unoptimized
                        sizes="100px"
                        style={{
                          objectPosition: item.imagePosition ?? '50% 49%',
                          filter: item.imageBrighten ? 'brightness(1.8) contrast(1.06)' : undefined,
                        }}
                      />
                    ) : (
                      <span className="cart-line-image-placeholder">TEE&apos;S</span>
                    )}
                  </div>
                  <div className="cart-line-details">
                    <h2>{item.name}</h2>
                    {item.size && <p className="cart-line-size">Selected size: <strong>{item.size}</strong></p>}
                    <p>{formatRand(item.price)} each</p>
                    <div className="cart-line-controls">
                      <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => setQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => setQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                      </div>
                      <button className="cart-remove" type="button" onClick={() => removeItem(item.id)}><Trash2 size={14} aria-hidden="true" /> Remove</button>
                    </div>
                  </div>
                  <strong className="cart-line-total">{formatRand(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
            <aside className="cart-summary" aria-label="Order summary">
              <h2>Order summary</h2>
              <label htmlFor="customer-name">Your name</label>
              <input id="customer-name" name="customerName" autoComplete="name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Enter your name" />
              <div className="cart-subtotal"><span>Order Total</span><strong>{formatRand(subtotal)}</strong></div>
              <p className="cart-shipping-note">Collection and delivery are arranged separately. Please confirm availability with Tee when sending your WhatsApp order.</p>
              {items.some((item) => item.id.includes('ebook') || item.id.includes('baking-journal')) && (
                <p className="ebook-policy-notice ebook-policy-notice-cart" role="note">
                  <strong>eBook Policy:</strong> Please save your eBook safely once received — if a purchased eBook is lost, no new copy will be sent to you.
                </p>
              )}
              <a className={`button button-dark cart-checkout${customerName.trim() ? '' : ' is-disabled'}`} href={customerName.trim() ? checkoutHref : undefined} target="_blank" rel="noreferrer" aria-disabled={!customerName.trim()} onClick={(event) => { if (!customerName.trim()) { event.preventDefault(); document.getElementById('customer-name')?.focus() } }}>
                Send Order via WhatsApp
              </a>
            </aside>
          </div>
        )}
      </div>
    </section>
  )
}
