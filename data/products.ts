import { Product } from '@/types/product'

export const products: Product[] = [
  { id:'atlas-watch', name:'The Atlas Watch', category:'Watches', price:289, rating:4.9, stock:12, featured:true, image:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85', description:'A precise, understated timepiece built for daily rituals and long horizons.' },
  { id:'noir-fragrance', name:'Noir Eau de Parfum', category:'Fragrances', price:145, rating:4.8, stock:24, featured:true, image:'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85', description:'Smoked cedar, amber and a quiet trace of vetiver. Distinctive without demanding attention.' },
  { id:'heritage-wallet', name:'Heritage Wallet', category:'Leather Goods', price:120, rating:4.7, stock:18, featured:true, image:'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85', description:'Full-grain leather, hand-finished edges and room for only what matters.' },
  { id:'frame-sunglasses', name:'Frame Sunglasses', category:'Accessories', price:165, rating:4.6, stock:9, featured:true, image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85', description:'Architectural acetate frames with a warm, considered silhouette.' },
  { id:'cavalier-belt', name:'Cavalier Belt', category:'Leather Goods', price:95, rating:4.8, stock:31, image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', description:'A dependable finishing detail in vegetable-tanned leather.' },
  { id:'field-cap', name:'Field Cap', category:'Accessories', price:68, rating:4.5, stock:15, image:'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85', description:'A structured cotton cap made for the everyday uniform.' },
]
export const categories = ['All', 'Watches', 'Fragrances', 'Leather Goods', 'Accessories']
export const getProduct = (id: string) => products.find((product) => product.id === id)
