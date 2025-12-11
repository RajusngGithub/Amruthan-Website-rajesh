import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function IngredientPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find ingredient details (inside any product)
  let ingredientInfo = null;

  products.forEach((p) => {
    const found = p.ingredients?.find((ing) => ing.id === id);
    if (found) ingredientInfo = found;
  });

  if (!ingredientInfo) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-xl text-red-600">
        Ingredient not found
      </div>
    );
  }

  // Find products containing this ingredient
  const relatedProducts = products.filter((p) =>
    p.ingredients?.some((ing) => ing.id === id)
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 bg-white border rounded-lg px-4 py-2 shadow-sm hover:shadow transition"
      >
        ← Back
      </button>

      {/* CONTENT GRID */}
      <div className="grid md:grid-cols-3 gap-10">
        {/* LEFT SECTION — INGREDIENT IMAGE + DETAILS */}
        <div>
          {ingredientInfo.image && (
            <img
              src={ingredientInfo.image}
              alt={ingredientInfo.name}
              className="w-56 h-56 object-cover rounded-xl"
            />
          )}

          <h1 className="text-2xl font-semibold text-[#1F4D2B] mt-4">
            {ingredientInfo.name}
          </h1>

          {ingredientInfo.shortDescription && (
            <p className="text-sm text-[#4A4A4A] mt-1">
              {ingredientInfo.shortDescription}
            </p>
          )}

          <div className="mt-5 bg-[#F8F1DB] rounded-2xl p-4 text-[13px] leading-relaxed">
            <h3 className="font-semibold text-[#1F4D2B] mb-2 text-sm">
              About {ingredientInfo.name}
            </h3>
            <p className="text-[#4A4A4A]">
              {(ingredientInfo.longDescription || "") +
                " " +
                (ingredientInfo.description || "")}
            </p>
          </div>

          {ingredientInfo.benefits && ingredientInfo.benefits.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold text-[#1F4D2B] mb-2 text-sm">
                Benefits
              </h3>
              <ul className="space-y-2 text-[13px] text-[#4A4A4A]">
                {ingredientInfo.benefits.map((b, index) => (
                  <li key={index} className="bg-[#F8F1DB] p-2 rounded-xl">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT SECTION — RELATED PRODUCTS LIST */}
        <div className="md:col-span-2">
          <h2 className="text-lg font-semibold text-[#1F4D2B] mb-4">
            Products with "{ingredientInfo.name}" as primary ingredient
          </h2>

          <div className="flex flex-col gap-4">
            {relatedProducts.slice(0, 4).map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/store/product/${product.id}`)}
                className="flex items-center gap-4 p-3 bg-[#FFFDF6] border border-gray-200 rounded-xl cursor-pointer hover:shadow transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold text-sm text-[#1F4D2B]">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#4A4A4A]">{product.price}</p>
                  <p className="text-xs text-[#4A4A4A]">{product.volume}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
