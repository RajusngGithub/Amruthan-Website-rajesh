import CategoryFilter from "../components/CategoryFilter";
import RowSlider from "../components/RowSlider";
import { products } from "../data/products";

export default function Store() {
  return (
    <>
      <section className="bg-[#E1F0EA]">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <h1 className="text-3xl md:text-4xl font-semibold text-center text-[#1F4D2B] mb-6">
            Store
          </h1>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-full flex items-center px-4 py-3 shadow-sm">
              <span className="text-gray-400 mr-3">🔍</span>
              <input
                type="text"
                placeholder="Search for Kuntal Care"
                className="flex-1 text-sm outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <CategoryFilter />

      <section className="max-w-6xl mx-auto px-4 mt-10">
        <h2 className="text-lg font-semibold text-[#1F4D2B] mb-4">
          Summer Collection
        </h2>

        {/* FIRST ROW */}
        <RowSlider products={products.slice(0, 10)} />

        {/* SECOND ROW */}
        <RowSlider products={products.slice(10, 20)} />
      </section>
    </>
  );
}
