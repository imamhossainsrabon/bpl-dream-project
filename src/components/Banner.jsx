import React, { useState } from "react";
import Gradient from "../assets/bg-shadow.png";
import HeroImage from "../assets/banner-main.png";

const Banner = () => {
    
  return (
    <div
      className={`cus-container rounded-3xl bg-[#131313] min-h-[545px] relative overflow-hidden`}
    >
      <img
        src={Gradient}
        alt="Gradient"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-10 flex flex-col items-center gap-[30px] px-0 py-[51px]">
        <img src={HeroImage} alt="Gradient" className="" />
        <h2 className="font-bold text-[40px] leading-[60px] tracking-[0%] text-center text-white">Assemble Your Ultimate Dream 11 Cricket Team</h2>
        <p className="cus-inter-font font-medium text-[24px] leading-[100%] tracking-[0%] text-center text-[#FFFFFFB2]">Beyond Boundaries Beyond Limits</p>
        <div className="border-[1px] border-[solid] border-[#E7FE29] rounded-[16px] p-[8px]">
            <button className="cursor-pointer bg-[#E7FE29] rounded-[12px] pt-[14px] pr-[20px] pb-[14px] pl-[20px] [box-shadow:4px_4px_20px_0px_#1313134D_inset] text-[#131313] font-bold text-[16px] leading-[100%] tracking-[0%]">Clain Free Credit</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
