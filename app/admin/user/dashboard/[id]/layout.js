import Toplinks from "../../../Toplinks";
import AuthCheck from "../../../AuthCheck";
// import Main from '../Main' 
export const metadata = {
  title: "I LoveNT || User Dashboard",
  description: "This is my awesome website",
  keywords: "login, react, nextjs, website",
};


export default function RootLayout({ children }) {

  return (
    <html lang="en" >
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css"
          rel="stylesheet"
        />
      </head>
      <Toplinks />
      <body>
        {/* <Main/> */}
        <AuthCheck />

        {children}
      </body>
    </html>
  );
}
