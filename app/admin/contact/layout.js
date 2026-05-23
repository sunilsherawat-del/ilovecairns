import AuthCheck from "../AuthCheck";
export const metadata = {
  title: "I LoveNT || User",
  description: "This is my awesome website",
  keywords: "login, react, nextjs, website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthCheck />
        {children}
      </body>
    </html>
  );
}