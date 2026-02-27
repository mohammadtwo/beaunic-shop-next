import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { ROUTES } from "@/router/routes";


export function NavBar() {
  const router = useRouter();

  const isActive = (path: string) => router.pathname === path;

  const baseClass = "text-xl m-1 text-white p-3";
  const activeClass =
    "text-xl m-1 text-white border border-gray-400/20 rounded-md bg-white/10 drop-shadow-md shadow-md backdrop-blur-md p-3";

  return (
    <nav className="z-50 fixed top-2 left-[5%] w-[90%] backdrop-blur-md bg-white/3 border-b border-white/20 shadow-md rounded-2xl p-1">
      <div className="max-w-7xl mx-auto flex flex-row-reverse items-center justify-between p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 text-white">
          <div className="text-2xl">بیونیک</div>

          <div className="relative w-8 h-8">
            <Image
              src="/assets/c8e4e56d-9bf9-4915-b2dd-2700233fd5e2-removebg-preview.png"
              alt="logo"
              fill
              className="object-contain"
              
            />
          </div>
        </div>

        {/* Links */}
        <ul className="flex space-x-6 text-white">
          <li>
            <Link
              href={ROUTES.home}
              className={isActive(ROUTES.home) ? activeClass : baseClass}
            >
              خانه
            </Link>
          </li>

          <li>
            <Link
              href={ROUTES.product}
              className={isActive(ROUTES.product) ? activeClass : baseClass}
            >
              محصولات
            </Link>
          </li>

          <li>
            <Link
              href={ROUTES.category}
              className={isActive(ROUTES.category) ? activeClass : baseClass}
            >
              دسته‌بندی
            </Link>
          </li>

          <li>
            <Link
              href={ROUTES.aboutUs}
              className={isActive(ROUTES.aboutUs) ? activeClass : baseClass}
            >
              درباره ما
            </Link>
          </li>

          <li>
            <Link
              href={ROUTES.auth}
              className={isActive(ROUTES.auth) ? activeClass : baseClass}
            >
              ثبت‌ نام
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
