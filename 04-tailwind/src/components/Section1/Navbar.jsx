import React from "react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-8 py-18 ">
      <h4 className="bg-black text-white px-4 py-2 uppercase rounded-full t ">
        Target Audience
      </h4>
      <button
        className="bg-gray-500 text-white px-4 py-2 uppercase rounded-full tracking-widest text-sm"
      >
        digital Banking Platform
      </button>
    </div>
  );
};

export default Navbar;
