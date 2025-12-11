"use client";
import ProductCart from "@/components/ProductCart";
import SearchForm from "@/components/SearchForm";
import { useNavigationStore } from "@/store/navigation.store";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

const MainMenuMobile = () => {
  const { isActive, updateActive } = useNavigationStore();
  const [active, setActive] = useState(false);
  return (
    <div className="flex justify-end gap-x-3">
      <Search
        onClick={() => setActive(true)}
        className=" hover:text-primary cursor-pointer"
      />
      <Menu
        onClick={() => updateActive(!isActive)}
        className=" hover:text-primary cursor-pointer"
      />
      <ProductCart />

      {active && (
        <div className="absolute top-0 left-0 bg-white w-full h-full p-2 flex">
          <SearchForm />
          <div className="flex justify-center items-center -ml-2.5 cursor-pointer hover:text-primary">
            <X onClick={() => setActive(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MainMenuMobile;
