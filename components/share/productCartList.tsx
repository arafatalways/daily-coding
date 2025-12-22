import StarGroup from "@/components/StarGroup";
import { GitCompareArrows, Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProductCartList() {
  return (
    <div>
      <div className="group flex gap-6 items-center relative overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg hover:border-primary">
        {/* Image Section */}
        <div className="relative h-60 overflow-hidden">
          <Image
            src="https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/1634134755JdFHdb695965a744470b958f17251d4d277ew.jpg"
            alt="product image"
            width={200}
            height={200}
            className="object-cover h-60 transition-transform duration-500 group-hover:scale-110"
          />

          {/* Action Buttons */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/10 opacity-0 transition group-hover:opacity-100">
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-200 transition bg-primary hover:text-white"
            >
              <Heart size={18} />
            </Link>

            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-200 transition bg-primary hover:text-white"
            >
              <GitCompareArrows size={18} />
            </Link>

            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-200 transition bg-primary hover:text-white"
            >
              <ShoppingCart size={18} />
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2 p-4">
          <Link
            href="/"
            className="text-xs uppercase tracking-wide text-gray-400 hover:text-primary"
          >
            Women Clothing
          </Link>

          <Link
            href="/"
            className="line-clamp-2 text-sm font-medium text-gray-800 transition hover:text-primary"
          >
            UMIDIGI A9 Pro Android Mobile Phone...
          </Link>

          <StarGroup className="opacity-50" count={3} />

          <div className="flex items-center gap-3">
            <del className="text-sm text-gray-400">$120</del>
            <span className="text-base font-semibold text-primary">$100</span>
          </div>
        </div>
      </div>
    </div>
  );
}
