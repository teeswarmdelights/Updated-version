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
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_20.32.53_fa0ccea4.jpeg',
    alt: '3L box of assorted biscuits in eight flavours from Tee’s Warm Delights',
    category: 'assorted biscuits',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.54_3c6f5818.jpeg',
    alt: '3L window box of Tee’s assorted choc creams biscuits',
    category: 'choc creams',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.30_d773a8ca.jpeg',
    alt: 'Tee’s assorted choc creams arranged on a white serving tray',
    category: 'choc creams',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.28_f0feec29.jpeg',
    alt: 'Freshly baked choc coconut creams in a white ceramic dish',
    category: 'choc creams',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.58_ff04507d.jpeg',
    alt: 'Golden milky shortbread squares arranged on a white tray',
    category: 'shortbread',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.29_96adb289.jpeg',
    alt: 'Crackled ginger biscuits freshly baked on a white tray',
    category: 'ginger biscuits',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.29__1__487377d5.jpeg',
    alt: 'Soft coconut-dusted snowballs cooling on a wire rack',
    category: 'snowballs',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_01.21.34_55072033.jpeg',
    alt: 'Golden coconut scones arranged neatly on a black serving tray',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.32_98b8018d.jpeg',
    alt: 'A 20L bucket of assorted scones in three flavours',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.44__2__e4ec3352.jpeg',
    alt: 'Freshly baked orange cinnamon scones packed in a lined box',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.44_3608e7ae.jpeg',
    alt: 'Golden lemon blueberry scones filled in a green bucket',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.45_f0b9b74a.jpeg',
    alt: 'Warm golden apple cinnamon scones in a green bucket',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.48__1__0c5bb466.jpeg',
    alt: 'Square golden vanilla custard scones stacked on a wooden tray',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.49__1__9265296d.jpeg',
    alt: 'Golden glazed lemon poppyseed scones on a baking sheet',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.49_f366fedb.jpeg',
    alt: 'Vanilla custard and condensed milk scones in a white ceramic dish',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.47_ffea2a5e.jpeg',
    alt: 'Five golden freshly baked queen cakes cooling on a wire rack',
    category: 'queen cakes',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.47__1__17b376a2.jpeg',
    alt: 'Overhead view of golden lemon blueberry scones in a green bucket',
    category: 'scones',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.56_d5a43063.jpeg',
    alt: 'A white platter of assorted signature biscuits from Tee’s Warm Delights',
    category: 'assorted biscuits',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.39.07_84bfafda.jpeg',
    alt: 'Rich double chocolate chip muffins freshly baked in a muffin tin',
    category: 'muffins',
    position: '50% 50%',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.39.05_c24579ca.jpeg',
    alt: 'Golden crumble-topped lemon blueberry muffins served on a dark platter',
    category: 'muffins',
    position: '50% 50%',
  },
]

export const physicalBookCover = {
  src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_13.20.47_ff9bbdad.jpeg',
  alt: 'The Ultimate Biscuit Collection — 20 Signature Biscuit Recipes physical recipe book cover',
  position: '50% 50%',
  brighten: false,
}

export const ebookCovers = {
  biscuitEbook: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.56_d5a43063.jpeg',
    alt: 'Biscuit Ebook — 20 homemade biscuit recipes',
    position: '50% 50%',
    brighten: false,
  },
  sconesEbook: {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.55_57e8c4f3.jpeg',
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
  '/assets/aistudio/WhatsApp_Image_2026-12-09_at_20.32.53_fa0ccea4.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.54_3c6f5818.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.30_d773a8ca.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.28_f0feec29.jpeg': { width: 720, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.58_ff04507d.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.29_96adb289.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.29__1__487377d5.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-07_at_01.21.34_55072033.jpeg': { width: 720, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.35.32_98b8018d.jpeg': { width: 1066, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.44__2__e4ec3352.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.44_3608e7ae.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.45_f0b9b74a.jpeg': { width: 1016, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.48__1__0c5bb466.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.49__1__9265296d.jpeg': { width: 720, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.49_f366fedb.jpeg': { width: 1058, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.47_ffea2a5e.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.51.47__1__17b376a2.jpeg': { width: 1037, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.56_d5a43063.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.39.07_84bfafda.jpeg': { width: 1980, height: 3520 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_17.39.05_c24579ca.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-10_at_13.20.47_ff9bbdad.jpeg': { width: 1145, height: 1374 },
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.23.55_57e8c4f3.jpeg': { width: 960, height: 1280 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.27__1__91aec218.jpeg': { width: 736, height: 1041 },
  '/assets/aistudio/WhatsApp_Image_2026-12-12_at_03.45.27__2__4029ef18.jpeg': { width: 736, height: 1041 },
}

export function getProductImageDimensions(src: string) {
  return productImageDimensions[src] ?? { width: 738, height: 980 }
}
