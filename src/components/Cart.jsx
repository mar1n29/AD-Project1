import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart({ cart, updateQty, removeItem }) {
  const subtotal = cart.reduce((s,p)=>s + p.price * p.qty, 0)
  const navigate = useNavigate()
  return (
    <div className="cart-shell container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <div className="empty">Your cart is empty. <Link to="/">Browse products</Link></div>
      ) : (
        <div className="cart-grid">
          <div className="items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.thumbnail || item.images?.[0]} alt="" />
                <div className="ci-body">
                  <div className="ci-title">{item.title}</div>
                  <div className="ci-meta">
                    <span className="ci-price">${item.price}</span>
                    <label className="qty-label">Qty</label>
                    <input className="qty-input" type="number" min="0" value={item.qty} onChange={e=>updateQty(item.id, Number(e.target.value))} />
                    <button className="btn btn-remove" onClick={()=>removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="summary">
            <div className="summary-row">Subtotal: <strong>${subtotal}</strong></div>
            <Link to="/checkout" className="btn">Proceed to Checkout</Link>
           
          </aside>
        </div>
      )}
    </div>
  )
}
