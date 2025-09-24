import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Checkout({ cart, clearCart }) {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const initialMethod = location?.state?.method || 'card'
  const [method, setMethod] = useState(initialMethod)

  const total = cart.reduce((s,p)=>s + p.price * p.qty, 0)

  function submit(e){
    e.preventDefault()
    clearCart()
    navigate('/')
    alert(`Thank you ${name}! Order placed — total $${total}`)
  }

  return (
    <div className="container">
      <h2>Checkout</h2>
  <form className="checkout" onSubmit={submit}>
        <div className="form-row">
          <label>Name</label>
          <input required value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Address</label>
          <textarea required value={address} onChange={e=>setAddress(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Order total</label>
          <div>${total}</div>
        </div>
        <div className="form-row">
          <label>Payment method</label>
          <div className="pay-methods">
            <label><input type="radio" name="pm" value="cod" checked={method==='cod'} onChange={()=>setMethod('cod')} /> Cash on Delivery</label>
          </div>
          {method === 'cod' && <div className="cod-note">You chose Cash on Delivery — pay when the courier arrives.</div>}
        </div>
        <button className="btn" type="submit">Place order</button>
      </form>
    </div>
  )
}
