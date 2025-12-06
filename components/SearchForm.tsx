import { Search } from "lucide-react";

const SearchForm = () => {
  return (
    <div className="flex-1 px-6">
      <div className="relative">
        <input className="border w-full p-2 " type="text" />
        <button>
          <Search className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer hover:text-primary" />
        </button>
      </div>
    </div>
  );
};

export default SearchForm;
