import React from "react";
import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div className=" absolute top-0 left-0 h-full w-full  p-8   flex flex-col justify-between">
      <h2 className="bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center">
        {props.id + 1}
      </h2>
      <div>
        <p className=" text-shadow-2xs text-xl leading-relaxed text-amber-100 mb-14 ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
          corrupti sequi ex architecto facere?
        </p>
        <div className=" flex  justify-between ">
          <button className=" bg-amber-900 text-white font-medium px-8 py-2 rounded-full  ">
            {props.tag}
          </button>
          <button className="bg-amber-800 text-white font-medium px-3 py-2 rounded-full">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
