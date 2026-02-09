import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="py-16 px-6 md:px-12 bg-orange-50">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-5xl font-extrabold text-orange-600 mb-4">
          About CrockeryStore
        </h1>
        <p className="text-lg md:text-xl text-gray-700">
          At CrockeryStore, we bring elegance, quality, and style to your dining experience. 
          Our curated collection of plates, cups, and dinner sets is designed to elevate every meal.
        </p>
      </div>

      {/* Image + Text Section */}
      <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
        {/* Image */}
        <div className="md:w-1/2 w-full relative h-80 md:h-96 rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/cro.jfif" // replace with your image
            alt="Crockery Collection"
            fill
            className="object-cover rounded-xl"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2 w-full space-y-6">
          <p className="text-gray-700 text-lg md:text-lg leading-relaxed">
            CrockeryStore was founded with a single vision: to provide premium crockery that combines 
            elegance and durability. Whether you're hosting a grand dinner or enjoying a casual meal, 
            our products make every dining moment special.
          </p>

          <p className="text-gray-700 text-lg md:text-lg leading-relaxed">
            Our team carefully selects each piece for quality, style, and functionality. 
            We believe that beautiful crockery is not just about aesthetics, but also enhances the joy of dining.
          </p>

          <p className="text-gray-700 text-lg md:text-lg leading-relaxed">
            Experience the perfect balance of design and practicality with CrockeryStore. 
            From everyday use to festive occasions, our collection is tailored for every home.
          </p>
        </div>
      </div>
    </section>
  );
}
