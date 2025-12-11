import { FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <article
      className="bg-[#F8F1DB] rounded-3xl p-4 flex flex-col gap-3 cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="overflow-hidden rounded-3xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[330px] object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h3 className="text-sm font-semibold text-[#1F4D2B] leading-snug">
        {product.name}
      </h3>

      <div className="text-xs text-[#4A4A4A]">
        {product.price} • {product.volume}
      </div>

      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-1 text-xs">
          <span className="text-[#FFA500] text-base">★★★★★</span>
          <span className="text-[#4A4A4A]">({product.reviews})</span>
        </div>
        <button
          className="w-8 h-8 rounded-full bg-[#2D6640] flex items-center justify-center text-white"
          onClick={(e) => {
            e.stopPropagation();
            // handle add to cart
          }}
        >
          <FiPlus className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
