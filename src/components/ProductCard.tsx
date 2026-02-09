import Link from "next/link";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  slug: string;
}

export default function ProductCard({ name, price, image, slug }: ProductCardProps) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
      <img src={image} alt={name} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-orange-600 font-bold">${price}</p>
        <Link href={`/product/${slug}`} className="mt-2 inline-block text-sm text-blue-600 hover:underline">
          View Details
        </Link>
      </div>
    </div>
  );
}
