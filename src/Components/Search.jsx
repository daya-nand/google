import { IoMdSearch } from "react-icons/io";
import { FaMicrophone } from "react-icons/fa";
import { SiGooglelens } from "react-icons/si";
const Search = () => {
  return (
    <div className="w-full pt-5 px-4 bg-[#202124] p-5">
      <div className="flex items-center w-full max-w-[600px] mx-auto  bg-[#4d5156] border border-gray-300 rounded-full p-4 py-2 shadow-sm hover:shadow-md transition-shadow">
        {/* 🔍 Search icon */}
        <IoMdSearch className="text-gray-500 text-2xl mr-3" />

        {/* 📝 Input */}
        <input
          type="text"
          placeholder="Search Google or type a URL"
          className="flex-grow h-10 focus:outline-none text-[#ccd9e7] text-[15px]"
        />

        {/* 🎤 Mic icon */}
        <FaMicrophone className="ml-3 cursor-pointer text-2xl text-[#d8e3ee]" />
        <SiGooglelens className="ml-3 cursor-pointer text-2xl text-[#d8e3ee]" />
      </div>

      <div className="w-full flex items-center justify-center mt-8 pb-4 pt-2">
        <div className="flex space-x-4">
          <button className="bg-[#303134] text-[#9aa0a6] px-4 py-2 rounded-lg border border-transparent hover:border-gray-400 transition-all duration-200">
            Google Search
          </button>

          <button className="bg-[#303134] text-[#9aa0a6] px-4 py-2 rounded-lg border border-transparent hover:border-gray-400 transition-all duration-200">
            I'm Feeling Lucky
          </button>
        </div>
      </div>
    </div>
  );
};

export default Search;
