"use client";
import CategoryList from "@/components/CategoryList";
import MobileNavigation from "@/components/public/MobileNavigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <div className="border-t border-b hidden lg:block">
        <div className="my-container mx-auto flex">
          <div className="relative">
            <CategoryList />
          </div>

          <div className="pl-6">
            <ul className="flex gap-x-6">
              <li>
                <Link
                  className="cursor-pointer flex items-center h-12 hover:text-primary"
                  href={"/"}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className="cursor-pointer flex items-center h-12 hover:text-primary"
                  href={"/"}
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  className="cursor-pointer flex items-center h-12 hover:text-primary"
                  href={"/"}
                >
                  Compaign
                </Link>
              </li>
              <li>
                <Link
                  className="cursor-pointer flex items-center h-12 hover:text-primary"
                  href={"/"}
                >
                  Blog
                </Link>
              </li>
              <li className="relative group">
                <Link
                  className="cursor-pointer flex items-center h-12 hover:text-primary"
                  href={"/"}
                >
                  Pages <ChevronDown className="w-4" />
                </Link>

                <ul className="bg-gray-100 group-hover:opacity-100 opacity-0 invisible group-hover:visible p-3 shadow-md absolute mt-2 top-full left-0 w-48 border-t-2 border-t-primary">
                  <li>
                    <Link
                      className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                      href={"/"}
                    >
                      <ChevronRight size={16} />
                      About us
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                      href={"/"}
                    >
                      <ChevronRight size={16} />
                      About us
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                      href={"/"}
                    >
                      <ChevronRight size={16} />
                      About us
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                      href={"/"}
                    >
                      <ChevronRight size={16} />
                      About us
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                      href={"/"}
                    >
                      <ChevronRight size={16} />
                      About us
                    </Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link
                  className="cursor-pointer flex items-center h-12 hover:text-primary"
                  href={"/"}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <MobileNavigation />
    </>
  );
};

export default Navbar;
