"use client"; 
import TopLinks from '../../../Toplinks'
import AuthCheck from "../../../AuthCheck"; 
export default function EditbannerLayout ({children}){

    return(
        <html lang="en">
            <head>
            </head>
            <TopLinks/>
            <body>
                <AuthCheck/> 
                {children}
                 
            </body>
        </html>
    )
}