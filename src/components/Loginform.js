import React, { useState } from 'react'
import { FiEyeOff } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { Link, useNavigate } from 'react-router-dom';
import {toast} from "react-hot-toast"




 
export const Loginform = ({setisloggedin}) => {
    const [formdata,setformdata] =useState ({
        email: " " ,password: " "
    })
    const [showpassword,setshowpassword] =useState(false)
     function changehandler(event) {
        setformdata((predata) => (
            {
            ...predata ,[event.target.name]:event.target.value }

        )
        )
    }
    const navigate=useNavigate();
  function sumbithandler(event) {
    event.preventDefault();
    setisloggedin(true);
    toast.success("Logged In")
    navigate("/dashboard")


  }
  return (
    <form onSubmit={sumbithandler}
    className='flex flex-col w-full gap-y-4 mt-6'
    >
<label className='w-full'>
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Email Address
     <sup className='text-pink-200'>*</sup>
    </p>
    <input required
 type='email'
  value={formdata.email}
 onChange={changehandler}
 placeholder='Enter Email Address'
 name='email'
 className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'
  />
</label>

<label  className='w-full relative' >
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Password
     <sup className='text-pink-200'>*</sup>
    </p>
    <input required
 type={showpassword ? ("text") : ("password")}
  value={formdata.password}
 onChange={changehandler}
 placeholder='Enter password'
 name='password'
 className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'
  />
  <span
  className='absolute right-3 top-[38px] cursor-pointer'
   onClick={() => setshowpassword((prev) =>!prev) }>
    {showpassword ? (<FiEyeOff fontSize={24} fill='#AFB2BF' />) : (<FiEye fontSize={24} fill='#AFB2BF' />)}
  </span>
  <Link to ="#">
     <p className='text-xs mt-1 text-blue-100 ml-auto max-w-max'>forgot password</p>
  </Link>
</label>
<button className='bg-yellow-50 rounded-[8px] font-medium text-richblack-900 px-[12px] py-[8px]'>
  Sign IN
</button>

    </form>
  )
}
