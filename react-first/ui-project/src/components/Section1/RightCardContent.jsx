import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
      <h2 className="bg-white rounded-full text-xl h-12 w-12 font-semibold flex justify-center items-center">
        {props.id + 1}
      </h2>
      <div>
        <p className=" text-shadow-2xs text-lg leading-relaxed text-white mb-14">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illum
          dignissimos quasi iure quibusdam perferendis consectetur.
        </p>
        <div className="flex justify-between">
          <button className="bg-blue-600 text-white px-8 py-3 font-medium rounded-full text-lg">
            {props.tag}
          </button>
          <button className="bg-blue-600 text-white px-4 py-3 font-medium rounded-full ">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
