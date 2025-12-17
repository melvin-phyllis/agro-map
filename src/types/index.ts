// Shape of a product returned by the API
export type ProductType = {
  id: number
  title: string
  price: number
  category: {
    id: number
    name: string
    slug: string
    image: string
    creationAt: string
    updatedAt: string
  }
  images: string[]
}
