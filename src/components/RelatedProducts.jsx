function RelatedProducts() {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-12">
      <h2 className="text-center text-[#1F4D2B] font-medium mb-8">
        People has also bought
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {products.slice(0, 3).map((product) => (
          <article
            key={product.id}
            className="bg-[#F8F1DB] rounded-3xl p-4 flex flex-col gap-3 cursor-pointer"
          >
            <div className="overflow-hidden rounded-3xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[270px] object-cover hover:scale-105 transition-transform duration-300"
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
              <button className="w-8 h-8 rounded-full bg-[#2D6640] flex items-center justify-center text-white">
                +
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
