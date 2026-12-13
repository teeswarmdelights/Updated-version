import { ebookCovers, physicalBookCover, productImageByCategory } from '@/lib/product-gallery'

export type CatalogueCategoryId = 'limited-edition-book' | 'biscuits' | 'muffins' | 'scones-baked-goods' | 'recipe-ebooks'

export type CatalogueSizeOption = {
  label: string
  price: string
  amount: number
}

export type CatalogueProduct = {
  slug: string
  category: CatalogueCategoryId
  name: string
  description: string
  price: string
  sizes?: CatalogueSizeOption[]
  image: string
  imagePosition?: string
  imageScale?: number
  imageBrighten?: boolean
  imageAlt: string
  recipeCount?: number
  digital?: boolean
  physicalLimited?: {
    releaseNote: string
    editionNote: string
    badge: string
  }
}

export type CatalogueCategory = {
  id: CatalogueCategoryId
  heading: string
  intro: string
  products: CatalogueProduct[]
}

export const ultimateBiscuitBookProduct: CatalogueProduct = {
  slug: 'the-ultimate-biscuit-collection-book',
  category: 'limited-edition-book',
  name: 'The Ultimate Biscuit Collection',
  description:
    "Physical collector's copy dropping in January. Features 20 signature biscuit recipes, step-by-step methods, and baking & storage guides by Tiyiselani Maluleke. Strictly limited to 200 copies — pre-order now.",
  price: 'R450,00',
  image: physicalBookCover.src,
  imagePosition: physicalBookCover.position,
  imageBrighten: physicalBookCover.brighten,
  imageAlt: physicalBookCover.alt,
  recipeCount: 20,
  physicalLimited: {
    badge: 'NEW PHYSICAL BOOK · PRE-ORDER',
    releaseNote: 'Dropping in January',
    editionNote: 'Only 200 copies will be made',
  },
}

export const catalogueCategories: CatalogueCategory[] = [
  {
    id: 'limited-edition-book',
    heading: 'New Release · Limited Edition Book',
    intro: 'Reserve your physical copy before the January launch — strictly limited to 200 printed copies.',
    products: [ultimateBiscuitBookProduct],
  },
  {
    id: 'biscuits',
    heading: 'Biscuits',
    intro: 'Homemade biscuits and cream-filled favourites from the 2026 price list.',
    products: [
      {
        slug: 'assorted-biscuits',
        category: 'biscuits',
        name: 'Assorted Biscuits (8 flavours)',
        description: 'Eight signature biscuit flavours packed neatly for tea tables, functions and gifting.',
        price: 'From R350',
        sizes: [
          { label: '3L Box', price: 'R350', amount: 350 },
          { label: '6L Box', price: 'R650', amount: 650 },
          { label: '10L Bucket', price: 'R1,050', amount: 1050 },
          { label: '20L Bucket', price: 'R1,950', amount: 1950 },
        ],
        image: productImageByCategory.assortedBiscuits,
        imagePosition: '50% 50%',
        imageAlt: '3L box of assorted biscuits in eight flavours from Tee’s Warm Delights',
      },
      {
        slug: 'tees-assorted-choc-creams',
        category: 'biscuits',
        name: "Tee's Assorted Choc Creams",
        description: 'Four rich cream-filled sandwich biscuit varieties including chocolate, vanilla and red velvet.',
        price: 'From R500',
        sizes: [
          { label: '3L Box', price: 'R500', amount: 500 },
          { label: '6L Box', price: 'R900', amount: 900 },
          { label: '10L Bucket', price: 'R1,400', amount: 1400 },
          { label: '20L Bucket', price: 'R2,600', amount: 2600 },
        ],
        image: productImageByCategory.assortedChocCreams,
        imagePosition: '50% 50%',
        imageAlt: '3L box of Tee’s assorted choc creams biscuits',
      },
      {
        slug: 'choc-coconut-creams',
        category: 'biscuits',
        name: 'Choc Coconut Creams',
        description: 'Crisp toasted coconut oat biscuits joined with a smooth chocolate cream filling.',
        price: 'From R450',
        sizes: [
          { label: '3L Box', price: 'R450', amount: 450 },
          { label: '6L Box', price: 'R850', amount: 850 },
          { label: '10L Bucket', price: 'R1,350', amount: 1350 },
          { label: '20L Bucket', price: 'R2,100', amount: 2100 },
        ],
        image: productImageByCategory.chocCoconutCreams,
        imagePosition: '50% 50%',
        imageAlt: 'Choc coconut creams sandwich biscuits in a white ceramic dish',
      },
      {
        slug: 'milky-shortbread',
        category: 'biscuits',
        name: 'Milky Shortbread',
        description: 'Buttery golden milky shortbread squares with a tender, crumbly bite.',
        price: 'From R300',
        sizes: [
          { label: '3L Box', price: 'R300', amount: 300 },
          { label: '6L Box', price: 'R550', amount: 550 },
          { label: '10L Bucket', price: 'R900', amount: 900 },
          { label: '20L Bucket', price: 'R1,650', amount: 1650 },
        ],
        image: productImageByCategory.shortbread,
        imagePosition: '50% 50%',
        imageAlt: 'Golden milky shortbread squares arranged on a white tray',
      },
      {
        slug: 'ginger-biscuits',
        category: 'biscuits',
        name: 'Ginger Biscuits',
        description: 'Crackled ginger snaps baked for warm spice and a crisp homemade finish.',
        price: 'From R300',
        sizes: [
          { label: '3L Box', price: 'R300', amount: 300 },
          { label: '6L Box', price: 'R550', amount: 550 },
        ],
        image: productImageByCategory.ginger,
        imagePosition: '50% 50%',
        imageAlt: 'Crackled ginger biscuits on a white serving tray',
      },
      {
        slug: 'snowballs-with-cream',
        category: 'biscuits',
        name: 'Snowballs with Cream',
        description: 'Soft pink sponge snowballs dusted in coconut and finished with cream.',
        price: 'From R280',
        sizes: [
          { label: '3L Box', price: 'R280', amount: 280 },
          { label: '6L Box', price: 'R520', amount: 520 },
        ],
        image: productImageByCategory.snowballs,
        imagePosition: '50% 50%',
        imageAlt: 'Soft coconut-dusted snowballs cooling on a wire rack',
      },
    ],
  },
  {
    id: 'muffins',
    heading: 'Muffins',
    intro: 'Freshly baked homemade muffins from the 2026 price list in Chocolate and Lemon Blueberry.',
    products: [
      {
        slug: 'chocolate-muffins',
        category: 'muffins',
        name: 'Chocolate Muffins',
        description: 'Rich, moist chocolate muffins studded with chocolate chips, freshly baked to order.',
        price: 'From R320',
        sizes: [
          { label: '3L Box', price: 'R320', amount: 320 },
          { label: '5L Bucket', price: 'R500', amount: 500 },
          { label: '10L Bucket', price: 'R900', amount: 900 },
          { label: '20L Bucket', price: 'R1,650', amount: 1650 },
        ],
        image: productImageByCategory.chocolateMuffins,
        imagePosition: '50% 50%',
        imageAlt: 'Rich double chocolate chip muffins freshly baked in a muffin tin',
      },
      {
        slug: 'lemon-blueberry-muffins',
        category: 'muffins',
        name: 'Lemon Blueberry Muffins',
        description: 'Tender lemon muffins bursting with blueberries and finished with a golden crumble topping.',
        price: 'From R370',
        sizes: [
          { label: '3L Box', price: 'R370', amount: 370 },
          { label: '5L Bucket', price: 'R580', amount: 580 },
          { label: '10L Bucket', price: 'R1,050', amount: 1050 },
          { label: '20L Bucket', price: 'R1,950', amount: 1950 },
        ],
        image: productImageByCategory.lemonBlueberryMuffins,
        imagePosition: '50% 50%',
        imageAlt: 'Golden crumble-topped lemon blueberry muffins served on a dark platter',
      },
    ],
  },
  {
    id: 'scones-baked-goods',
    heading: 'Scones & Baked Goods',
    intro: 'Freshly baked scones across signature flavours, 3-flavour sharing containers, and golden queen cakes.',
    products: [
      {
        slug: 'assorted-scones-3-flavours',
        category: 'scones-baked-goods',
        name: 'Assorted Scones (3 Flavours)',
        description: 'A generous mix of three freshly baked scone flavours for gatherings and tea tables.',
        price: 'From R550',
        sizes: [
          { label: '6L Box', price: 'R550', amount: 550 },
          { label: '10L Bucket', price: 'R850', amount: 850 },
          { label: '20L Bucket', price: 'R1,600', amount: 1600 },
        ],
        image: productImageByCategory.assortedScones,
        imagePosition: '50% 50%',
        imageAlt: 'A 20L bucket filled with assorted scones in three flavours',
      },
      {
        slug: 'coconut-scones',
        category: 'scones-baked-goods',
        name: 'Coconut Scones',
        description: 'Fluffy, golden coconut scones baked fresh to order.',
        price: 'From R300',
        sizes: [
          { label: '3L Box', price: 'R300', amount: 300 },
          { label: '6L Box', price: 'R480', amount: 480 },
          { label: '10L Bucket', price: 'R750', amount: 750 },
          { label: '20L Bucket', price: 'R1,400', amount: 1400 },
        ],
        image: productImageByCategory.coconutScones,
        imagePosition: '50% 50%',
        imageAlt: 'Golden coconut scones arranged on a black serving tray',
      },
      {
        slug: 'apple-cinnamon-scones',
        category: 'scones-baked-goods',
        name: 'Apple Cinnamon Scones',
        description: 'Warm apple and gentle cinnamon spice baked into tender golden scones.',
        price: 'From R310',
        sizes: [
          { label: '3L Box', price: 'R310', amount: 310 },
          { label: '6L Box', price: 'R500', amount: 500 },
          { label: '10L Bucket', price: 'R780', amount: 780 },
          { label: '20L Bucket', price: 'R1,450', amount: 1450 },
        ],
        image: productImageByCategory.appleCinnamonScones,
        imagePosition: '50% 50%',
        imageAlt: 'Warm golden apple cinnamon scones in a green bucket',
      },
      {
        slug: 'lemon-blueberry-scones',
        category: 'scones-baked-goods',
        name: 'Lemon Blueberry Scones',
        description: 'Bright zesty lemon scones studded with juicy blueberries.',
        price: 'From R300',
        sizes: [
          { label: '3L Box', price: 'R300', amount: 300 },
          { label: '6L Box', price: 'R480', amount: 480 },
          { label: '10L Bucket', price: 'R750', amount: 750 },
          { label: '20L Bucket', price: 'R1,400', amount: 1400 },
        ],
        image: productImageByCategory.lemonBlueberryScones,
        imagePosition: '50% 50%',
        imageAlt: 'Golden lemon blueberry scones filled in a green bucket',
      },
      {
        slug: 'lemon-poppyseed-scones',
        category: 'scones-baked-goods',
        name: 'Lemon Poppyseed Scones',
        description: 'Soft square scones fragrant with fresh lemon zest and toasted poppyseeds.',
        price: 'From R290',
        sizes: [
          { label: '3L Box', price: 'R290', amount: 290 },
          { label: '6L Box', price: 'R460', amount: 460 },
          { label: '10L Bucket', price: 'R720', amount: 720 },
          { label: '20L Bucket', price: 'R1,350', amount: 1350 },
        ],
        image: productImageByCategory.lemonPoppyseedScones,
        imagePosition: '50% 50%',
        imageAlt: 'Golden glazed lemon poppyseed scones on a baking sheet',
      },
      {
        slug: 'vanilla-custard-scones',
        category: 'scones-baked-goods',
        name: 'Vanilla Custard Scones',
        description: 'Rich, velvety vanilla custard scones with a golden crust and delicate crumb.',
        price: 'From R290',
        sizes: [
          { label: '3L Box', price: 'R290', amount: 290 },
          { label: '6L Box', price: 'R460', amount: 460 },
          { label: '10L Bucket', price: 'R720', amount: 720 },
          { label: '20L Bucket', price: 'R1,350', amount: 1350 },
        ],
        image: productImageByCategory.vanillaCustardScones,
        imagePosition: '50% 50%',
        imageAlt: 'Square golden vanilla custard scones stacked on a wooden tray',
      },
      {
        slug: 'orange-cinnamon-scones',
        category: 'scones-baked-goods',
        name: 'Orange Cinnamon Scones',
        description: 'Citrusy orange peel paired with cosy cinnamon warmth in every golden scone.',
        price: 'From R300',
        sizes: [
          { label: '3L Box', price: 'R300', amount: 300 },
          { label: '6L Box', price: 'R500', amount: 500 },
          { label: '10L Bucket', price: 'R750', amount: 750 },
          { label: '20L Bucket', price: 'R1,400', amount: 1400 },
        ],
        image: productImageByCategory.orangeCinnamonScones,
        imagePosition: '50% 50%',
        imageAlt: 'Freshly baked orange cinnamon scones packed in a lined box',
      },
      {
        slug: 'vanilla-custard-condensed-milk-scones',
        category: 'scones-baked-goods',
        name: 'Vanilla Custard & Condensed Milk Scones',
        description: 'Extra-rich vanilla custard scones sweetened with creamy condensed milk.',
        price: 'From R320',
        sizes: [
          { label: '3L Box', price: 'R320', amount: 320 },
          { label: '6L Box', price: 'R520', amount: 520 },
          { label: '10L Bucket', price: 'R800', amount: 800 },
          { label: '20L Bucket', price: 'R1,500', amount: 1500 },
        ],
        image: productImageByCategory.vanillaCustardCondensedMilkScones,
        imagePosition: '50% 50%',
        imageAlt: 'Vanilla custard and condensed milk scones in a white ceramic dish',
      },
      {
        slug: 'queen-cakes',
        category: 'scones-baked-goods',
        name: 'Queen Cakes',
        description: 'Small, tender golden queen cakes baked for tea-time, celebrations and gifting.',
        price: 'From R300',
        sizes: [
          { label: '3L Box', price: 'R300', amount: 300 },
          { label: '6L Box', price: 'R550', amount: 550 },
          { label: '10L Bucket', price: 'R850', amount: 850 },
          { label: '20L Bucket', price: 'R1,600', amount: 1600 },
        ],
        image: productImageByCategory.queenCakes,
        imagePosition: '50% 50%',
        imageAlt: 'Five golden freshly baked queen cakes cooling on a wire rack',
      },
    ],
  },
  {
    id: 'recipe-ebooks',
    heading: 'Recipe eBooks',
    intro: 'Digital recipe collections and baking journals from Tee’s Warm Delights.',
    products: [
      {
        slug: 'biscuit-ebook',
        category: 'recipe-ebooks',
        name: 'Biscuit Ebook',
        description: 'Digital collection featuring 20 delicious homemade biscuit recipes from Tee’s kitchen.',
        price: 'R200',
        image: ebookCovers.biscuitEbook.src,
        imagePosition: ebookCovers.biscuitEbook.position,
        imageBrighten: ebookCovers.biscuitEbook.brighten,
        imageAlt: ebookCovers.biscuitEbook.alt,
        recipeCount: 20,
        digital: true,
      },
      {
        slug: 'scones-ebook',
        category: 'recipe-ebooks',
        name: 'Scones Ebook',
        description: 'Digital scone recipe guide from Tee’s kitchen for soft, golden homemade scones.',
        price: 'R150',
        image: ebookCovers.sconesEbook.src,
        imagePosition: ebookCovers.sconesEbook.position,
        imageBrighten: ebookCovers.sconesEbook.brighten,
        imageAlt: ebookCovers.sconesEbook.alt,
        digital: true,
      },
      {
        slug: 'the-baking-journal',
        category: 'recipe-ebooks',
        name: 'The Baking Journal',
        description: 'Baking recipes for beginners — special recipes bringing culinary adventures to your doorstep.',
        price: 'R350',
        image: ebookCovers.bakingJournal.src,
        imagePosition: ebookCovers.bakingJournal.position,
        imageBrighten: ebookCovers.bakingJournal.brighten,
        imageAlt: ebookCovers.bakingJournal.alt,
        digital: true,
      },
      {
        slug: 'the-baking-journal-2',
        category: 'recipe-ebooks',
        name: 'The Baking Journal 2',
        description: 'Baking recipes for beginners — 61 special recipes and your trusted guide to tasty treats.',
        price: 'R450',
        image: ebookCovers.bakingJournal2.src,
        imagePosition: ebookCovers.bakingJournal2.position,
        imageBrighten: ebookCovers.bakingJournal2.brighten,
        imageAlt: ebookCovers.bakingJournal2.alt,
        recipeCount: 61,
        digital: true,
      },
    ],
  },
]

export const catalogueProducts = catalogueCategories.flatMap((category) => category.products)

export function getCatalogueProduct(slug: string) {
  return catalogueProducts.find((product) => product.slug === slug)
}

export function getProductWhatsAppUrl(product: CatalogueProduct, selectedSize?: CatalogueSizeOption) {
  if (product.physicalLimited) {
    const message = `Hello Tee's Warm Delights! I would like to pre-order "${product.name}" (Physical Limited Edition — ${product.physicalLimited.releaseNote}, ${product.physicalLimited.editionNote}) at ${product.price}. Please assist me (collection/delivery to be arranged separately).`
    return `https://wa.me/27678106965?text=${encodeURIComponent(message)}`
  }
  const sizePart = selectedSize ? ` (${selectedSize.label})` : ''
  const pricePart = selectedSize ? selectedSize.price : product.price
  const message = `Hello Tee's Warm Delights. I would like to enquire about ordering ${product.name}${sizePart} at ${pricePart}. Please assist me (collection/delivery to be arranged separately).`
  return `https://wa.me/27678106965?text=${encodeURIComponent(message)}`
}
