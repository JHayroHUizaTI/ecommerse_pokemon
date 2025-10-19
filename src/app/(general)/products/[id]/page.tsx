import { products } from "@/app/Product-data"
import Link from 'next/link';
import NotFoundPage from "@/app/not-found";
import Image from 'next/image';

export default function ProductDetailPage( { params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);
    if (!product) {
        return <NotFoundPage/> as JSX.Element;
    }
    return (   
        <div className="container mx-auto p-8 flex flex-col md:flex-row">
            <div className="md:w-1/2">
                <Image src={'/' + product.imageUrl} alt={product.name} 
                className="w-full h-auto object-cover rounded-lg" width={150} height={150}/>
            </div>
            <div className="md:w-1/2 md:pl-8">
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                <p className="text-lg mb-4">{product.description}</p>
                <p className="text-lg mb-4">Price: {product.price}</p>
                <Link href="/products">Back to Products</Link>
            </div>
        </div>
        
    );
}
