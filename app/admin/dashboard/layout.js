import Toplinks from "../Toplinks";
import AuthCheck from "../AuthCheck";

export const metadata = {
  title: "I LoveNT || Dashboard",
  description: "This is my awesome website",
  keywords: "login, react, nextjs, website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.css"
          rel="stylesheet"
        />
      </head>

      <body>
        <Toplinks />
        <AuthCheck />
        {children}
      </body>
    </html>
  );
}