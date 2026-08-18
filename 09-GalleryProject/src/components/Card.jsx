import React from "react";

const Card = ({ elem, idx }) => {
  return (
    <div key={idx}>
      <a href={elem.url} target="_blank">A
        <div className=" h-40 w-44  bg-white rounded-xl overflow-hidden ">
          <img
            className="h-full  w-full  object-cover "
            src={elem.download_url}
            alt="Not found"
          />
        </div>
        <h2 className="font-bold text-lg">{elem.author}</h2>
      </a>
    </div>
  );
};

export default Card;
