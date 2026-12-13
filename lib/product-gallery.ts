export type GalleryCategory =
  | 'assorted biscuits'
  | 'choc creams'
  | 'shortbread'
  | 'ginger biscuits'
  | 'scones'
  | 'muffins'
  | 'queen cakes'
  | 'snowballs'

export type GalleryPhoto = {
  src: string
  alt: string
  category: GalleryCategory
  position?: string
  brighten?: boolean
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__3__45509282.jpeg',
    alt: '3L box of assorted biscuits in eight flavours from Tee’s Warm Delights',
    category: 'assorted biscuits',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.28__1__cbc8addf.jpeg',
    alt: '3L window box of Tee’s assorted choc creams biscuits',
    category: 'choc creams',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.23__3__7fa2a853.jpeg',
    alt: 'Tee’s assorted choc creams arranged on a white serving tray',
    category: 'choc creams',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.25__2__12a13aae.jpeg',
    alt: 'Freshly baked choc coconut creams in a white ceramic dish',
    category: 'choc creams',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.25__1__48eafc42.jpeg',
    alt: 'Golden milky shortbread squares arranged on a white tray',
    category: 'shortbread',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.24_fabe3ffb.jpeg',
    alt: 'Crackled ginger biscuits freshly baked on a white tray',
    category: 'ginger biscuits',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26_dcf35e87.jpeg',
    alt: 'Soft coconut-dusted snowballs cooling on a wire rack',
    category: 'snowballs',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.23__2__a4c2e970.jpeg',
    alt: 'Golden coconut scones arranged neatly on a black serving tray',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.28__2__6d30d0b8.jpeg',
    alt: 'A 20L bucket of assorted scones in three flavours',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.22__2__d6041fbe.jpeg',
    alt: 'Freshly baked orange cinnamon scones packed in a lined box',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.22_fbda6a30.jpeg',
    alt: 'Golden lemon blueberry scones filled in a green bucket',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.20_e1cc9875.jpeg',
    alt: 'Warm golden apple cinnamon scones in a green bucket',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.18__1__9af30a25.jpeg',
    alt: 'Square golden vanilla custard scones stacked on a wooden tray',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.18_2b344b83.jpeg',
    alt: 'Golden glazed lemon poppyseed scones on a baking sheet',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.14_cb606196.jpeg',
    alt: 'Vanilla custard and condensed milk scones in a white ceramic dish',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.19_5e1207d7.jpeg',
    alt: 'Five golden freshly baked queen cakes cooling on a wire rack',
    category: 'queen cakes',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.19__1__b10a9ef8.jpeg',
    alt: 'Overhead view of golden lemon blueberry scones in a green bucket',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__2__4356f976.jpeg',
    alt: 'A white platter of assorted signature biscuits from Tee’s Warm Delights',
    category: 'assorted biscuits',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.37.25_b2166c75.jpeg',
    alt: 'Rich double chocolate chip muffins freshly baked in a muffin tin',
    category: 'muffins',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.37.25__1__6edbf579.jpeg',
    alt: 'Golden crumble-topped lemon blueberry muffins served on a dark platter',
    category: 'muffins',
    position: '50% 50%',
  },
]

export const physicalBookCover = {
  src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__1__dae5fafa.jpeg',
  alt: 'The Ultimate Biscuit Collection — 20 Signature Biscuit Recipes physical recipe book cover',
  position: '50% 50%',
  brighten: false,
}

export const ebookCovers = {
  biscuitEbook: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__2__4356f976.jpeg',
    alt: 'Biscuit Ebook — 20 homemade biscuit recipes',
    position: '50% 50%',
    brighten: false,
  },
  sconesEbook: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.25_3c39ba80.jpeg',
    alt: 'Scones Ebook featuring golden blueberry scones',
    position: '50% 50%',
    brighten: false,
  },
  bakingJournal: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.27__1__91aec218.jpeg',
    alt: 'The Baking Journal — Baking recipes for beginners eBook cover',
    position: '50% 50%',
    brighten: false,
  },
  bakingJournal2: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.27__2__4029ef18.jpeg',
    alt: 'The Baking Journal 2 — Special baking recipes for beginners eBook cover',
    position: '50% 50%',
    brighten: false,
  },
}

export const teePortrait = {
  src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/608f42e1532631ef6893e586cbb80d8d-UtxzEw1mjCp5RsUJWeMzID9vGVW6zE.webp',
  alt: 'Tee enjoying a moment outdoors in a green garden',
}

export const teePortraitCloseup = {
  src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5424de2c8887bb3736c3b778acbe18ca-pkLBgdiwI5W3RP1QoaDi1qf609OECb.webp',
  alt: 'A close-up portrait of Tee outdoors',
}

export const productImageByCategory = {
  assortedBiscuits: galleryPhotos[0].src,
  assortedChocCreams: galleryPhotos[1].src,
  assortedChocCreamsTray: galleryPhotos[2].src,
  chocCoconutCreams: galleryPhotos[3].src,
  shortbread: galleryPhotos[4].src,
  ginger: galleryPhotos[5].src,
  snowballs: galleryPhotos[6].src,
  coconutScones: galleryPhotos[7].src,
  assortedScones: galleryPhotos[8].src,
  orangeCinnamonScones: galleryPhotos[9].src,
  lemonBlueberryScones: galleryPhotos[10].src,
  appleCinnamonScones: galleryPhotos[11].src,
  vanillaCustardScones: galleryPhotos[12].src,
  lemonPoppyseedScones: galleryPhotos[13].src,
  vanillaCustardCondensedMilkScones: galleryPhotos[14].src,
  queenCakes: galleryPhotos[15].src,
  chocolateMuffins: galleryPhotos[18].src,
  lemonBlueberryMuffins: galleryPhotos[19].src,
}

const productImageDimensions: Record<string, { width: number; height: number }> = {
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__3__45509282.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.28__1__cbc8addf.jpeg': { width: 738, height: 926 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.23__3__7fa2a853.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.25__2__12a13aae.jpeg': { width: 738, height: 1148 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.25__1__48eafc42.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.24_fabe3ffb.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26_dcf35e87.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.23__2__a4c2e970.jpeg': { width: 738, height: 1148 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.28__2__6d30d0b8.jpeg': { width: 738, height: 881 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.22__2__d6041fbe.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.22_fbda6a30.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.20_e1cc9875.jpeg': { width: 738, height: 926 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.18__1__9af30a25.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.18_2b344b83.jpeg': { width: 738, height: 1148 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.14_cb606196.jpeg': { width: 738, height: 890 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.19_5e1207d7.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.19__1__b10a9ef8.jpeg': { width: 738, height: 908 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__2__4356f976.jpeg': { width: 738, height: 943 },
  '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.37.25_b2166c75.jpeg': { width: 738, height: 1148 },
  '/assets/aistudio/WhatsApp_Image_2026-12-13_at_02.37.25__1__6edbf579.jpeg': { width: 738, height: 982 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.26__1__dae5fafa.jpeg': { width: 738, height: 882 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.25_3c39ba80.jpeg': { width: 738, height: 980 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.27__1__91aec218.jpeg': { width: 736, height: 1041 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.27__2__4029ef18.jpeg': { width: 736, height: 1041 },
}

export function getProductImageDimensions(src: string) {
  return productImageDimensions[src] ?? { width: 738, height: 980 }
}
