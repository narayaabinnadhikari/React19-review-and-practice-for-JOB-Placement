import React from 'react'
import { useState } from 'react'

function ShoppingList() {
    const [items, setItems] = useState([])
    const[name, setName] = useState('')
    const[quantity, setQuantity] = useState('')
    const[price, setPrice] = useState('')

    function handleSubmit(e) {
        e.preventDefault();
        if(!name || !quantity ) return;

        const newItem = {
            name, quantity: parseInt(quantity), 
            price: parseInt(price)
        }
        setItems((oldItems)=> [...oldItems, newItem])

        setName('')
        setQuantity('')
        setPrice('')

    }
  return (
    <div>
        <h2 style={{textDecoration:'underline'}}>Shopping List:</h2>
        <form onSubmit={handleSubmit}>
            <label>Item Name:
                 <input type='text' placeholder='Name...' value={name} onChange={(e) =>setName(e.target.value)} />
            </label>
            <label>Quantity:
                <input type='number'  value={quantity} onChange={(e) =>setQuantity(e.target.value)} />
            </label>
            <label>Price:
                <input type='number' name='price' value={price} onChange={(e) =>setPrice(e.target.value)}  />
            </label>
            <button type="submit">Add New ITEM </button>
        </form>
        <ol>
            {items.map((item, i)=> (
                <li key={i}>
                    {item.name} - costs {item.price}, We only have {item.quantity} left.
                </li>
            ))
            }
        </ol>
    </div>
  )
}

export default ShoppingList