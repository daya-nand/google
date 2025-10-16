import { SlChemistry } from "react-icons/sl";
import { IoApps } from "react-icons/io5";
const Header = () => {
  return (
    <div className="w-full min-w-sm bg-[#202124]">
      <header className="flex justify-between p-4  pt-[10px] pb-0 text-[16px] text-white">
        <div className="flex space-x-4 ml-2 items-center cursor-pointer">
          <a className="hover:underline" href="">
            About
          </a>
          <a className="hover:underline" href="">
            Store
          </a>
        </div>

        <div>
          <div className="flex space-x-4 ml-2 items-center cursor-pointer ">
            <a className="hover:underline text-[14px]" href="">
              Gmail
            </a>
            <a className="hover:underline text-[14px]" href="">
              Images
            </a>
            <div className="flex space-x-1 w-full align-center justify-center">
              <a
                className="text-[20px] hover:bg-gray-100 hover:text-black flex align-center p-2 rounded-full"
                href=""
              >
                <SlChemistry />
              </a>
              <a
                className="text-[20px] hover:bg-gray-100 hover:text-black ml-0 flex align-center p-2 rounded-full"
                href=""
              >
                <IoApps />
              </a>
              <a
                href=""
                className="flex items-center justify-center h-8 w-8 mt-1 rounded-full bg-pink-500 font-semibold text-[14px] hover:shadow-gray-500 transition-shadow"
              >
                D
              </a>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
