import { FiSearch, FiUser, FiShoppingCart, FiBell, FiHeart } from "react-icons/fi";

export default function Navbar() {
  return (
    <header className="bg-[#F8F1DB]">
      <div className="border-b border-[#d2cfbd]">
        <div className="max-w-6xl mx-auto px-4 py-2 text-sm flex justify-between items-center">
          <span className="text-[#2D6640] font-medium">+91 9826352321</span>
          <button className="text-xs border border-[#2D6640] rounded-full px-3 py-1">
            Log in or create account
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-6">
        <div className="text-2xl tracking-[0.25em] text-[#1F4D2B] font-semibold">
          AMRUTAM
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-[#1F4D2B]">
          <a href="/" className="hover:text-[#2D6640]">Home</a>
          <a href="/" className="hover:text-[#2D6640]">Find Doctors</a>
          <a href="/" className="hover:text-[#2D6640]">Lab Tests</a>
          <button className="relative text-[#2D6640]">
            <span className="pb-1 border-b-2 border-[#2D6640]">Shop</span>
          </button>
          <a href="/" className="hover:text-[#2D6640]">Forum</a>
          <a href="/" className="hover:text-[#2D6640]">About Us</a>
        </nav>

        <div className="flex items-center gap-5 text-[#1F4D2B]">
          {/* <FiSearch className="w-5 h-5 cursor-pointer" /> */}
          <div className="relative">
            {/* <FiHeart className="w-5 h-5 cursor-pointer" /> */}
          </div>
          <div className="relative">
            <FiShoppingCart className="w-5 h-5 cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-[10px] rounded-full bg-[#2D6640] text-white px-1.5">
              22
            </span>
          </div>
          <div className="relative">
            <FiBell className="w-5 h-5 cursor-pointer" />
            <span className="absolute -top-2 -right-2 text-[10px] rounded-full bg-[#2D6640] text-white px-1.5">
              1
            </span>
          </div>
          <FiUser className="w-5 h-5 cursor-pointer" />
        </div>
      </div>
    </header>
  );
}
