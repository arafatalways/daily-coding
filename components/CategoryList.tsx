"use client";
import { ChevronRight, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
const CategoryList = () => {
  const [active, setActive] = useState(false);
  return (
    <div>
      <h4
        onClick={() => setActive(!active)}
        className="flex gap-x-2.5 h-14 bg-primary w-[280px] items-center p-4 text-white"
      >
        <Menu className="cursor-pointer" />
        <span className="cursor-pointer">Categories</span>
      </h4>
      {active && (
        <div className="absolute top-full w-full z-1 left-0 py-3 bg-gray-100">
          {[1, 2, 3, 4, 5, 6].map((_item, index) => (
            <div
              key={index}
              className="flex items-center group gap-x-3 px-3 cursor-pointer border-b mb-2"
            >
              <Image
                src={
                  "https://geniusdevs.com/codecanyon/omnimart/core/public/storage/images/1629616270computer.jpg"
                }
                alt="category image"
                width={12}
                height={12}
                className="w-12 pb-2 group-hover:rotate-y-180"
              />
              <span className="group-hover:text-primary">Women Clothing</span>
              <ChevronRight className="ml-auto w-5 group-hover:text-primary" />

              <div className="absolute top-0 left-full h-full w-full opacity-0 group-hover:opacity-100 invisible group-hover:visible bg-gray-100">
                <ul>
                  <li>
                    <Link
                      className="flex items-center gap-x-3 border-b px-3 py-2.5 hover:text-primary "
                      href={"/"}
                    >
                      Sub Category <ChevronRight className="ml-auto w-5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center gap-x-3 border-b px-3 py-2.5 hover:text-primary "
                      href={"/"}
                    >
                      Sub Category <ChevronRight className="ml-auto w-5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center gap-x-3 border-b px-3 py-2.5 hover:text-primary "
                      href={"/"}
                    >
                      Sub Category <ChevronRight className="ml-auto w-5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center gap-x-3 border-b px-3 py-2.5 hover:text-primary "
                      href={"/"}
                    >
                      Sub Category <ChevronRight className="ml-auto w-5" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="flex items-center gap-x-3 border-b px-3 py-2.5 hover:text-primary "
                      href={"/"}
                    >
                      Sub Category <ChevronRight className="ml-auto w-5" />
                    </Link>
                  </li>
                </ul>
                <div className="absolute top-0 left-full w-full h-full bg-gray-100">
                  <ul>
                    <li className="px-3 border-b py-2.5 hover:text-primary">
                      <Link className=" " href={"/"}>
                        Panjabi
                      </Link>
                    </li>
                    <li className="px-3 border-b py-2.5 hover:text-primary">
                      <Link className=" " href={"/"}>
                        Panjabi
                      </Link>
                    </li>
                    <li className="px-3 border-b py-2.5 hover:text-primary">
                      <Link className=" " href={"/"}>
                        Panjabi
                      </Link>
                    </li>
                    <li className="px-3 border-b py-2.5 hover:text-primary">
                      <Link className=" " href={"/"}>
                        Panjabi
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryList;
