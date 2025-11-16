import React from "react";
import Logo from "../../assets/images/ConvergeLogo.svg";
// import Button from "../../components/utils/Button";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router";

const OnboardingLayout = ({ title, subtitle, image, children, showBackArrow }) => {
  const navigate = useNavigate();
  const backToLogin = () => {navigate('/login')};
  return (
    <div className="grid md:grid-cols-2 md:gap-[150px] min-h-screen    ">
      <div className="sm:ml-[12px] md:ml-[15px] ml-[20px] sm:mt-[30px] mt-[50px]   ">
        <img src={Logo} alt="logo" className="ml-[50px]" />
        {/* left-side form input */}
        <div className=" ml-[40px]  lg:ml-[70px] pt-[100px] text-[#313131]  ">
         <div className="ml-3"
         name='titles'>
          <div>
            {showBackArrow && <span className="cursor-pointer "> &lt;
              onClick={navigate(backToLogin)}
               </span>}
          </div>
          <h1 className="   font-poppins font-600 font-semibold text-[40px]  ">
            {" "}
            {title}{" "}
          </h1>
          <h3 className="mt-4 font-500 text-[16px] w-[400px]  font-poppins  ">
            {subtitle}
          </h3>
         </div>
          <div className="  ">
          {children}
          <div className=" mt-10 justify-center h-[56px] my-10 sm:w-[350px] lg:w-[512px]  " >

           <GoogleLogin 
            onSuccess={(credentialResponse) => {
            console.log(credentialResponse)}}
            onError={() => {
            console.log("Login Failed");
              }}
          />
          </div>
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
