'use client';

import Image from 'next/image';

export default function ApplcationDownload() {
  return (
    <div className="bg-orange-50 py-16 w-full h-160 px-4 sm:px-6 lg:px-8">
      {/* القسم الرئيسي */}
      <div className="max-w-6xl mx-auto h-130   bg-orange-100 rounded-4xl p-8 md:p-12 relative ">

        {/* المحتوى النصي على اليسار */}
        <div className="md:w-1/2 space-y-6 z-10 relative">
          {/* Badge */}
          <div className="bg-white text-gray-600 text-xs font-medium px-3 py-1 rounded-full inline-block mb-4">
            Install APP & Get discount code
          </div>

          {/* العنوان الرئيسي */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
            Discover Seamless Travel with Travila
          </h1>

          {/* الوصف */}
          <p className="text-gray-600 mt-4">
            Embark on a journey like never before with Travila – your ultimate travel companion.
          </p>

          {/* أزرار التحميل */}
          <div className="flex flex-wrap gap-4 mt-8">
            <Image src="/googlplay.png" alt="Get it on Google Play" width={150} height={50} className="hover:scale-105 transition" />
            <Image src="/applestore.png" alt="Download on the App Store" width={150} height={50} className="hover:scale-105 transition" />
          </div>
        </div>

        {/* الصور على اليمين */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 hidden md:block">
          {/* لابتوب */}
          <div className="relative -rotate-6">
            <Image
              src="/laptop.png"
              alt="Laptop showing Travila website"
              width={400}
              height={300}
              className="rounded-xl "
            />
          </div>

          {/* جوال */}
          <div className="absolute top-[-80px] left-[-100px] rotate-12">
            <Image
              src="/phone.png"
              alt="Phone showing Travila app"
              width={200}
              height={400}
              className="rounded-xl "
            />
          </div>
        </div>

        {/* الشكل الموجي أسفل الخلفية */}
        <div className="absolute bottom-0  left-0 w-full h-20 bg-orange-100 rounded-4xl">
           <div className="w-full flex justify-end px-10 items-center">
           <Image
              src="/dos.png"
              alt="Wave decoration"
                width={190}
                height={60}
              objectFit="cover"
              className=""
            />
            </div>
             <div className="w-full flex justify-end px-40 items-center py-5">
           <Image
              src="/dos.png"
              alt="Wave decoration"
                width={100}
                height={30}
              objectFit="cover"
              className=""
            />
            </div>
        </div>

        {/* سهمين زينة في الزاوية اليمنى السفلى */}
        <div className="absolute bottom-6 right-6 flex flex-col gap-1">
        
        </div>
      </div>
    </div>
  );
}