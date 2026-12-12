import React from "react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between py-8 px-18">
      <h4 className="bg-black text-white rounded-full px-6 py-2 uppercase text-sm">
        {" "}
        Target Audience{" "}
      </h4>
      <button className="bg-gray-300 text-black px-6 py-2 rounded-full tracking-widest text-sm uppercase">
        {" "}
        Digital Banking Platform
      </button>
    </div>
  );
};

export default Navbar;
