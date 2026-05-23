"use client";
import AuthCheck from "../../AuthCheck"; 
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
export default function AllBannerLayout({ children }) {
    

    return (
        <html lang="en">
            <head>
                {/* <TopLinks /> */}
            </head>
            <body >
                <AuthCheck/>  
                {children}
                <ToastContainer position="top-center" autoClose={3000} />
            </body>
        </html>
    )
}