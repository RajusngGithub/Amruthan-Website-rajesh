import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination as SwiperPagination } from "swiper/modules";
import MustWatchVideo from "../components/MustWatchVideo";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { products } from "../data/products";

function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "Sabarinath J",
      date: "20 January 2023",
      rating: 5,
      text:
        "Might be bit early to confirm but yes I can see noticeable difference in my hairfall. Will write again after using it for longer periods."
    },
    {
      id: 2,
      name: "Sabarinath J",
      date: "20 January 2023",
      rating: 5,
      text:
        "Might be bit early to confirm but yes I can see noticeable difference in my hairfall. Will write again after using it for longer periods."
    }
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 mt-12 mb-12">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="text-3xl font-semibold text-[#1F4D2B]">5.0</div>
          <div className="text-[#FFA500] text-lg">★★★★★</div>
          <p className="text-xs text-[#4A4A4A] mt-1">Based on 20 reviews</p>
        </div>
        <div className="flex gap-3">
          <button className="border border-[#2D6640] text-[#2D6640] text-xs rounded-full px-4 py-2">
            See More Reviews
          </button>
          <button className="bg-[#2D6640] text-white text-xs rounded-full px-4 py-2">
            Write a review
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {reviews.map((r) => (
          <article
            key={r.id}
            className="bg-[#F8E1C2] rounded-2xl px-4 py-3 text-sm text-[#1F4D2B]"
          >
            <p className="mb-2">{r.text}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A4A4A]">
              <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[10px] font-semibold">
                {r.name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </span>
              <span>{r.name}</span>
              <span>•</span>
              <span>{r.date}</span>
              <span>•</span>
              <span className="text-[#FFA500]">★★★★★</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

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

function ExpertsCarousel() {
  const experts = [
    {
      id: 1,
      name: "Dr. Vaishali Sharma",
      title: "Ayurveda Practitioner (BAMS, MD)",
      experience: "25 years of experience",
      specialty: "Skin Specialist",
      avatar:
        "https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold text-center text-[#1F4D2B] mb-8">
          Meet our Experts
        </h2>

        <Swiper
          modules={[SwiperPagination, Navigation]}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{ 768: { slidesPerView: 3 } }}
          navigation
          pagination={{ clickable: true }}
          className="pb-10"
        >
          {experts.map((exp) => (
            <SwiperSlide key={exp.id}>
              <article className="bg-[#F8F1DB] rounded-3xl overflow-hidden flex flex-col">
                <div className="px-4 pt-6 pb-4 flex flex-col items-center">
                  <div className="relative mb-4">
                    <img
                      src={exp.avatar}
                      alt={exp.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] rounded-full px-2 py-0.5 flex items-center gap-1">
                      <span>4.5</span>
                      <span className="text-[#FFA500] text-xs">★</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm text-[#1F4D2B]">
                    {exp.name}
                  </h3>
                  <p className="text-xs text-[#4A4A4A] mt-1">{exp.title}</p>
                  <p className="text-xs text-[#4A4A4A] mt-2">
                    🎓 {exp.experience}
                  </p>
                  <span className="mt-3 inline-block bg-[#E5F1DB] text-xs px-3 py-1 rounded-full">
                    {exp.specialty}
                  </span>
                </div>
                <button className="mt-auto bg-[#2D6640] text-white text-sm py-3">
                  Book a session
                </button>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex justify-center mt-2">
          <button className="border border-[#2D6640] text-[#2D6640] text-sm rounded-full px-6 py-2">
            Find more experts →
          </button>
        </div>
      </div>
    </section>
  );
}

export default function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id) || products[0];

  const [selectedVariant, setSelectedVariant] = useState("200 ml");
  const [qty, setQty] = useState(1);

  const variants = [
    { label: "200 ml", enabled: true },
    { label: "100 ml", enabled: true },
    { label: "Pack of 3", enabled: false }
  ];

  const gallery = product.gallery || [product.image];

  return (
    <div className="bg-[#F5E7C9]">
      <main className="max-w-6xl mx-auto px-4 py-10">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-white border rounded-lg px-4 py-2 shadow-sm hover:shadow transition"
        >
          ← Back
        </button>

        <section className="grid md:grid-cols-2 gap-10">
          <div>
            <Swiper
              modules={[Navigation, SwiperPagination]}
              navigation
              pagination={{ clickable: true }}
              loop
              className="rounded-3xl overflow-hidden"
            >
              {gallery.map((src, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={src}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-[420px] object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold text-[#1F4D2B]">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-[#FFA500] text-lg">★★★★★</span>
              <span className="text-[#4A4A4A]">
                ({product.reviews} reviews)
              </span>
            </div>

            <div className="text-xl font-semibold text-[#1F4D2B]">
              {product.price}
            </div>

            <div className="flex flex-wrap gap-3 mt-2">
              {variants.map((v) => (
                <button
                  key={v.label}
                  disabled={!v.enabled}
                  onClick={() => v.enabled && setSelectedVariant(v.label)}
                  className={`px-4 py-2 rounded-full text-xs border ${
                    selectedVariant === v.label
                      ? "bg-[#2D6640] text-white border-[#2D6640]"
                      : "bg-[#E9DFC9] text-[#1F4D2B] border-[#d0c4aa]"
                  } ${!v.enabled ? "opacity-60 cursor-not-allowed" : ""}`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-4">
              <div className="flex items-center justify-between border border-[#1F4D2B] rounded-full px-4 py-2 w-44 bg-[#F5E7C9]">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-lg"
                >
                  –
                </button>
                <span className="text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="text-lg"
                >
                  +
                </button>
              </div>
              <button className="flex-1 min-w-[180px] bg-[#2D6640] text-white rounded-full py-3 text-sm font-medium">
                Add to cart
              </button>
            </div>

            <p className="text-sm text-[#4A4A4A] mt-4 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>
        </section>

        <section className="mt-10 grid md:grid-cols-3 gap-6 text-sm text-[#1F4D2B]">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="font-semibold mb-3">Product Highlights</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-[#F8F1DB] rounded-2xl p-3">
                  Revitalizes dry and frizzy hair
                </div>
                <div className="bg-[#F8F1DB] rounded-2xl p-3">
                  Promotes hair growth and shine
                </div>
                <div className="bg-[#F8F1DB] rounded-2xl p-3">
                  Infused with powerful Ayurvedic herbs
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {product.ingredients.map((ing) => (
                <div
                  key={ing.id}
                  onClick={() => navigate(`ingredient/${ing.id}`)}
                  className="bg-[#F8F1DB] rounded-2xl p-3 cursor-pointer hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-xs mb-1">{ing.name}</h3>
                  <p className="text-[11px] text-[#4A4A4A]">
                    {ing.shortDescription}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-semibold mb-3">How to use</h2>
              <p className="bg-[#F8F1DB] rounded-2xl p-3 text-[13px] leading-relaxed">
                Take two tablespoons of Amrutam Kuntal Care Hair Spa and mix
                with water or aloe vera gel to form a smooth paste. Apply gently
                from roots to tips, leave on for 20–30 minutes and rinse with
                lukewarm water. Use 1–2 times a week for best results.
              </p>
            </div>

            <div>
              <h2 className="font-semibold mb-3">Community loved favourites</h2>
              <div className="bg-[#F8F1DB] rounded-2xl p-3 text-[13px]">
                People love pairing this hair spa with our Kuntal Care Herbal
                Shampoo and Hair Oil for a complete hair ritual.
              </div>
            </div>
          </div>

          <div className="bg-[#F8F1DB] rounded-2xl p-4 text-[13px] leading-relaxed">
            <h2 className="font-semibold mb-2">About this product</h2>
            <p>{product.longDescription}</p>
            <MustWatchVideo />
          </div>
        </section>
      </main>

      <RelatedProducts />
      <ReviewsSection />
      <ExpertsCarousel />
    </div>
  );
}
