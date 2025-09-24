import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import Filters from './Filters'

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ category: 'all', sort: 'relevance', minPrice: 0, maxPrice: 0 })

  useEffect(() => {
    setLoading(true)
    fetch('https://dummyjson.com/products?limit=100')
      .then(r => r.json())
      .then(data => {
        setProducts(data.products || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const categories = Array.from(new Set((products || []).map(p => p?.category).filter(Boolean))).sort()

  function applyFilters(list) {
    if (!Array.isArray(list)) return []
    let res = list
    if (query && String(query).trim() !== '') {
      const q = String(query).toLowerCase()
      res = res.filter(p => (p?.title || '').toLowerCase().includes(q) || (p?.brand || '').toLowerCase().includes(q))
    }
    if (filters.category !== 'all') res = res.filter(p => p.category === filters.category)
      if (filters.gadgets) {
        const keywords = ['phone','mobile','samsung','iphone','laptop','notebook','watch','headset','headphones','camera','charger','keyboard','mouse','tablet','speaker','earbud','earbuds','accessory','gadget']
        res = res.filter(p => {
          const text = ((p?.title || '') + ' ' + (p?.brand || '') + ' ' + (p?.description || '')).toLowerCase()
          return keywords.some(k => text.includes(k))
        })
      }
    if (filters.minPrice) res = res.filter(p => p.price >= filters.minPrice)
    if (filters.maxPrice) res = res.filter(p => p.price <= filters.maxPrice)
    if (filters.sort === 'price-asc') res = res.slice().sort((a,b)=>a.price-b.price)
    if (filters.sort === 'price-desc') res = res.slice().sort((a,b)=>b.price-a.price)
    if (filters.sort === 'rating') res = res.slice().sort((a,b)=>b.rating-a.rating)
    return res
  }

  const visible = applyFilters(products)

  return (
    <div className="container">
      <div className="sidebar">
        <Filters
          products={products}
          categories={categories}
          filters={filters}
          setFilters={setFilters}
          query={query}
          setQuery={setQuery}
        />
      </div>
      <div className="content">
        <div className="toolbar">
          <h2>Products</h2>
          <div className="results-count">{loading ? 'Loading...' : `${visible.length} items`}</div>
        </div>

        <div className="grid">
          {visible.map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </div>
  )
}
