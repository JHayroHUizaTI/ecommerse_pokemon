import ProductsList from "../../ProductsList";

import { products } from "@/app/Product-data";
import { Input} from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import * as React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Divide } from "lucide-react";

export const metadata: Metadata = {
  title: "Products store",
  description: "Products",
  keywords: ["products", "store", "ecommerce"],

};


export default function ProductsPage() {
  
  return (

    <div className="flex gap-4 container mx-auto">
    <main className="flex flex-col items-center  gap-4 container mx-auto">
    <ProductsList products={products} />
    </main>
    </div>
   
  )
}