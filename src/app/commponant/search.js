// ...existing code...
import React from "react";

export default function HotelSearch() {
  return (
    <section className="mx-auto -mt-10 my-12 max-w-[1000px] px-4 text-center">
      <div className="mb-5 text-left">
        <h2 className="text-[20px] font-extrabold text-[#E85528] mb-1">
          Where is Your Next Dream Place?
        </h2>
        <p className="text-sm text-gray-500">
          Find Exclusive Genius Rewards in Every Corner Of The World!
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md">
        <form className="flex flex-col sm:flex-row items-stretch">
          <input
            aria-label="destination"
            className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 border-b sm:border-b-0 sm:border-r border-gray-100 focus:outline-none"
            type="text"
            placeholder="Where do you want to go?"
          />

          <input
            aria-label="dates"
            className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 border-b sm:border-b-0 sm:border-r border-gray-100 focus:outline-none"
            type="text"
            placeholder="Check-in – Check-out"
          />

          <input
            aria-label="guests"
            className="flex-1 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
            type="text"
            placeholder="Who's Coming?"
          />

          <button
            type="submit"
            className="px-6 py-3 bg-[#E85528] text-white font-semibold hover:bg-[#c9441e] transition-colors"
          >
            Find Hotel
          </button>
        </form>
      </div>
    </section>
  );
}
// ...existing code...