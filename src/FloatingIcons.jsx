import React from "react";
import { TbBrandFacebook } from "react-icons/tb";
import { RiLinkedinBoxLine } from "react-icons/ri";
import { HiOutlineMail } from "react-icons/hi";

const FloatingIcons = () => {
  return (
    <div className="fixed bottom-0 right-0 w-auto z-10 p-2 m-2 justify-end flex flex-row">
      <BottomIcons icon={<TbBrandFacebook />} size={"text-5xl"} />
      <BottomIcons icon={<RiLinkedinBoxLine />} size={"text-5xl"} />
      <BottomIcons icon={<HiOutlineMail />} size={"text-5xl"} />
    </div>
  );
};

const BottomIcons = ({ icon, size }) => (
    <div className={`flex items-center justify-center group`}>
    <i className={`text-gray-50 p-3 m-3 bg-pink-600 ${size} rounded-full hover:scale-125 hover:bg-pink-500 transition-all`}>{icon}</i>
  </div>
);

export default FloatingIcons;
