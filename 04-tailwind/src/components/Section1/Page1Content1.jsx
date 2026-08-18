import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1Content1 = (props) => {
  return (
    <div className="pb-10 pt-6 flex h-[66vh] gap-10  px-18 items-center">
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  );
};

export default Page1Content1;
