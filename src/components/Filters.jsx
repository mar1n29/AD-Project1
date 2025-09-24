import React, { useMemo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Filters({ products = [], categories, filters, setFilters, query, setQuery }) {
  const navigate = useNavigate()
  const [focused, setFocused] = useState(false)
  const [input, setInput] = useState(query || '')
  const [searching, setSearching] = useState(false)

  useEffect(()=>{
    // debounce 3 seconds
    setSearching(true)
    const t = setTimeout(()=>{
      setQuery(input)
      setSearching(false)
    }, 1000)
    return ()=>{
      clearTimeout(t)
    }
  }, [input])

  const suggestions = useMemo(() => {
    const q = String(query || '').trim().toLowerCase()
    if (!q) return []
    return (products || []).filter(p => ((p?.title || '').toLowerCase().includes(q) || (p?.brand || '').toLowerCase().includes(q))).slice(0,6)
  }, [query, products])

  function goto(id){
    setFocused(false)
    setQuery('')
    navigate(`/products/${id}`)
  }

  return (
    <div className="filters">
      <div className="filter-group">
        <label><input type="checkbox" checked={!!filters.gadgets} onChange={e=>setFilters({...filters, gadgets: e.target.checked})} /> Gadgets & Accessories only</label>
      </div>
      <div className="search" onBlur={()=>setTimeout(()=>setFocused(false), 150)} onFocus={()=>setFocused(true)}>
  <input placeholder="Search products or brand" value={input} onChange={e=>setInput(e.target.value)} />
  {searching && <div className="searching">Searching...</div>}
        {focused && suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map(s=> (
              <li key={s.id} onMouseDown={()=>goto(s.id)}>
                <img src={s.thumbnail || s.images?.[0]} alt="" />
                <div className="s-text"><strong>{s.title}</strong><span className="s-meta">{s.brand} • ${s.price}</span></div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="filter-group">
        <label>Category</label>
        <select value={filters.category} onChange={e=>setFilters({...filters, category: e.target.value})}>
          <option value="all">All</option>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label>Sort</label>
        <select value={filters.sort} onChange={e=>setFilters({...filters, sort: e.target.value})}>
          <option value="relevance">Relevance</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Price min</label>
        <input type="number" value={filters.minPrice} onChange={e=>setFilters({...filters, minPrice: Number(e.target.value)})} />
      </div>

      <div className="filter-group">
        <label>Price max</label>
        <input type="number" value={filters.maxPrice} onChange={e=>setFilters({...filters, maxPrice: Number(e.target.value)})} />
      </div>
    </div>
  )
}
