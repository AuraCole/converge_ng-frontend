import Layout  from './Onboarding/Layout'
import React from 'react'
import forgotPwdImg from '../assets/images/forgotPwdImg.png'
import Button from '../components/utils/Button'


const ForgotPassword = () => {
  return (
    <Layout title=" Forgot Password " 
    subtitle="Don’t worry, happens to all of us. Enter your email below to recover your password"
    image={forgotPwdImg}
    buttonElement={
    <Button text="Reset Password" extrClass=" bg-[#515DEF] mt-6 text-black rounded-[4px] " />}
      className="m-0 auto">
        <form action="" className="w-[512px] my-4 ">
             <div className="grid">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            className="w-[512px] h-[56px] bg-white border rounded-[4px] px-4 py-2"
          />
        </div>


        </form>


    </Layout>
  )
}

export default ForgotPassword