import React, { useState } from 'react'
import { FiEyeOff,FiEye } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import {toast} from 'react-hot-toast'

export const Signupform = ({setisloggedin}) => {
  const [formdata,setformdata]  =useState ( {
    firstname :"" ,lastname: "",email : "",password :" ",confirmpassword : ""
   }  )
   const [showpassword,setshowpassword] =useState(false)
   function changehandler(event) {
        setformdata((predata) =>(
            {
            ...predata ,[event.target.name]:event.target.value }

        )
        )
    }
    const navigate=useNavigate();

  function submithandler(event) {
        event.preventDefault();
        if(formdata.password !== formdata.confirmpassword){
          toast.error("Password do not match")
        }
        if(formdata.password === formdata.confirmpassword){
          toast.success("Account Created")
          setisloggedin(true)
          navigate("/dashboard")
        }
       
  }
  return (
    <div >
   {/* student instructor tab  */}
   <div>
    <button>Student</button> 
   <button>Instuctor</button> 
   </div>
   <form onSubmit={submithandler}>
   {/* contains  first  name  or last name   */}
   <div className='flex  justify-between ' >
    <label >
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]' >First Name <sup className='text-pink-200'>*</sup></p>
    <input
    required
    name="firstname"
    type='text'
    onChange={changehandler}
    placeholder='Enter first name'
    value={formdata.firstname}
    className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'

     />
   </label>

   <label>
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Last Name<sup className='text-pink-200'>*</sup></p>
    <input
    required
    name="lastname"
    type='text'
    onChange={changehandler}
    placeholder='Enter last name'
    value={formdata.lastname}
    className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'

     />
   </label>
   </div>
   {/* email address  */}
   <label>
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Email Address<sup className='text-pink-200'>*</sup></p>
    <input
    required
    name="email"
    type='email'
    onChange={changehandler}
    placeholder='Enter email address'
    value={formdata.email}
    className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'

     />
   </label>
   {/* create password or confirm password  */}
    <div className='flex justify-between'>
      <label  className='relative'>
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Create Password<sup className='text-pink-200'>*</sup></p>
    <input
    required
    name="password"
    type={showpassword ? ("text") : ("password")}
    onChange={changehandler}
    placeholder='Enter Password'
    value={formdata.password}
    className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'

     />
     <span 
     className='absolute right-3 top-[38px] cursor-pointer'
     onClick={() => setshowpassword((prev) =>!prev) }>
         {showpassword ? (<FiEyeOff fontSize={24} fill='#AFB2BF' />) : (<FiEye fontSize={24} fill='#AFB2BF' />)}
       </span>
   </label>

   <label className='relative'>
    <p className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>Confirm Password<sup className='text-pink-200'>*</sup></p>
    <input
    required
    name="confirmpassword"
    type={showpassword ? ("text") : ("password")}
    onChange={changehandler}
    placeholder='Confirm Password'
    value={formdata.confirmpassword}
     className='bg-richblack-800 rounded-[0.5rem] w-full text-richblack-5 p-[12px]'

     />
    <span 
    className='absolute right-3 top-[38px] cursor-pointer'
    onClick={() => setshowpassword((prev) =>!prev) }>
         {showpassword ? (<FiEyeOff fontSize={24} fill='#AFB2BF'  />) : (<FiEye fontSize={24} fill='#AFB2BF' />)}
       </span>
   </label>
    </div>
<button
className= 'w-full bg-yellow-50 rounded-[8px] font-medium mt-5 text-richblack-900 px-[12px] py-[8px]'
>Create Account</button>
   </form>
    </div>
  )
}
