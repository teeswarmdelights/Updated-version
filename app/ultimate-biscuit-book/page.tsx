import type { Metadata } from 'next'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import { CatalogueProductDetail } from '@/components/catalogue-product-detail'
import { ultimateBiscuitBookProduct } from '@/lib/catalogue-products'

export const metadata: Metadata = {
  title: "Ultimate Biscuit Book (Pre-Order) | Tee's Warm Delights",
  description:
    'Pre-order The Ultimate Biscuit Collection physical recipe book by Tiyiselani Maluleke — dropping in January, strictly limited to 200 copies.',
}

export default function UltimateBiscuitBookPage() {
  return (
    <BakeryPageFrame>
      <CatalogueProductDetail product={ultimateBiscuitBookProduct} />
    </BakeryPageFrame>
  )
}
