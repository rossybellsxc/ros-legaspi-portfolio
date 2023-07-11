import React, { useState } from "react";
import { BsPerson, BsTelephone } from "react-icons/bs";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { RiHome3Line } from "react-icons/ri";

const Sidebar = () => {
  // const [hoverIconStatus, setHoverIconStatus] = useState(0);

  // const iconSelection = (icon) => {
  //   setHoverIconStatus(icon);
  // };

  return (
    <div
      className="fixed top-0 left-0 h-screen w-24
            flex flex-col justify-center items-center gap-y-10
            bg-red-600 text-white shadow-lg z-10
            "
    >
      <SidebarIcon
        icon={<RiHome3Line />}
        size="text-4xl"
        text="Home"
        // onMouseEnter={iconSelection(3)}
        // onMouseLeave={iconSelection(0)}
      />
      <SidebarIcon
        icon={<BsPerson />}
        size="text-4xl"
        text="About me"
        // onMouseEnter={iconSelection(1)}
        // onMouseLeave={iconSelection(0)}
      />
      <SidebarIcon
        icon={<HiOutlineDesktopComputer />}
        size="text-4xl"
        text="Skills and Experience"
        // onMouseEnter={iconSelection(2)}
        // onMouseLeave={iconSelection(0)}
      />
      <SidebarIcon
        icon={<BsTelephone />}
        size="text-4xl"
        text="Contact me!"
        // onMouseEnter={iconSelection(3)}
        // onMouseLeave={iconSelection(0)}
      />
    </div>
  );
};

const SidebarIcon = ({ icon, size, text }) => (
  <div className={`flex items-center justify-center group`}>
    <i
      className={`bg-red-400 group-hover:bg-red-300 rounded-full p-4 ${size} group-hover:scale-125 transition-all`}
    >
      {icon}
    </i>
    <span className="absolute w-auto p-2 m-2 min-w-max bg-pink-500 rounded-md shadow-md left-24 text-2xl scale-0 group-hover:scale-100 transition-all">
      {text}
    </span>
  </div>
);

export default Sidebar;
