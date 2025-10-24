import Image from "next/image";
export default function Hero() {
  return (
    <section className="w-full -mt-20 bg-gray-50">
      <div className="w-full  grid grid-cols-1 md:grid-cols-1 items-center">
   

        <div className="relative w-full md:h-170  overflow-hidden shadow-md">
          {/* الصورة كخلفية مصغّرة وممتدة */}
          <Image
            src="/slider.jpg"
            alt="Scenic destination"
            fill
            className="object-cover"
            style={{ zIndex: 0 }}
            priority
          />

        
        </div>
      </div>
    </section>
  );
}