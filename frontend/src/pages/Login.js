import React, { useContext, useState } from 'react'
import login from "../assest/signin.gif"
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import Summaryapi from '../common';
import { toast } from 'react-toastify';
import Context from '../context';

export default function Login() {
 

  const [showPassword,setShowPassword]=useState(false);
   const [data,setData]=useState({
    email:"",
    password:""
   })
 
  const navigate=useNavigate();

  const {fetchUserDetails,fetchUserAddToCart}=useContext(Context);

  

   const handleOnChange=(e)=>{
    const {name,value}=e.target

    setData((prev)=>{
        return{
            ...prev,
            [name]:value
        }
    })
}
  const handleOnSubmit=async(e)=>{
         e.preventDefault();

     const  dataResponse=await fetch(Summaryapi.signIn.url,{
      method:Summaryapi.signIn.method,
      credentials:"include",
      headers:{
       "Content-Type": "application/json"
      },
      body:JSON.stringify(data)
     });
  
     const dataApi=await dataResponse.json();
     
     if(dataApi.success){
      toast.success(dataApi.message)
       navigate("/")
      fetchUserDetails();
      fetchUserAddToCart();

     
     }if(dataApi.error){
      toast.error(dataApi.message);
     }

  }




  return (
    <>
    <saction id="login">
        <div  className='max-auto container p-4'>
            <div className='bg-white p-5 w-full max-w-sm mx-auto  '>
        <div className='w-20 h-20 max-auto  '>
            
           <img src={login}alt="login.icons"/>
            
             </div>

            <form className='pt-6 flex  flex-col gap-2' onSubmit={handleOnSubmit}>
               <div className='grid'>
                <label>Email:</label>
                <div className='bg-slate-100 p-2' >
                    <input  type='email' 
                     placeholder='enter email' 
                     className='w-full h-full outline-none bg-transparent'
                     name="email"
                     value={data.email}
                    
                     onChange={handleOnChange}
                     />
                </div>
            </div>

            <div  className='grid'>
                <label>password:</label>
                <div  className='bg-slate-100 flex p-2'>
                    <input  type={showPassword?"text":"password"}
                      placeholder='enter password'
                      name="password"
                      
                      value={data.password}
                      onChange={handleOnChange}
                       className='w-full h-full outline-none bg-transparent'
                       />
                    <div className='cursor-pointer text-xl' onClick={()=>setShowPassword((prev)=>!prev)}>
                        <span>
                          { 
                          showPassword?(<FaEyeSlash />): <FaEye/>

                          }

                           
                            </span>
                    </div>
                </div>
            </div>
                   <Link to={"/forgot-password"} className="block w-fit ml-auto hover:underline  hover:text-brand-orange">forgot password ?</Link>
            <button className='bg-brand-orange hover:bg-brand-orange-dark text-white px-6 py-2 w-full max-w-[115px] rounded-full hover:scale-110 transition-all mx-auto block mt-4'>Login</button>


            </form>
           
               <p className='mt-4'> Don't have account ? <Link to={"/sign-up"} className='text-brand-orange  hover:text-brand-orange  hover:underline'>Sign up </Link></p>
            </div>
        </div>
    </saction>
    </>
  )
}
