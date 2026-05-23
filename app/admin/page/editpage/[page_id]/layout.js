"use client"; 
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import TopLinks from '../../../Toplinks'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function EditPageLayout ({children}){
    const router = useRouter();
    useEffect(()=>{
        const token = sessionStorage.getItem("token");
        if(!token){
            router.push("/admin");
        }

    },[]);

    return(
        <html lang="en">
            <head>
            </head>
            <TopLinks/>
            <body>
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