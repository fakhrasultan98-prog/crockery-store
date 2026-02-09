export default function ContactPage() {
  return (
    <section className="py-12 px-6 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Name" className="border px-4 py-2 rounded-md" />
        <input type="email" placeholder="Email" className="border px-4 py-2 rounded-md" />
        <textarea placeholder="Message" className="border px-4 py-2 rounded-md"></textarea>
        <button type="submit" className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-3 rounded-full font-semibold">
          Send Message
        </button>
      </form>
    </section>
  );
}
