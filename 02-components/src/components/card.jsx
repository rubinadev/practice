import React from "react";

const card = (props) => {
  console.log(props);
  return (
    <div>
      <h1>{props.user},{props.age}</h1>
    </div>
  );
};

export default card;
