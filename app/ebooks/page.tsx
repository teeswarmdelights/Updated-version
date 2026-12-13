import type { Metadata } from 'next'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import { CatalogueShop } from '@/components/catalogue-shop'

export const metadata: Metadata = {
  title: "Recipe eBooks | Tee's Warm Delights",
  description: 'Digital recipe collections and baking journals from Tee’s Warm Delights.',
}

export default function EbooksPage() {
  return (
    <BakeryPageFrame>
      <CatalogueShop view="ebooks" />
    </BakeryPageFrame>
  )
}
