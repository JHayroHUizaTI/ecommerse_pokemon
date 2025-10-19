
'use client';


import Image from 'next/image';
import Link from 'next/link';
import { Product } from './Product-data';
// import url  from 'next'; // Removed invalid import



export default function ProductsList({ products }:Readonly<{ products: Product[] }>) {
  return (
    <div className='flex justify-center flex-wrap gap-4  '>
      <h1 className='text-2xl font-bold mb-4 block '>Products List</h1>
    {products.map((product) => (
        <Link key={product.id} href={"/products/" + product.id} className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:shadow-lg transition-shadow">
        <Image
              src={'/' + product.imageUrl}
              alt="..." 
              width={150}
              height={150}
              className="object-cover rounded-md" // Cover the container, maintaining aspect ratio
            />
            <h2>{product.name}</h2>
            <p>Price: ${product.price}</p>
        </Link>
        ))}
    </div>
  )
}