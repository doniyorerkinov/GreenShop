export type ProductSize = 'S' | 'M' | 'L' | 'XL'

export interface Product {
  id: number
  slug: string
  name: string
  category: string
  price: number
  oldPrice?: number
  image: string
  gallery: string[]
  isNew: boolean
  isSale: boolean
  rating: number
  reviewCount: number
  sizes: ProductSize[]
  shortDescription: string
  sku: string
  tags: string[]
}

const categories = [
  'House Plants',
  'Potter Plants',
  'Seeds',
  'Small Plants',
  'Big Plants',
  'Succulents',
  'Terrariums',
  'Gardening',
  'Accessories'
] as const

const imagePool = [
  '/images/products/african_violet.png',
  '/images/products/aluminum_plant.png',
  '/images/products/angel_wing_begonia.png',
  '/images/products/barberton_daisy.png',
  '/images/products/beach_spider_lily.png',
  '/images/products/birds_nest_fern.png',
  '/images/products/blushing_bromeliad.png',
  '/images/products/broadleaf_lady_palm.png',
  '/images/products/chinese_evergreen.png'
]

const baseNames = [
  'Barberton Daisy',
  'Angel Wing Begonia',
  'African Violet',
  'Beach Spider Lily',
  'Blushing Bromeliad',
  'Aluminum Plant',
  "Bird's Nest Fern",
  'Broadleaf Lady Palm',
  'Chinese Evergreen',
  'Dragon Tree',
  'Boston Fern',
  'Monstera Deliciosa',
  'Fiddle Leaf Fig',
  'Snake Plant',
  'Peace Lily',
  'Calathea Medallion',
  'Philodendron Birkin',
  'Pothos Marble Queen',
  'Aloe Vera',
  'Jade Plant',
  'Rubber Plant',
  'Anthurium Pink',
  'Dieffenbachia',
  'ZZ Plant',
  'Areca Palm',
  'Aglaonema Red',
  'Cactus Mix',
  'Hoya Carnosa',
  'Kalanchoe',
  'Lavender Herb Pot'
]

const sizeVariants: ProductSize[][] = [
  ['S', 'M'],
  ['M', 'L'],
  ['S', 'M', 'L'],
  ['M', 'L', 'XL'],
  ['S', 'M', 'L', 'XL']
]

const makeGallery = (start: number) =>
  Array.from({ length: 4 }, (_, offset) => imagePool[(start + offset) % imagePool.length])

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

export const products: Product[] = baseNames.map((name, index) => {
  const id = index + 1
  const basePrice = 39 + (index * 7) % 190
  const isSale = id % 4 === 0
  const isNew = id % 3 === 0 || id <= 6
  const price = Number((basePrice + (index % 2 ? 0.99 : 0)).toFixed(2))
  const oldPrice = isSale ? Number((price * 1.25).toFixed(2)) : undefined
  const category = categories[index % categories.length]
  const sizes = sizeVariants[index % sizeVariants.length]

  return {
    id,
    slug: `${slugify(name)}-${id}`,
    name,
    category,
    price,
    oldPrice,
    image: imagePool[index % imagePool.length],
    gallery: makeGallery(index),
    isNew,
    isSale,
    rating: 3 + (index % 3 === 0 ? 2 : 1),
    reviewCount: 8 + (index * 3) % 120,
    sizes,
    shortDescription:
      'The ceramic cylinder planters come with a wooden stand to help elevate your plants off the ground.',
    sku: `GS-${String(100000 + id * 73)}`,
    tags: ['Home', 'Garden', category]
  }
})

export const priceBounds = products.reduce(
  (acc, item) => {
    return {
      min: Math.min(acc.min, item.price),
      max: Math.max(acc.max, item.price)
    }
  },
  { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY }
)