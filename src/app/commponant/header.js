import Image from 'next/image';

import { LuPhoneCall,LuSearch } from "react-icons/lu";
export default function Header() {
  return (
    <>
      <header className="w-full flex flex-col md:flex-row items-center justify-between  px-10 md:px-8  gap-3">
        {/* Logo */}
        <div className="ml-4 md:ml-10 flex items-center">
       
            
              <Image
                src="/logo.png"
                alt="Tourism Main App logo"
                width={140}
                height={60}
                priority
                className="object-contain w-[120px] md:w-[140px] h-auto"
              />
          
        </div>

        {/* Search - full width on mobile, centered on md+ */}
        <div className="w-full md:w-1/2 flex items-center md:justify-center order-3 md:order-2">
          <div className="w-full md:max-w-[450px] flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden ">
            <input
              type="text"
              aria-label="Search"
              placeholder="Search..."
              className="flex-1 px-3 py-2 text-sm text-black outline-none"
            />
            <button
              type="button"
              aria-label="Search"
              className="px-3 py-2 border-l border-gray-200 text-gray-700"
            >
              <LuSearch className="text-xl" />
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 md:gap-3 flex-none order-2 md:order-3">
          {/* Language */}
          <div className="w-9 h-9 md:w-10 md:h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
            <Image
              src="/gb.png"
              alt="English"
              width={30}
              height={36}
              className="rounded-full"
            />
          </div>

          {/* Phone */}
          <button className="w-9 h-9 md:w-10 md:h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
            <LuPhoneCall className="text-orange-600 text-lg" />
          </button>

          {/* Desktop buttons */}
          <a
            href=""
            className="hidden sm:inline-block px-4 py-2 rounded-lg font-semibold text-sm bg-white border border-orange-600  text-orange-600 hover:bg-orange-600  hover:text-white transition"
          >
            Sign up
          </a>
          <a
            href=""
            className="hidden sm:inline-block px-4 py-2 rounded-lg font-semibold text-sm bg-white border border-orange-600 text-orange-600 hover:bg-orange-600  hover:text-white transition"
          >
            Log in
          </a>

          {/* Mobile compact actions 
          <div className="flex sm:hidden items-center gap-2">
            <a href="/register.html" className="px-3 py-1 rounded-md bg-orange-500 text-white text-sm">Sign up</a>
            <a href="/login.html" className="px-3 py-1 rounded-md border border-gray-200 text-sm">Log in</a>
          </div>*/}
        </div>
      </header>
    </>
  );
}