import ProductCart from "@/components/ProductCart";
import SearchForm from "@/components/SearchForm";
import { GitCompareArrows, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PublicMainMenu = () => {
  return (
    <div className="py-4">
      <div className="my-container mx-auto">
        <div className="flex items-center">
          <Link href={"/"}>
            <Image src={"/logo.svg"} alt="my logo" width={160} height={40} />
          </Link>
          <SearchForm />
          <div>
            <div className="flex gap-x-12">
              <Link
                href={"/"}
                className="flex flex-col justify-center items-center"
              >
                <button>
                  <GitCompareArrows size={22} />
                </button>
                <span className="text-xs">Compare</span>
              </Link>

              <Link
                href={"/"}
                className="flex flex-col justify-center items-center"
              >
                <button>
                  <Heart size={22} />
                </button>
                <span className="text-xs">Wishlist</span>
              </Link>
              <ProductCart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicMainMenu;
