"use client";

import React, { useState, FC } from "react";
// import Link from "next/link";
import { SlArrowDown } from "react-icons/sl";
import { TbAdjustmentsHorizontal } from "react-icons/tb";

const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };
  return (
    <>
      <div className="bg-white pt-8 pb-4 relative">
        <div className="flex flex-row justify-between mx-10">
          <button
            className="text-xl flex flex-row gap-2 items-center border border-gray-300 rounded-xl text-black px-1 shadow-lg"
            onClick={handleOpen}
          >
            <TbAdjustmentsHorizontal className="w-7 h-7" />
            Display
            <SlArrowDown
              className={`w-4 h-4 transition-tranform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
        {isOpen && (
          <div className="absolute mx-10 my-2 mr-260 bg-white text-black border border-black rounded-xl shadow-lg py-4 px-4 z-50">
            <div className="flex flex-col gap-4">
              <div className="flex flex-row gap-30 justify-between">
                <span>Grouping</span>
                <button className="flex flex-row items-center gap-2 border border-black rounded-xl px-2">
                  Status
                  <SlArrowDown className="w-2 h-2" />
                </button>
              </div>
              <div className="flex flex-row gap-30 justify-between">
                <span>Ordering</span>
                <button className="flex flex-row items-center gap-2 border border-black rounded-xl px-2">
                  Priority
                  <SlArrowDown className="w-2 h-2" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
