import React, { Children } from "react";
import Logo from "../../assets/images/ConvergeLogo.png";
// import Button from "../../components/utils/Button";

const OnboardingLayout = ({ title, subtitle, image, children, buttonElement }) => {
  return (
    <div className="grid md:grid-cols-2 md:gap-[150px] min-h-screen    ">
      <div className="sm:ml-[12px] md:ml-[20px] ml-[10px] sm:mt-[30px] mt-[50px]   ">
        <img src={Logo} alt="logo" className=" " />
        {/* left-side form input */}
        <div className=" ml-[10px] sm:ml-[20px] md:ml-[30px] lg:ml-[40px] pt-[100px] text-[#313131] ">
          <h1 className="   font-poppins font-600 font-semibold text-[40px ] w-max">
            {" "}
            {title}{" "}
          </h1>
          <h3 className="mt-4 font-500 text-[16px]  font-poppins  ">
            {subtitle}
          </h3>
          <div className="  ">
          {children}
          </div>
          <div className=" mb-4">

          {buttonElement}
          </div>
        </div>
      </div>
      {/* right-side */}
      <div className="hidden  sm:flex  ">
        <img src={image} alt="illustration" className="" />
      </div>
    </div>
  );
};

export default OnboardingLayout;
