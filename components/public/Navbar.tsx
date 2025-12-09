import CategoryList from "@/components/CategoryList";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

      <div className="absolute top-0 left-0 w-[260px] h-screen shadow-md bg-gray-100 z-10 lg:hidden">
        <h4 className="bg-primary h-10 text-white pl-3 flex justify-between items-center text-xl">
          Navigation
          <X size={16} className="mr-2 cursor-pointer" />
        </h4>
        <div>
          <Tabs defaultValue="menu" className="">
            <TabsList className="rounded-none w-full">
              <TabsTrigger value="menu">Menu</TabsTrigger>
              <TabsTrigger value="category">Category</TabsTrigger>
            </TabsList>
            <TabsContent value="menu">
              <ul className="">
                <li>
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1  hover:text-primary"
                    href={"/"}
                  >
                    <ChevronRight size={16} />
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    className="cursor-pointer flex items-center  px-2 py-1 hover:text-primary"
                    href={"/"}
                  >
                    <ChevronRight size={16} />
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1  hover:text-primary"
                    href={"/"}
                  >
                    <ChevronRight size={16} />
                    Compaign
                  </Link>
                </li>
                <li>
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1  hover:text-primary"
                    href={"/"}
                  >
                    <ChevronRight size={16} />
                    Blog
                  </Link>
                </li>
                <li className="relative group">
                  <Link
                    className="cursor-pointer flex items-center px-2 py-1  hover:text-primary"
                    href={"/"}
                  >
                    <ChevronRight size={16} />
                    Pages
                  </Link>

                  <ul className="bg-gray-100 pl-1 ml-6 mt-1 w-48 border-t-2 border-t-primary">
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
                    className="cursor-pointer flex items-center px-2 py-1  hover:text-primary"
                    href={"/"}
                  >
                    <ChevronRight size={16} />
                    Contact
                  </Link>
                </li>
              </ul>
            </TabsContent>
            <TabsContent value="category">
              <div className="pl-3 py-1.5">
                <ul>
                  <li className="flex flex-wrap justify-between items-center">
                    <Link
                      className="flex items-center hover:text-primary"
                      href={"/"}
                    >
                      <ChevronRight
                        className="text-gray-400 cursor-pointer"
                        size={16}
                      />
                      Women Clothing
                    </Link>{" "}
                    <span className="pr-3">
                      <ChevronDown
                        className="bg-gray-300 text-gray-500 hover:bg-primary hover:text-white cursor-pointer"
                        size={18}
                      />
                    </span>
                    <ul className="border-l w-full ml-5 pl-4">
                      <li className="mt-1 relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30">
                        <Link className="hover:text-primary" href={"/"}>
                          Show
                        </Link>
                        <ul className="border-l w-full pl-4">
                          <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                            <Link href={"/"}>Show</Link>
                          </li>
                          <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                            <Link href={"/"}>Nikab</Link>
                          </li>
                          <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                            <Link href={"/"}>Borka</Link>
                          </li>
                          <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                            <Link href={"/"}>Hijab</Link>
                          </li>
                        </ul>
                      </li>
                      <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                        <Link href={"/"}>Nikab</Link>
                      </li>
                      <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                        <Link href={"/"}>Borka</Link>
                      </li>
                      <li className="relative before:absolute before:w-2 before:border-t before:top-3.5 before:-left-4 before:opacity-30 hover:text-primary">
                        <Link href={"/"}>Hijab</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="flex justify-between items-center">
                    <Link
                      className="flex items-center hover:text-primary"
                      href={"/"}
                    >
                      <ChevronRight
                        className="text-gray-400 cursor-pointer"
                        size={16}
                      />
                      Men Clothing
                    </Link>{" "}
                    <span className="pr-3">
                      <ChevronDown
                        className="bg-gray-300 text-gray-500 hover:bg-primary hover:text-white cursor-pointer"
                        size={18}
                      />
                    </span>
                  </li>
                  <li className="flex justify-between items-center">
                    <Link
                      className="flex items-center hover:text-primary"
                      href={"/"}
                    >
                      <ChevronRight
                        className="text-gray-400 cursor-pointer"
                        size={16}
                      />
                      Children
                    </Link>{" "}
                    <span className="pr-3">
                      <ChevronDown
                        className="bg-gray-300 text-gray-500 hover:bg-primary hover:text-white cursor-pointer"
                        size={18}
                      />
                    </span>
                  </li>
                  <li className="flex justify-between items-center">
                    <Link
                      className="flex items-center hover:text-primary"
                      href={"/"}
                    >
                      <ChevronRight
                        className="text-gray-400 cursor-pointer"
                        size={16}
                      />
                      Electronics
                    </Link>{" "}
                    <span className="pr-3">
                      <ChevronDown
                        className="bg-gray-300 text-gray-500 hover:bg-primary hover:text-white cursor-pointer"
                        size={18}
                      />
                    </span>
                  </li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default Navbar;
