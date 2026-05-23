export const metadata = {
    title: "Faq",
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
