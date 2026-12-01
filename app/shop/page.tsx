'use client'
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { categories, products } from '@/data/products'
import { ProductCard } from '@/components/shop/ProductCard'
export default function ShopPage() { const [category, setCategory] = useState('All'); const [query, setQuery] = useState(''); const filtered = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())), [category, query]); return <div className="page-shell"><div className="shop-heading"><div><p className="eyebrow">The collection</p><h1>Objects of character.</h1><p>Refined essentials for the everyday ritual.</p></div><label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search collection"/></label></div><div className="filter-row">{categories.map(item => <button className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="product-grid shop-grid">{filtered.map(product => <ProductCard key={product.id} product={product}/>)}</div></div> }
