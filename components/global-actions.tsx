'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/components/cart-provider'

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.26-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.58 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.21.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  )
}

export function CartLink({ className = '' }: { className?: string }) {
  const { count } = useCart()
  return (
    <Link className={`cart-nav-link ${className}`} href="/cart" aria-label={`Shopping cart, ${count} items`}>
      <ShoppingBag size={16} strokeWidth={1.7} aria-hidden="true" />
      <span>Cart</span>
      <span className="cart-count" aria-live="polite">{count}</span>
    </Link>
  )
}

export function MobileWhatsAppLink() {
  return (
    <a className="mobile-whatsapp-link" href="https://wa.me/27678106965" target="_blank" rel="noreferrer" aria-label="Ask Tee About This on WhatsApp" title="Ask Tee About This">
      <WhatsAppIcon size={18} />
    </a>
  )
}

export function FloatingWhatsApp() {
  return (
    <a className="whatsapp-float" href="https://wa.me/27678106965" target="_blank" rel="noreferrer" aria-label="Ask Tee about this on WhatsApp">
      <WhatsAppIcon size={19} />
      <span>Ask Tee About This</span>
    </a>
  )
}
