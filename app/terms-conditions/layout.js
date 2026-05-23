export const metadata = {
    title: "Terms & Conditions",
    description: "This is my awesome website",
    keywords: "login, react, nextjs, website",
};

export default function RootLayout({ children }) {

    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
