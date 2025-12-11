import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ProductCard from "./ProductCard";

export default function ProductRowSlider({ products, title }) {
  const ITEMS_PER_SLIDE = 5;
  const totalSlides = Math.ceil(products.length / ITEMS_PER_SLIDE);

  const [index, setIndex] = useState(0);

  const goLeft = () => {
    setIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goRight = () => {
    setIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
  };

  return (
    <div className="mt-10">
      <h2 className="text-lg font-semibold text-[#1F4D2B] mb-4">
        {title}
      </h2>

      <div className="relative">

        {/* LEFT ARROW */}
        <button
          onClick={goLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:scale-110 transition hidden md:block"
        >
          <FiChevronLeft size={22} />
        </button>

        {/* SLIDER WRAPPER */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500"
            style={{
              transform: `translateX(-${index * 100}%)`,
              width: `${totalSlides * 100}%`,
            }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div
                key={slideIndex}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 w-full px-1"
              >
                {products
                  .slice(
                    slideIndex * ITEMS_PER_SLIDE,
                    slideIndex * ITEMS_PER_SLIDE + ITEMS_PER_SLIDE
                  )
                  .map((item) => (
                    <ProductCard product={item} key={item.id} />
                  ))}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={goRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2 hover:scale-110 transition hidden md:block"
        >
          <FiChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
