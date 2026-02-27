import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { mockProducts } from "../../data/mockProducts";
import { ROUTES } from "@/router/routes";
import Image from "next/image";
import { useRouter } from "next/router";

export function LatestCosmeticsProducts() {
  const router = useRouter();

  const handleProductClick = (productId: string) => {
    router.push({
      pathname: ROUTES.product,
      query: { id: productId },
    });
  };

  const handleMoreClick = () => {
    router.push({
      pathname: ROUTES.product,
      query: { latest: "true" },
    });
  };

  const displayedProducts = mockProducts.slice(0, 15);

  return (
    <div className="flex flex-col gap-6 py-8 px-26">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">
        جدیدترین های آرایشی
      </h2>

      <div className="px-4 relative">
        <style>{`
          .swiper-button-next,
          .swiper-button-prev {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 40px;
            height: 40px;
            z-index: 10;
          }
          .swiper-button-next {
            right: -50px;
          }
          .swiper-button-prev {
            left: -50px;
          }
        `}</style>

        <div className="px-8">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={21}
            slidesPerView={6}
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 16 },
              640: { slidesPerView: 3, spaceBetween: 19 },
              768: { slidesPerView: 4, spaceBetween: 20 },
              1024: { slidesPerView: 5, spaceBetween: 21 },
              1280: { slidesPerView: 6, spaceBetween: 21 },
            }}
          >
            {displayedProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <div
                  onClick={() => handleProductClick(product.id)}
                  className="bg-[#b87df4] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer flex flex-col pb-3"
                  style={{ width: "75%", margin: "0 auto", height: 200 }}
                >
                  <div className="p-4">
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <h3 className="text-xs md:text-sm text-white text-center line-clamp-2 px-2">
                    {product.title}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className="flex justify-center mt-4">
        <button
          onClick={handleMoreClick}
          className="px-6 py-2 text-[#b87df4] font-medium"
        >
          بیشتر
        </button>
      </div>
    </div>
  );
}
