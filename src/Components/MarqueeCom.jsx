import React from "react";
import Marquee from "react-fast-marquee";

const MarqueeCom = () => {
  return (
    <div className="flex gap-5 items-center bg-gray-100 px-5 py-4">
      <button className="text-2xl bg-pink-600 text-white px-4 py-1">
        Latest
      </button>
      <Marquee pauseOnHover={true} speed={60} className="gap-5">
        <p className="text-lg font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium,
          corrupti.
        </p>
        <p className="text-lg font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium,
          corrupti.
        </p>
        <p className="text-lg font-semibold">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium,
          corrupti.
        </p>
      </Marquee>
    </div>
  );
};

export default MarqueeCom;
