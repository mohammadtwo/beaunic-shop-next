import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Product() {
  const router = useRouter();
  const { id, mostsaled, latest } = router.query;

  useEffect(() => {
    if (!router.isReady) return; // مهم ❗

    if (id) {
      console.log("Viewing product with ID:", id);
    } else if (mostsaled === "true") {
      console.log("Viewing most sold products");
    } else if (latest === "true") {
      console.log("Viewing latest cosmetics products");
    } else {
      console.log("Viewing all products");
    }
  }, [router.isReady, id, mostsaled, latest]);

  return (
    <div className="p-4">
      {id ? (
        <div>{/* صفحه جزئیات محصول */}</div>
      ) : mostsaled === "true" ? (
        <div>
          <h1 className="text-2xl font-bold mb-4">پرفروش‌ترین محصولات</h1>
        </div>
      ) : latest === "true" ? (
        <div>
          <h1 className="text-2xl font-bold mb-4">جدیدترین‌های آرایشی</h1>
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-bold mb-4">محصولات</h1>
        </div>
      )}
    </div>
  );
}
