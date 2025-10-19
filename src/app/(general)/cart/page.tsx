'use client'
import { useState } from "react";
import { products } from "../../Product-data";
import Link from "next/link";


export default function CartPage() {

  const [cartIds, setCartIds] = useState(['123', '345']);


  const cartProducts = cartIds.map(id => products.find(p => p.id === id)!);

  const handleUpdateCart = () => {
    setCartIds(['456', '789']); // Update cartIds with new values
  };

  return (
    <>
    <h1>shopping Cart</h1>
    {cartProducts.map(product => (
    <Link key={product.id} href={'/products/' + product.id} className="border p-4 mb-4">
    <h2 className="text-xl font-bold">{product.name}</h2>
    <p>{product.description}</p>
    <p>Price: ${product.price}</p>
    </Link>
  ))}

    <button onClick={handleUpdateCart}>Update Cart</button>
  </>
  )
}

