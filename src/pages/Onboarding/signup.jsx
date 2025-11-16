import React from "react";
import Layout from "./Layout";
import SignupImage from "../../assets/images/SignupImage.png";
import Button from "../../components/utils/Button";
import { GoogleLogin } from "@react-oauth/google";

const signup = () => {
  return (
    // <Layout title=" Sign up "
    // image={SignupImage}
    // subtitle="Login to access your converge account"
    // buttonElement={<Button text="Create an Account" extrClass=" bg-[#515DEF] mt-6 text-black rounded-[4px] " />}
    //   className=" grid ">

    //     <form action="" className="w-[512px] ml-3.5 my-4 ">
    //     <div className="grid mb-4 ">
    //       <label htmlFor="email">Email</label>
    //       <input
    //         type="email"
    //         name="email"
    //         id="email"
    //         placeholder="Enter your email"
    //         className=" h-[56px] bg-white   border rounded-[4px] px-4 py-2"
    //       />
    //     </div>
    //     <div className="grid">
    //       <label htmlFor="password">Password</label>
    //       <input
    //         type="password"
    //         name="password"
    //         id="password"
    //         placeholder="Enter your password"
    //         className="w-[512px] h-[56px] bg-white border rounded-[4px] px-4 py-2"
    //       />
    //     </div>
    //     <div className="flex justify-between  text-center align-middle mt-4 w-[512px]">
    //       <div className="flex  items-center  gap-2">
    //         <input type="checkbox" name="remember" id="remember" />
    //         <h3>Remember me</h3>
    //       </div>
    //       <div className="text-right ">
    //         <a href="#forgot-password" className="text-[#FF8682]">
    //           Forgot Password?
    //         </a>
    //       </div>
    //     </div>

    //     <Button text="Sign Up" extraClass=" justify-center my-10 sm:w-[350px] lg:w-[512px]  " />

    //     <div className=" flex justify-center mt-4 ">
    //       <p>
    //         Don't have an account?{" "}
    //         <a href="#signup" className="text-[#FF8682]">
    //           Sign up
    //         </a>
    //       </p>
    //     </div>

    //   </form>
    // </Layout>

    <>
      <div className="flex  gap-6.5     ">
        <img src={SignupImage} alt="" className="w-[500px]  lg:w-[649px]" />
        <div className="">
          <div className=" w-[350px] sm:w-[649px]">
            <h2 className=" text-[40px] text-[#313131] font-semibold font-[poppins]">
              Sign Up
            </h2>
            <h4 className="pt-4">
              Let’s get you all set up so you can access your personalised
              dashboard.
            </h4>
          </div>
          <form action="" className=" w-[400px] sm:w-[630px] items-center ">
            <div className="flex gap-3 md:gap-6.5 pt-6  w-[400px] sm:w-[649px] ">
              <input
                type="text"
                id="firstName"
                placeholder="John "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
              <input
                type="text"
                id="lastname"
                placeholder="Doe"
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px]  "
              />
            </div>
            <div className="flex gap-3 md:gap-6.5 pt-6 w-[400px] sm:w-[649px]">
              <input
                type="email"
                id="email"
                placeholder="JohnDoe@mail.com "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
              <input
                type="Tel"
                id="telephone"
                placeholder="+2349012345678"
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px]  "
              />
            </div>
            <div className="flex flex-col gap-3 pt-6 w-[400px] sm:w-[649px] ">
              <input
                type="password"
                id="password"
                placeholder="****************"
                className="w-full sm:w-[649px]  h-[56px] bg-white border rounded-[4px]  pl-[20px]"
              />
              <input
                type="password"
                id="confirmPassword"
                placeholder="****************"
                className=" w-full sm:w-[649px]  h-[56px] bg-white border rounded-[4px] mt-6 pl-[20px]"
              />
            </div>
            <div className="flex gap-3 md:gap-6.5 pt-10  w-[400px] sm:w-[649px]">
              <input
                type=""
                text
                id="country"
                placeholder="Country "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
              <input
                type=""
                text
                id="State"
                placeholder="State "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
            </div>
            <div className="flex gap-3 md:gap-6.5 pt-6  w-[400px] sm:w-[649px]">
              <input
                type=""
                text
                id="localgovt"
                placeholder="Local Govt "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
              <input
                type=""
                text
                id="postalCode"
                placeholder="Postal code "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
            </div>
            <div className="flex flex-col gap-3 pt-6  w-[400px] sm:w-[649px] my-3">
              <input
                type="text"
                id="Address"
                placeholder="  5 Herbert Macaulay Street off  Freedom Way, Lekki Phase 1 Lagos, State"
                className="w-full sm:w-[649px]  h-[56px] bg-white border rounded-[4px]  pl-[20px]"
              />
            </div>
            <div className="flex gap-3 md:gap-6.5 pt-6  w-[400px] sm:w-[649px]">
              <input
                type="number"
                id="BVN"
                placeholder="24577888889999 "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
              <input
                type="number"
                id="NIN"
                placeholder="344555566321905 "
                className="w-[194px] sm:w-[643px] h-[56px] bg-white border rounded-[4px] pl-[20px] "
              />
            </div>

            <div className="flex  items-center mt-6  gap-2">
              <input type="checkbox" name="remember" id="remember" />
              <h3 className="text-[14px] font-[600]  font-[Poppins] ">
                I agree to all the{" "}
                <span className="text-[#FF8682] ">Terms</span> and{" "}
                <span className="text-[#FF8682]">Privacy Policies</span>{" "}
              </h3>
            </div>
            <div className="w-full sm:w-[649px]  h-[56px] border rounded-[4px]  pl-[20px]">
              <Button text="Create an Account" className="w-[649px] " />
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default signup;
