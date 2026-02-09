import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-orange-600">CrockeryStore</h1>
      <ul className="flex gap-6">
        <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
        <li><Link href="/products" className="hover:text-orange-500">Products</Link></li>
        <li><Link href="/about" className="hover:text-orange-500">About</Link></li>
        <li><Link href="/contact" className="hover:text-orange-500">Contact</Link></li>
      </ul>
    </nav>
  );
}
