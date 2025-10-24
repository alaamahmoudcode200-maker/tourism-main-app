import React from 'react';
import Image from 'next/image';
const Testimonials = () => {
  // بيانات التقييمات
  const testimonials = [
    {
      id: 1,
      name: 'Sara Mohamed',
      location: 'Jakarta',
      text: "I've been using the hotel booking system for several years now, and it's become my go-to platform for planning my trips. The interface is user-friendly, and I appreciate the detailed information and real-time availability of hotels.",
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    },
    {
      id: 2,
      name: 'Atend John',
      location: 'California',
      text: "I've been using the hotel booking system for several years now, and it's become my go-to platform for planning my trips. The interface is user-friendly, and I appreciate the detailed information and real-time availability of hotels.",
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: 3,
      name: 'Lina Carter',
      location: 'London',
      text: "I've been using the hotel booking system for several years now, and it's become my go-to platform for planning my trips. The interface is user-friendly, and I appreciate the detailed information and real-time availability of hotels.",
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  ];

  // مكوّن نجمة واحدة
  const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 12l-4 2.182V2h8v12.182L8 12zm0-1.5 3 1.5H5l3-1.5zM8 0l-3 1.5h6L8 0z" />
    </svg>
  );

  return (
    <section className="bg-orange-50 h-150 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* العنوان */}
      <div className="flex gap-30 text-start mb-12">
        <div className="ml-6 ">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">They Love Travila</h2>
        <p className="mt-2 text-lg text-gray-500">What our clients are saying about us?</p>
        </div>
        {/* أزرار التنقل (اختياري) */}
        <div className="mt-10 ml-100 flex justify-center space-x-2">
          <button
            className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-400 transition"
            aria-label="Previous"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
            </svg>
          </button>
          <button
            className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-400 transition"
            aria-label="Next"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
            </svg>
          </button>
        </div>
      </div>

      {/* كروت التقييمات */}
      <div className="relative z-10">
      <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white p-6 rounded-xl shadow-md w-full sm:w-[350px] flex flex-col"
          >
            <h3 className="font-bold text-gray-800 mb-3">The best booking system</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">{testimonial.text}</p>
            <div className="flex items-center mt-auto">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full mr-3"
                loading="lazy"
              />
              <div>
                <div className="font-semibold text-sm">{testimonial.name}</div>
                <div className="text-xs text-gray-500">{testimonial.location}</div>
              </div>
              <div className="ml-auto flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* الرسومات الزينة */}
      {/* يسار: كاميرا، هاتف، قبعة */}
      <div className="absolute z-[-1]  left-0 bottom-[-170] -translate-y-1/2 hidden md:block">
        <div className="relative w-80 h-80">
          <div className="text-4xl absolute  bottom-[-150] -left-1">
               <Image
          src="/docers.png"
          alt="kite"
          width={180}
          height={180}
          style={{ objectFit: 'contain', width: '100%', height: '100%' }}
        />
          </div>
        
        </div>
      </div>

      {/* يمين: طائرة ورقية */}
      <div className="absolute z-[-1] right-0 -top-30 hidden md:block ">
        <div className="text-5xl">
      
              <Image
          src="/decor.png"
          alt="kite"
          width={80}
          height={80}
        />
        </div>
      </div>
      </div>
    </section>
  );
};

export default Testimonials;