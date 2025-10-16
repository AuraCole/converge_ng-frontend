import React from "react";
import Logo from "../assets/images/ConvergeLogo.png";
import Button from "../components/utils/button";
import LoginImage from "../assets/images/LoginImage.png";
const login = () => {
  return (
    <div className="flex">
      <div className="form">
        <img src={Logo} alt="logo" />
        <h1>Login</h1>
        <p>Login to access your converge account </p>
        <form action="">
          <div className="input-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
            />
          </div>
          <div className="input-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your email"
            />
          </div>
          <div className="flex items-center mb-4">
            <div className="flex items-center gap-2">
              <input type="checkbox" name="remember" id="remember" />
              <h3>Remember me</h3>
            </div>
            <div className="text-right mb-4">
              <a href="#forgot-password" className="text-[#FF8682]">
                Forgot Password?
              </a>
            </div>
          </div>
          <div className="">
            <Button text="login" />
          </div>
          <div className="">
            <p>
              Don't have an account?{" "}
              <a href="#signup" className="text-[#FF8682]">
                Sign up
              </a>
            </p>
          </div>
        </form>
      </div>
      <div className="image">
        <img src={LoginImage} alt="" srcset="" />
      </div>
    </div>
  );
};

export default login;
