"use client";
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import useAxiosInstances from '@/config/axios.config';
function Page() {
   const { axios } = useAxiosInstances();
  const [username,setUserName] =useState("");
  const [password,setPassword] =useState("");
  const route = useRouter()

  const handlesunbmit = async(e)=>{
    e.preventDefault();
    try {
      const response = await axios.post("admin/login",{
        username,
        password 
      });
      //Token store ===========>
        sessionStorage.setItem("token",response.data.token);
        toast.success(response.data.message);
        setTimeout(()=>{
            route.push('admin/dashboard')
        },2000)
    } catch (error) {
       if (error.response) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Server Error");
    }
    }
  } 

  return (
    <div className="main-container">
      <div className="glass-card">
        <h2 className="title">Sign In</h2>

        <form onSubmit={handlesunbmit}>
          <div className="input-box">
            <input type="text"
            value={username}
            onChange={(e)=>setUserName(e.target.value)} required />
            <label>Username</label>
          </div>

          <div className="input-box">
            <input type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)} required />
            <label>Password</label>
          </div>

          <button className="login-btn">Login</button>

          <p className="extra-text">
            Don't have an account? <span>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Page;

