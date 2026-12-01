export type Product = { id: string; name: string; category: string; price: number; rating: number; image: string; description: string; featured?: boolean; stock: number }
export type CartItem = Product & { quantity: number }
