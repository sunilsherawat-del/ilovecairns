"use client"; 
import TopLinks from '../../../../Toplinks'
import AuthCheck from "../../../../AuthCheck"; 
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
export default function EditbannerLayout ({children}){

    return(
        <html lang="en">
            <head>
            </head>
            <TopLinks/>
            <body>
                <AuthCheck/> 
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