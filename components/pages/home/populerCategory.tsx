"use client";

import PopulerCategorySlider from "@/components/pages/home/populerCategorySlider";
import { useEffect, useState } from "react";

type ICategory = {
  id: string;
  title: string;
  isActive?: boolean;
};
const categoryData: ICategory[] = [
  {
    id: "1",
    title: "Women Clothing",
  },
  {
    id: "2",
    title: "Men Clothing",
  },
  {
    id: "3",
    title: "Electronics",
  },
  {
    id: "4",
    title: "Beauty & Personal Care",
  },
];

const PopulerCategory = () => {
  const [categories, setCategories] = useState<ICategory[]>([]);

  useEffect(() => {
    setCategories(
      categoryData.map((data, index) => {
        if (index == 0) {
          return {
            ...data,
            isActive: true,
          };
        }
        return {
          ...data,
          isActive: false,
        };
      })
    );
  }, []);

  const handleClick = (id: string) => {
    setCategories(
      categories.map((category) => {
        if (category.id == id) {
          return {
            ...category,
            isActive: true,
          };
        }
        return {
          ...category,
          isActive: false,
        };
      })
    );
  };

  const activeCategoryId = () => {
    if (categories.length == 0) {
      return null;
    }
    const activeCategory = categories.find((cat) => cat.isActive);
    if (!activeCategory) {
      return null;
    }
    return activeCategory.id;
  };

  return (
    <>
      <section className="bg-[#f3f5f6]">
        <div className="my-container mx-auto">
          {" "}
          <div className="flex flex-wrap items-end gap-3 border-b-3 border-gray-200 pb-3">
            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-800">
              <span className="relative inline-block">
                Populer Categories
                <span className="absolute left-0 -bottom-2 -mb-[7px] h-[3px] w-full rounded bg-primary"></span>
              </span>
            </h3>

            <div className="ml-auto">
              <div className="flex gap-x-5">
                {categories.map((Category) => {
                  if (Category.isActive) {
                    return (
                      <span
                        onClick={() => handleClick(Category.id)}
                        key={Category.id}
                        className="relative group hover:text-primary text-primary cursor-pointer"
                      >
                        {Category.title}
                        <span className="absolute left-0 -bottom-0.5 -mb-[13px] h-[3px] w-full rounded bg-primary group-hover:bg-primary"></span>
                      </span>
                    );
                  } else {
                    return (
                      <span
                        onClick={() => handleClick(Category.id)}
                        key={Category.id}
                        className="relative group hover:text-primary cursor-pointer"
                      >
                        {Category.title}
                        <span className="absolute left-0 -bottom-0.5 -mb-[13px] h-[3px] w-full rounded group-hover:bg-primary"></span>
                      </span>
                    );
                  }
                })}
              </div>
            </div>
          </div>
        </div>
        <PopulerCategorySlider categoryId={activeCategoryId()} />
      </section>
    </>
  );
};

export default PopulerCategory;
