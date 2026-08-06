export interface Category {
  id: string
  name: string
  description?: string | null
  image?: string | null
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  calories: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  sodium: number
  stock: number
  featured: boolean
  categoryId: string
  category: Category
  createdAt: string
  updatedAt: string
}

export interface ProductFilters {
  search: string
  category: string
  sort: string
}
