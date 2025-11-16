import Layout  from './Onboarding/Layout'
import React from 'react'
import forgotPwdImg from '../assets/images/forgotPwdImg.png'
import Button from '../components/utils/Button'
import { Link, useNavigate } from 'react-router'



const ForgotPassword = () => {
const navigate = useNavigate();
const backToLogin = () => {
      navigate('/login');
    };

  return (
    <div className='relative'>
      <span className='absolute'>
        <Link to= "/login" onClick={backToLogin}> &lt; </Link> 
      </span>
  
       
    <Layout title=" Forgot Password " 
    showBackArrow={true}
    subtitle="Don’t worry, happens to all of us. Enter your email below to  recover your password"
    image={forgotPwdImg}
    buttonElement={
    <Button 
    text=" "
      extrClass="bg-[#515DEF] mt-6  text-black rounded-[4px]" />}
      className="">
          
          

        <form action="" className=" my-4  ml-4  ">
            <div className=" grid  ">
              <label htmlFor="password">Email</label>
              <input
                type="email"
            
                id="password"
                placeholder="John Doe@email"
                className="sm:w-[350px] lg:w-[512px] h-[56px] bg-white border rounded-[4px]  py-2 px-4"
              />
            </div >

        <div >
        <Button text ='Submit' extraClass=" justify-center my-10 sm:w-[350px] lg:w-[512px]  " />
        </div>

        </form>


    </Layout>
      </div>
  )
}

export default ForgotPassword