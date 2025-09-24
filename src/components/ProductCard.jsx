import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product, addToCart }) {
  const price = product.price

  return (
    <div className="card">
      <Link to={`/products/${product.id}`} className="card-media">
        <img src={product.thumbnail || product.images?.[0]} alt={product.title} />
      </Link>
      <div className="card-body">
        <Link to={`/products/${product.id}`} className="card-title">{product.title}</Link>
        <div className="card-sub">{product.brand} • {product.category}</div>
        <div className="card-price">
          <span className="price">${price}</span>
        </div>
        <div className="card-actions">
          <button onClick={() => addToCart(product)} className="btn">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
