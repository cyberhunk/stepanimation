import React from "react";
import { FiPhoneCall } from "react-icons/fi";
import "./MobileStper.scss";
import { IoBagAdd, IoCall } from "react-icons/io5";
import { IoMdMap } from "react-icons/io";
import { PiNetworkFill } from "react-icons/pi";
import { BiSolidReport } from "react-icons/bi";

function MobileStper({ data, pad }) {
  return (
    <section id="stepshow" className="m-auto w-[90%]">
      <h2
        className={`head stephead m-auto text-center leading-[115%] text-3xl font-bold`}
        dangerouslySetInnerHTML={{ __html: data?.heading }}
      ></h2>
      <p
        className="m-auto steppara mt-2 text-center mb-8"
        dangerouslySetInnerHTML={{ __html: data?.para }}
      ></p>
      {/* 1 */}
      {console.log(typeof pad, "padding")}
      <div
        className="cd flex items-start gap-3 p-5 pl-10 "
        style={{ marginLeft: pad }}
      >
        <div className="relative flex flex-col  items-center">
          <div className="nm absolute top-[-40px]  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent  select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
            1
          </div>
        </div>

        <div className="relative pd bg-[#f4f4f4] text-white rounded-xl  p-6 max-w-md shadow-lg">
          {/* <div className="absolute -left-3 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-[#fff]" /> */}
          <div className="z-10 w-12 h-12 rounded-2xl bg-[#DA4A43] flex items-center justify-center">
            <IoCall className="icon text-white text-xl" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-black mt-3">
              {data?.card[0]?.title}
            </h3>

            <p className="text-sm mt-1 text-gray-200  leading-relaxed">
              {data?.card[0]?.description}
            </p>
          </div>
        </div>
      </div>
      {/* 2 */}
      <div
        className="cd flex items-start gap-3 p-5 pl-10 "
        style={{ marginLeft: pad }}
      >
        <div className="relative flex flex-col  items-center">
          <div className="nm absolute top-[-40px]  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent  select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
            2
          </div>
        </div>

        <div className="relative pd bg-[#f4f4f4] text-white rounded-xl  p-6 max-w-md shadow-lg">
          {/* <div className="absolute -left-3 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-[#fff]" /> */}
          <div className="z-10 w-12 h-12 rounded-2xl bg-[#DA4A43] flex items-center justify-center">
            <IoMdMap className="icon text-white text-xl" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-black mt-3">
              {data?.card[1]?.title}
            </h3>

            <p className="text-sm mt-1 text-gray-200  leading-relaxed">
              {data?.card[1]?.description}
            </p>
          </div>
        </div>
      </div>
      {/* 3 */}
      <div
        className="cd flex items-start gap-3 p-5 pl-10 "
        style={{ marginLeft: pad }}
      >
        <div className="relative flex flex-col  items-center">
          <div className="nm absolute top-[-40px]  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent  select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
            3
          </div>
        </div>

        <div className="relative pd bg-[#f4f4f4] text-white rounded-xl  p-6 max-w-md shadow-lg">
          {/* <div className="absolute -left-3 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-[#fff]" /> */}
          <div className="z-10 w-12 h-12 rounded-2xl bg-[#DA4A43] flex items-center justify-center">
            <PiNetworkFill className="icon text-white text-xl" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-black mt-3">
              {data?.card[2]?.title}
            </h3>

            <p className="text-sm mt-1 text-gray-200  leading-relaxed">
              {data?.card[2]?.description}
            </p>
          </div>
        </div>
      </div>
      {/* 4 */}
      <div
        className="cd flex items-start gap-3 p-5 pl-10 "
        style={{ marginLeft: pad }}
      >
        <div className="relative flex flex-col  items-center">
          <div className="nm absolute top-[-40px]  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent  select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
            4
          </div>
        </div>

        <div className="pd relative bg-[#f4f4f4] text-white rounded-xl  p-6 max-w-md shadow-lg">
          {/* <div className="absolute -left-3 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-[#fff]" /> */}
          <div className="z-10 w-12 h-12 rounded-2xl bg-[#DA4A43] flex items-center justify-center">
            <IoBagAdd className="icon text-white text-xl" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-black mt-3">
              {data?.card[3]?.title}
            </h3>

            <p className="text-sm mt-1 text-gray-200  leading-relaxed">
              {data?.card[3]?.description}
            </p>
          </div>
        </div>
      </div>
      {/* 5 */}
      <div
        className="cd flex items-start gap-3 p-5 pl-10 "
        style={{ marginLeft: pad }}
      >
        <div className="relative flex flex-col  items-center">
          <div className="nm absolute top-[-40px]  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent  select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
            5
          </div>
        </div>

        <div className="pd relative bg-[#f4f4f4] text-white rounded-xl  p-6 max-w-md shadow-lg">
          {/* <div className="absolute -left-3 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[12px] border-r-[#fff]" /> */}
          <div className="z-10 w-12 h-12 rounded-2xl bg-[#DA4A43] flex items-center justify-center">
            <BiSolidReport className="icon text-white text-xl" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-black mt-3">
              {data?.card[4]?.title}
            </h3>

            <p className="text-sm mt-1 text-gray-200  leading-relaxed">
              {data?.card[4]?.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MobileStper;
