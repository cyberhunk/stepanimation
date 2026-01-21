import React from "react";
import "./Stepers.scss";

import { IoBagAdd, IoCall } from "react-icons/io5";
import { IoMdMap } from "react-icons/io";
import { PiNetworkFill } from "react-icons/pi";
import { BiSolidReport } from "react-icons/bi";

function Stepers({ data }) {
  console.log(data)
  return (
    <>
      <section id="stephide" className="mt-10">
        <h2
          className={`head m-auto text-4xl font-bold text-center leading-[115%]`}
          dangerouslySetInnerHTML={{ __html: data?.heading }}
        ></h2>
        <p
          className="m-auto mt-2 text-center mb-8"
          dangerouslySetInnerHTML={{ __html: data?.para }}
        ></p>
        <div className="stepwrap relative  pt-25">
          <div className="steper-container">
            {/* 1 */}
            <div className="max-h-[250px] flex justify-end  stepers">
              <div className="stepcard w-[320px]  z-10 h-[155px] mt-[-80px]   bg-white rounded-2xl p-4">
                <div className="absolute one numbs left-[-70px] opacity-100  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
                  1
                </div>
                {/* Icon */}
                <div className="icons w-12 h-12 rounded-xl bg-red-500  flex items-center justify-center">
                  {data?.icon || <IoCall className="icon text-white text-xl" />}
                </div>

                {/* Content */}
                <div>
                  <h3 className=" text-md  font-semibold text-gray-900">
                    {data?.card[0]?.title}
                  </h3>

                  <p
                    className="text-sm text-gray-600 leading-relaxed"
                    style={{ fontSize: "14px" }}
                  >
                    {data?.card[0]?.description}
                  </p>
                </div>
              </div>
              <div className="box non bx box-1  h-[200px] w-[200px]"></div>
              <div className="box box-1  h-[200px] w-[200px]"></div>
              <div className="box box-1  h-[200px] w-[200px]"></div>
              <div className="box box-1  h-[200px] w-[200px]"></div>
              <div className="box box-1  h-[200px] w-[200px]"></div>
            </div>

            {/* 2 */}
            <div className="max-h-[200px] flex justify-end stepers">
              <div className="stepcard w-[320px] z-10 h-[155px] mt-[-80px] mr-[100px]  sm:w-[360px] bg-white rounded-2xl p-4 ">
                <div className="absolute numbs left-[-90px] opacity-100  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
                  2
                </div>
                {/* Icon */}
                <div className="icons w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center -md">
                  {data?.icon ? (
                   < data.icon className="icon text-white text-xl"  />
                  ) : (
                    <IoMdMap className="icon text-white text-xl" />
                  )}
                  
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-md font-semibold text-gray-900">
                    {data?.card[1]?.title}
                  </h3>

                  <p
                    className=" text-sm text-gray-600 leading-relaxed"
                    style={{ fontSize: "14px" }}
                  >
                    {data?.card[1]?.description}
                  </p>
                </div>
              </div>
              {/* <div className="box box-2 max-w-[200px] h-[200px] w-[200px]"></div> */}
              <div className="box  box-2  h-[200px] w-[200px]"></div>
              <div className="box box-2  h-[200px] w-[200px]"></div>
              <div className="box box-2  h-[200px] w-[200px]"></div>
            </div>

            {/* 3 */}
            <div className="max-h-[200px] flex justify-end stepers">
              <div className="stepcard w-[320px] z-10 h-[155px] mt-[-80px] mr-[80px]  sm:w-[360px] bg-white rounded-2xl p-4 -[0_25px_60px_rgba(0,0,0,0.15)]">
                <div className="absolute numbs left-[-90px] opacity-100  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
                  3
                </div>
                {/* Icon */}
                <div className="icons w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center -md">
                  {data?.icon || (
                    <PiNetworkFill className="icon text-white text-xl" />
                  )}
                </div>

                {/* Content */}
                <div>
                  <h3 className=" text-md font-semibold text-gray-900">
                    {data?.card[2]?.title}
                  </h3>

                  <p
                    className=" text-sm text-gray-600 leading-relaxed"
                    style={{ fontSize: "14px" }}
                  >
                    {data?.card[2]?.description}
                  </p>
                </div>
              </div>
              {/* <div className="box  box-3  h-[200px] w-[200px]"></div> */}
              <div className="box  box-3  h-[200px] w-[200px]"></div>
              <div className="box box-3  h-[200px] w-[200px]"></div>
            </div>

            {/* 4 */}
            <div className="max-h-[200px] flex justify-end stepers">
              <div className="stepcard w-[320px] z-10 h-[155px] z-10 mt-[-76px] mr-[60px]  sm:w-[360px] bg-white rounded-2xl p-4 -[0_25px_60px_rgba(0,0,0,0.15)]">
                <div className="numbs absolute left-[-100px] opacity-100  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
                  4
                </div>
                {/* Icon */}
                <div className="icons w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center ">
                  {data?.icon || (
                    <IoBagAdd className="icon text-white text-xl" />
                  )}
                </div>

                {/* Content */}
                <div>
                  <h3 className=" text-md font-semibold text-gray-900">
                    {data?.card[3]?.title}
                  </h3>

                  <p
                    className=" text-sm text-gray-600 leading-relaxed"
                    style={{ fontSize: "14px" }}
                  >
                    {data?.card[3]?.description}
                  </p>
                </div>
              </div>
              {/* <div className="box box-4  h-[200px] w-[200px]"></div> */}
              <div className="box  box-4  h-[200px] w-[200px]"></div>
            </div>

            {/* 5 */}
            <div className="max-h-[200px] flex justify-end ss  ">
              <div className="stepcard relative w-[320px] z-10 h-[155px] mt-[-66px] mr-[70px]  sm:w-[360px] bg-white rounded-2xl p-4 flex flex-col justify-around">
                <div className="absolute numbs left-[-90px] opacity-100  text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
                  5
                </div>
                {/* Icon */}
                <div className="icons w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center -md">
                  {data?.icon || (
                    <BiSolidReport className="icon text-white text-xl" />
                  )}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-md font-semibold text-gray-900">
                    {data?.card[4]?.title}
                  </h3>

                  <p
                    className="text-sm text-gray-600 leading-relaxed"
                    style={{ fontSize: "14px" }}
                  >
                    {data?.card[4]?.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <h3
            className="hedd absolute bottom-50 left-10   md:left-[20px] text-[1.5rem] md:text-[1.8rem]  font-thin "
            dangerouslySetInnerHTML={{ __html: data?.message }}
          ></h3>
        </div>
      </section>
    </>
  );
}

export default Stepers;
