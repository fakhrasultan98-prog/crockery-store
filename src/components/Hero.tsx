export default function Hero() {
  return (
    <section
      className="h-[90vh] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/cri.jpg')" }}
    >
      <div className="bg-black/50 p-10 rounded-2xl text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Premium Crockery Collection</h1>
        <p className="mb-6">Beautiful plates, cups, and dining sets for your home</p>
        <a href="/products" className="bg-orange-600 hover:bg-orange-500 px-6 py-3 rounded-full font-semibold">
          Shop Now
        </a>
      </div>
    </section>
  );
}
