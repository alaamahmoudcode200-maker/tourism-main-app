"use client";
import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";

const offers = [
  { id: 1, tag: "Special", title: "We Make Every Tour Special", image: "/offrs1.png", textColor: "text-white" },
  { id: 2, tag: "Limited Offers", title: "Buy 1, Get 1 Free Attractions", image: "/offrs2.png", textColor: "text-black" },
  { id: 3, tag: "Adventure", title: "Discover Nature’s Hidden Gems", image: "/offrs3.png", textColor: "text-white" },
];

export default function OffersSection() {
  const ref = useRef(null);

  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector(".offer-card");
    const gap = 20;
    const cardW = (card?.clientWidth ?? 320) + gap;
    el.scrollBy({ left: dir === "next" ? cardW : -cardW, behavior: "smooth" });
  };

  return (
    <section className="max-w-[1300px] mx-auto relative px-4 py-12">
      <div className="flex items-center justify-between mb-3">
    
      </div>

      <div className="relative">
        <button
          aria-label="prev offers"
          onClick={() => scroll("prev")}
          className="absolute left-20 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center"
        >
          <FaChevronLeft className="text-gray-600" />
        </button>

        <div
          ref={ref}
          className="offers-wrapper flex gap-5 overflow-x-auto py-2 scroll-smooth hide-scrollbar"
        >
          {offers.map((o) => (
            <div
              key={o.id}
              className="offer-card flex-shrink-0 w-[360px] h-[280px] rounded-2xl overflow-hidden flex items-end p-6 shadow-md relative"
              style={{
                backgroundImage: `url(${o.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors pointer-events-none" />
              <div className={`offer-content relative z-10 ${o.textColor}`}>
                <span className="inline-block bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {o.tag}
                </span>
                <h3 className="text-xl font-bold mb-4">{o.title}</h3>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-orange-600"
                >
                  View More <FaArrowRight className="text-xs" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <button
          aria-label="next offers"
          onClick={() => scroll("next")}
          className="absolute right-20 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center"
        >
          <FaChevronRight className="text-gray-600" />
        </button>
      </div>
    </section>
  );
}