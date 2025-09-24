import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ProductDetails({ addToCart }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(`https://dummyjson.com/products/${id}`)
      .then(r=>r.json())
      .then(setProduct)
      .catch(console.error)
      .finally(()=>setLoading(false))
  }, [id])

  if (loading) return <div className="detail-shell">Loading...</div>
  if (!product) return <div className="detail-shell">Product not found</div>

  const price = product.price

  return (
    <div className="detail-shell">
      <Link to="/" className="back">← Back to products</Link>
      <div className="detail">
        <div className="gallery">
          {product.images?.map((src,i)=> <img key={i} src={src} alt={product.title} />)}
        </div>
        <div className="info">
          <h1>{product.title}</h1>
          <div className="meta">{product.brand} • {product.category} • {product.rating} ★</div>
          <p className="desc">{product.description}</p>
          <div className="price">${price}</div>
          <div className="stock">Stock: {product.stock}</div>
          <div className="actions">
            <button className="btn" onClick={()=>addToCart(product)}>Add to cart</button>
            <Link to="/cart" className="btn btn-ghost">Go to cart</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
