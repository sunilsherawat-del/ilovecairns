
import Toplinks from "./Toplinks";
import './assets/base.css'
import { ToastContainer } from "react-toastify";
export const metadata = {
  title: "I LoveNT || Admin Login",
  description: "This is my awesome website",
  keywords: "login, react, nextjs, website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" >
         <link rel="shortcut icon" href="https://genieskipbins.com.au/assets/images/genieskip_logo2.png" type="image/x-icon"></link>
      <body>
        <Toplinks/>
        {children}
        <ToastContainer position="top-center" autoClose={1500} />
      </body>
    </html>
  );
}
