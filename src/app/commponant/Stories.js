"use client";
import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const items = [1, 2, 3, 4];

export default function Stories() {
  const containerRef = useRef(null);

  const scroll = (direction) => {
    const el = containerRef.current;
    if (!el) return;
    const card = el.querySelector(".story-card");
    const gap = 20;
    const cardWidth = (card?.clientWidth ?? 274) + gap;
    el.scrollBy({ left: direction === "next" ? cardWidth : -cardWidth, behavior: "smooth" });
  };

  return (
    <section className="max-w-[1140px] -mt-15 mx-auto relative px-4 py-12">
      <h2 className="text-3xl text-black font-bold mb-5">Stories</h2>

      <button
        aria-label="Previous"
        onClick={() => scroll("prev")}
        className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white shadow-md w-10 h-10 rounded-full flex items-center justify-center"
      >
        <FaChevronLeft className="text-gray-600" />
      </button>

      <div
        ref={containerRef}
        id="stories"
        className="flex gap-5 overflow-x-auto scroll-smooth hide-scrollbar"
      >
        {items.map((it, i) => (
          <div
            key={i}
            className="story-card group flex-none w-[274px] h-[356px] bg-white border border-gray-200 rounded-[32px] overflow-hidden relative shadow-sm transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg"
          >
            <div className="w-full h-full relative">
              <img src={`/card.png`} alt={`story-${i}`} className="w-full h-full object-cover" />
              <button className="absolute left-1/2 -translate-x-1/2 -bottom-16 group-hover:bottom-4 transition-all duration-300 px-9 py-2 bg-[#E85528] text-white rounded-md font-semibold">
                try
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        aria-label="Next"
        onClick={() => scroll("next")}
        className="absolute -right-12 top-1/2 -translate-y-1/2 bg-white shadow-md w-10 h-10 rounded-full flex items-center justify-center"
      >
        <FaChevronRight className="text-gray-600" />
      </button>
    </section>
  );
}