import React from "react";
import Layout from "./Onboarding/Layout";
import Button from "../components/utils/Button";
import LoginImage from "../assets/images/LoginImage.png";
import { Link } from "react-router";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  return (
    <Layout
      title=" Login "
      subtitle="Login to access your converge account"
      image={LoginImage}
      className=" "
      buttonElement={
        <Button
          text="Login"
          extrClass=" bg-[#515DEF] mt-6  text-black rounded-[4px]  "
        />
      }
      
    >
      <form action="" className=" justify-center my-4 mx-3 ">
        <div className="grid my-3">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            className="  sm:w-[350px] lg:w-[512px] h-[56px] bg-white border rounded-[4px]  px-4 py-2"
          />
        </div>
        <div className="grid my-3">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            className="  sm:w-[350px] lg:w-[512px] h-[56px] bg-white border rounded-[4px]  px-4 py-2"
          />
        </div>


 <div className="flex justify-between  text-center align-middle mt-4 w-[512px]">
          <div className="flex  items-center  gap-2">
            <input type="checkbox" name="remember" id="remember" />
            <h3>Remember me</h3>
          </div>
          <div className="text-right ">
            <Link to="/forgotpassword" className="text-[#FF8682]">
           
              Forgot Password?
            </Link>
          </div>
        </div>



       
        <div className=" flex justify-center mt-4 ">
          <p>
            Don't have an account?{" "}
            <Link to="/signup" className="text-[#FF8682]">
              Sign up
            </Link>
          </p>
        </div>
        <Button text="Login" extraClass=" justify-center my-10 sm:w-[350px] lg:w-[512px]  " />
      </form>
     
    </Layout>
  );
};

export default Login;
