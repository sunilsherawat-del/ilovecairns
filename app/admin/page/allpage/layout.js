"use client";
import AuthCheck from "../../AuthCheck"; 

export default function AllPageLayout({ children }) {
    

    return (
        <html lang="en">
            <head>
                {/* <TopLinks /> */}
            </head>
            <body >
                <AuthCheck/>  
                {children}
            </body>
        </html>
    )
}