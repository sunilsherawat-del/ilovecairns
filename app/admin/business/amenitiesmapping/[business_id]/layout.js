"use client"; 
// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
import TopLinks from '../../../Toplinks'
import AuthCheck from "../../../AuthCheck"; 
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function AddBlogLayout ({children}){
  
    return(
        <html lang="en">
            <head>
            </head>
           
            <body >
                 <AuthCheck/>
                 <TopLinks/>
                {children}
                  <ToastContainer 
                     position="top-right" 
                     autoClose={3000} 
                     hideProgressBar={false} 
                     newestOnTop={false} 
                     closeOnClick
                     rtl={false} 
                     pauseOnFocusLoss 
                     draggable 
                     pauseOnHover 
                 />
            </body>
        </html>
    )
}