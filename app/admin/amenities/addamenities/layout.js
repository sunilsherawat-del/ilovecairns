import TopLinks from '../../Toplinks'
import AuthCheck from "../../Toplinks"; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export const metadata = {
  title: "I LoveNT || All Amenities",
};
export default function AddCategoryLayout ({children}){
  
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