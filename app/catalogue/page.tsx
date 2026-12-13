import type { Metadata } from 'next'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import { CatalogueShop } from '@/components/catalogue-shop'

export const metadata: Metadata = {
  title: "Baked Goods | Tee's Warm Delights",
  description: 'Browse freshly baked biscuits, scones and queen cakes from Tee’s Warm Delights.',
}

export default function CataloguePage() {
  return <BakeryPageFrame><CatalogueShop view="baked-goods" /></BakeryPageFrame>
}
