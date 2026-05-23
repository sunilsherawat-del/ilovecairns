import ClientWrapper from "./ClientWrapper";

export async function generateMetadata() {
  try {
    const res = await fetch(
      "https://api.ilovenorthernterritory.com.au/api/front/page-detail/1",
      {
        cache: "no-store",
      }
    );

    const json = await res.json();

    return {
      title: json?.data?.meta_title || "I LoveNT",
      description:
        json?.data?.meta_description || "This is my awesome website",
      keywords:
        json?.data?.meta_keywords || "login, react, nextjs, website",
      robots: {
        index: false,
        follow: false,
      },
    };
  } catch (error) {
    return {
      title: "I LoveNT",
      description: "This is my awesome website",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100..700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body suppressHydrationWarning={true}>
          <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}