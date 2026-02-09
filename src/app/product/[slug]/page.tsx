import { products } from "@/data/products";
import { notFound } from "next/navigation";

interface Props {
  params: { slug: string };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return notFound();

  return (
    <section className="py-12 px-6 max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
      <img src={product.image} alt={product.name} className="w-full md:w-1/2 h-auto object-cover rounded-xl" />
      <div className="flex-1">
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <p className="text-orange-600 text-2xl font-bold mb-6">${product.price}</p>
        <p className="mb-6">High-quality crockery to elevate your dining experience. Durable, stylish, and elegant for every occasion.</p>
        <button className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-3 rounded-full font-semibold">
          Add to Cart
        </button>
      </div>
    </section>
  );
}
