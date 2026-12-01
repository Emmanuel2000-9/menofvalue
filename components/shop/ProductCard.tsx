'use client'
import Link from 'next/link'
import { ArrowUpRight, Plus } from 'lucide-react'
import { Product } from '@/types/product'
import { useCart } from '@/components/cart/cart-context'
export function ProductCard({ product }: { product: Product }) { const { addItem } = useCart(); return <article className="product-card"><Link href={`/product/${product.id}`} className="product-image"><img src={product.image} alt={product.name}/><span className="product-view">View <ArrowUpRight size={15}/></span></Link><div className="product-meta"><div><p className="eyebrow">{product.category}</p><h3>{product.name}</h3></div><button className="add-button" aria-label={`Add ${product.name} to cart`} onClick={() => addItem(product)}><Plus size={18}/></button></div><div className="product-foot"><span>${product.price}</span><span className="rating">★ {product.rating}</span></div></article> }
