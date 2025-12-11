import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigationStore } from "@/store/navigation.store";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

const categoriesData = [
  {
    id: "1",
    title: "Women Clothing",
    isActive: false,
    children: [
      {
        id: "23",
        title: "Outerwear & Jackets",
        isActive: false,
        children: [
          {
            id: "24",
            title: "Outerwear & Jackets",
            isActive: false,
            children: [],
          },
          { id: "25", title: "Bottoms", isActive: false, children: [] },
          { id: "26", title: "Underwear", isActive: false, children: [] },
          { id: "27", title: "Accessories", isActive: false, children: [] },
          {
            id: "28",
            title: "Outerwear & Jackets",
            isActive: false,
            children: [],
          },
        ],
      },
      { id: "2", title: "Bottoms", isActive: false, children: [] },
      { id: "3", title: "Underwear", isActive: false, children: [] },
      { id: "4", title: "Accessories", isActive: false, children: [] },
    ],
  },
  {
    id: "5",
    title: "Men Clothing",
    isActive: false,
    children: [
      {
        id: "30",
        title: "Outerwear & Jackets",
        isActive: false,
        children: [
          {
            id: "31",
            title: "Outerwear & Jackets",
            isActive: false,
            children: [],
          },
          { id: "32", title: "Bottoms", isActive: false, children: [] },
          { id: "33", title: "Underwear", isActive: false, children: [] },
          { id: "34", title: "Accessories", isActive: false, children: [] },
        ],
      },
      { id: "35", title: "Bottoms", isActive: false, children: [] },
      { id: "36", title: "Underwear", isActive: false, children: [] },
      { id: "37", title: "Accessories", isActive: false, children: [] },
    ],
  },
  {
    id: "6",
    title: "Children",
    isActive: false,
    children: [],
  },
  {
    id: "7",
    title: "Electronics",
    isActive: false,
    children: [],
  },
];

const MobileNavigation = () => {
  const { isActive, updateActive, categories, updateCategories } =
    useNavigationStore();

  useEffect(() => {
    updateCategories(categoriesData);
  }, [updateCategories]);

  // FIXED: collaps logic
  const updateCollaps = (id: string) => {
    const updated = categories.map((cat) =>
      cat.id === id ? { ...cat, isActive: !cat.isActive } : cat
    );
    updateCategories(updated);
  };

  return (
    <>
      {isActive && (
        <div className="absolute top-0 left-0 w-[260px] h-screen shadow-md bg-gray-100 z-10 lg:hidden">
          <h4 className="bg-primary h-10 text-white pl-3 flex justify-between items-center text-xl">
            Navigation
            <X
              onClick={() => updateActive(false)}
              size={16}
              className="mr-2 cursor-pointer"
            />
          </h4>

          <Tabs defaultValue="menu">
            <TabsList className="rounded-none w-full">
              <TabsTrigger value="menu">Menu</TabsTrigger>
              <TabsTrigger value="category">Category</TabsTrigger>
            </TabsList>

            {/* MENU TAB */}
            <TabsContent value="menu">
              {" "}
              <ul className="">
                {" "}
                <li>
                  {" "}
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    {" "}
                    <ChevronRight size={16} /> Home{" "}
                  </Link>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    {" "}
                    <ChevronRight size={16} /> Shop{" "}
                  </Link>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    {" "}
                    <ChevronRight size={16} /> Compaign{" "}
                  </Link>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    {" "}
                    <ChevronRight size={16} /> Blog{" "}
                  </Link>{" "}
                </li>{" "}
                <li className="relative group">
                  {" "}
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    {" "}
                    <ChevronRight size={16} /> Pages{" "}
                  </Link>{" "}
                  <ul className="bg-gray-100 pl-1 ml-6 mt-1 w-48 border-t-2 border-t-primary">
                    {" "}
                    <li>
                      {" "}
                      <Link
                        className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                        href={"/"}
                      >
                        {" "}
                        <ChevronRight size={16} /> About us{" "}
                      </Link>{" "}
                    </li>{" "}
                    <li>
                      {" "}
                      <Link
                        className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                        href={"/"}
                      >
                        {" "}
                        <ChevronRight size={16} /> About us{" "}
                      </Link>{" "}
                    </li>{" "}
                    <li>
                      {" "}
                      <Link
                        className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                        href={"/"}
                      >
                        {" "}
                        <ChevronRight size={16} /> About us{" "}
                      </Link>{" "}
                    </li>{" "}
                    <li>
                      {" "}
                      <Link
                        className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                        href={"/"}
                      >
                        {" "}
                        <ChevronRight size={16} /> About us{" "}
                      </Link>{" "}
                    </li>{" "}
                    <li>
                      {" "}
                      <Link
                        className="cursor-pointer mb-1 gap-1 hover:text-primary flex items-center"
                        href={"/"}
                      >
                        {" "}
                        <ChevronRight size={16} /> About us{" "}
                      </Link>{" "}
                    </li>{" "}
                  </ul>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    {" "}
                    <ChevronRight size={16} /> Contact{" "}
                  </Link>{" "}
                </li>{" "}
              </ul>{" "}
            </TabsContent>

            {/* CATEGORY TAB */}
            <TabsContent value="category">
              <div className="pl-3 py-1.5 overflow-y-scroll h-[calc(100vh-100px)]">
                <ul>
                  {categories.map((category) => (
                    <li
                      key={category.id}
                      className="flex flex-wrap justify-between items-center"
                    >
                      <Link
                        className="flex items-center hover:text-primary"
                        href="/"
                      >
                        <ChevronRight className="text-gray-400" size={16} />
                        {category.title}
                      </Link>

                      {category.children?.length > 0 && (
                        <>
                          <span
                            onClick={() => updateCollaps(category.id)}
                            className="pr-3"
                          >
                            <ChevronDown
                              className="bg-gray-300 text-gray-500 hover:bg-primary hover:text-white cursor-pointer"
                              size={18}
                            />
                          </span>

                          {category.isActive && (
                            <ul className="border-l ml-5 w-full pl-4">
                              {category.children.map((sub1) => (
                                <li
                                  key={sub1.id}
                                  className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30"
                                >
                                  <Link className="hover:text-primary" href="/">
                                    {sub1.title}
                                  </Link>

                                  {sub1.children?.length > 0 && (
                                    <ul className="border-l w-full pl-4">
                                      {sub1.children.map((sub2) => (
                                        <li
                                          key={sub2.id}
                                          className="mt-1 hover:text-primary relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30"
                                        >
                                          {sub2.title}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </>
  );
};

export default MobileNavigation;
