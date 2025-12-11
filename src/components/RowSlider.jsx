import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "./ProductCard";

export default function RowSlider({ products }) {

  const ITEMS_PER_ROW = 3;
  const totalSlides = Math.ceil(products.length / ITEMS_PER_ROW);

  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < totalSlides - 1) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const startIndex = current * ITEMS_PER_ROW;
  const visibleItems = products.slice(startIndex, startIndex + ITEMS_PER_ROW);

  return (
    <div className="relative mt-8">

      {/* LEFT BUTTON */}
      <button
        onClick={prev}
        disabled={current === 0}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 
                   bg-white/90 shadow-xl rounded-full p-2 
                   hover:scale-110 transition disabled:opacity-40"
      >
        <FiChevronLeft size={24} />
      </button>

      {/* PRODUCT ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
                      gap-6 px-12 justify-items-center">
        {visibleItems.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>

      {/* RIGHT BUTTON */}
      <button
        onClick={next}
        disabled={current === totalSlides - 1}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 
                   bg-white/90 shadow-xl rounded-full p-2 
                   hover:scale-110 transition disabled:opacity-40"
      >
        <FiChevronRight size={24} />
      </button>

    </div>
  );
}
