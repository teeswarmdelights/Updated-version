import { galleryPhotos } from '@/lib/product-gallery'

export type ProductKind = 'biscuits' | 'muffins' | 'scones' | 'queen-cakes' | 'snowballs' | 'treats'

export type DelightSection = {
  eyebrow: string
  heading: string
  body: string
}

export type BakeryProduct = {
  slug: string
  kind: ProductKind
  title: string
  note: string
  image: string
  position: string
  scale: number
  brighten?: boolean
  alt: string
  description: string
  varieties: string
  sections: [DelightSection, DelightSection, DelightSection, DelightSection]
}

function buildDelight(product: {
  slug: string
  kind: ProductKind
  title: string
  note: string
  photoIndex: number
  description: string
  varieties: string
}): BakeryProduct {
  const photo = galleryPhotos[product.photoIndex]
  return {
    slug: product.slug,
    kind: product.kind,
    title: product.title,
    note: product.note,
    image: photo.src,
    position: photo.position ?? '50% 49%',
    scale: 1,
    brighten: photo.brighten,
    alt: photo.alt,
    description: product.description,
    varieties: product.varieties,
    sections: [
      { eyebrow: 'FRESH FROM TEE’S KITCHEN', heading: product.title, body: product.description },
      {
        eyebrow: 'MADE WITH CARE',
        heading: 'A homemade favourite',
        body: `Baked in small batches in Tee’s kitchen, ${product.title.toLowerCase()} are made for slow tea times, celebrations and sharing.`,
      },
      { eyebrow: 'CHOOSE YOUR SIZE', heading: 'Options for every table', body: product.varieties },
      {
        eyebrow: 'MAKE IT A TREAT',
        heading: 'Good things, made with love.',
        body: 'Browse the catalogue or 2026 menu to select your box or bucket size, or message Tee on WhatsApp to arrange an order.',
      },
    ],
  }
}

export const bakeryProducts: BakeryProduct[] = [
  buildDelight({
    slug: 'assorted-biscuits',
    kind: 'biscuits',
    title: 'Assorted biscuits',
    note: '8 flavours baked to share',
    photoIndex: 0,
    description: 'An eight-flavour biscuit box filled with Tee’s signature homemade classics, packed neatly for tea tables and gifting.',
    varieties: 'Available in 3L Box (R350), 6L Box (R650), 10L Bucket (R1,050) and 20L Bucket (R1,950).',
  }),
  buildDelight({
    slug: 'tees-assorted-choc-creams',
    kind: 'biscuits',
    title: "Tee's assorted choc creams",
    note: 'Rich chocolate, vanilla and red velvet creams',
    photoIndex: 1,
    description: 'Four luscious cream-filled biscuit varieties presented in Tee’s signature sharing box.',
    varieties: 'Available in 3L Box (R500), 6L Box (R900), 10L Bucket (R1,400) and 20L Bucket (R2,600).',
  }),
  buildDelight({
    slug: 'choc-coconut-creams',
    kind: 'biscuits',
    title: 'Choc coconut creams',
    note: 'Crisp oat-coconut crunch with a choc filling',
    photoIndex: 3,
    description: 'Golden toasted coconut biscuits sandwiched together with a smooth chocolate cream centre.',
    varieties: 'Available in 3L Box (R450), 6L Box (R850), 10L Bucket (R1,350) and 20L Bucket (R2,100).',
  }),
  buildDelight({
    slug: 'shortbread-biscuits',
    kind: 'biscuits',
    title: 'Milky shortbread',
    note: 'Golden, buttery little squares',
    photoIndex: 4,
    description: 'Melt-in-the-mouth golden milky shortbread squares with a delicate crumb, baked fresh in small batches.',
    varieties: 'Available in 3L Box (R300), 6L Box (R550), 10L Bucket (R900) and 20L Bucket (R1,650).',
  }),
  buildDelight({
    slug: 'ginger-biscuits',
    kind: 'biscuits',
    title: 'Ginger biscuits',
    note: 'Warm spice and a crisp bite',
    photoIndex: 5,
    description: 'Crackled ginger snaps with a warm spice aroma and satisfying crunch.',
    varieties: 'Available in 3L Box (R300) and 6L Box (R550).',
  }),
  buildDelight({
    slug: 'scones',
    kind: 'scones',
    title: 'Plain & flavoured scones',
    note: 'Coconut, berry, custard, citrus & assorted',
    photoIndex: 10,
    description: 'Golden, tender scones baked across eight flavours plus 3-flavour assorted sharing containers.',
    varieties: 'Coconut, apple cinnamon, lemon blueberry, lemon poppyseed, vanilla custard, orange cinnamon, vanilla custard & condensed milk, plain, and 3-flavour assorted scones.',
  }),
  buildDelight({
    slug: 'queen-cakes',
    kind: 'queen-cakes',
    title: 'Queen cakes',
    note: 'Small golden cakes for tea tables',
    photoIndex: 15,
    description: 'Soft, golden-crowned homemade queen cakes baked in parchment cups for sharing and celebrations.',
    varieties: 'Available in 3L Box (R300), 6L Box (R550), 10L Bucket (R850) and 20L Bucket (R1,600).',
  }),
  buildDelight({
    slug: 'snowballs',
    kind: 'snowballs',
    title: 'Snowballs with cream',
    note: 'Soft, coconut-dusted and filled with cream',
    photoIndex: 6,
    description: 'Pillowy pink-dipped sponge snowballs rolled generously in coconut and filled with fresh cream.',
    varieties: 'Available in 3L Box (R280) and 6L Box (R520).',
  }),
  buildDelight({
    slug: 'chocolate-muffins',
    kind: 'muffins',
    title: 'Chocolate muffins',
    note: 'Rich cocoa & chocolate chip muffins',
    photoIndex: 18,
    description: 'Deep, moist homemade chocolate muffins loaded with melted chocolate chips for tea tables and celebrations.',
    varieties: 'Available in 3L Box (R320), 5L Bucket (R500), 10L Bucket (R900) and 20L Bucket (R1,650).',
  }),
  buildDelight({
    slug: 'lemon-blueberry-muffins',
    kind: 'muffins',
    title: 'Lemon blueberry muffins',
    note: 'Zesty lemon & berry crumble muffins',
    photoIndex: 19,
    description: 'Golden bakery muffins bursting with juicy blueberries, bright lemon flavour and a crisp streusel crumble top.',
    varieties: 'Available in 3L Box (R370), 5L Bucket (R580), 10L Bucket (R1,050) and 20L Bucket (R1,950).',
  }),
]

export function getBakeryProduct(slug: string) {
  return bakeryProducts.find((product) => product.slug === slug)
}
