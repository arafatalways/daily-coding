import ProductCart from "@/components/ProductCart";
import MainMenuMobile from "@/components/public/MainMenuMobile";
import SearchForm from "@/components/SearchForm";
import { GitCompareArrows, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PublicMainMenu = () => {
  return (
    <div className="py-4 relative">
      <div className="my-container mx-auto">
        <div className="flex items-center">
          <Link href={"/"}>
            <Image src={"/logo.svg"} alt="my logo" width={160} height={40} />
          </Link>
          <div className="flex-1 hidden lg:flex">
            <SearchForm />
            <div>
              <div className="flex gap-x-12">
                <Link
                  href={"/"}
                  className="flex flex-col justify-center items-center"
                >
                  <button className="relative cursor-pointer">
                    <span className="absolute -top-2.5 -right-1.5 text-white bg-primary rounded-full min-w-4 h-4 flex justify-center items-center">
                      0
                    </span>
                    <GitCompareArrows size={22} />
                  </button>
                  <span className="text-xs">Compare</span>
                </Link>

                <Link
                  href={"/"}
                  className="flex flex-col justify-center items-center"
                >
                  <button className="relative cursor-pointer">
                    <span className="absolute -top-2.5 -right-1.5 text-white bg-primary rounded-full min-w-4 h-4 flex justify-center items-center">
                      0
                    </span>
                    <Heart size={22} />
                  </button>

                  <span className="text-xs">Wishlist</span>
                </Link>
                <ProductCart />
              </div>
            </div>
          </div>
          <div className="lg:hidden flex-1">
            <MainMenuMobile />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicMainMenu;
