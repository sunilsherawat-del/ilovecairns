export async function generateMetadata() {
  try {
    const res = await fetch("https://api.ilovenorthernterritory.com.au/api/front/page-detail/12", {
      cache: "no-store",
    });

    const json = await res.json();

    return {
      title: json?.data?.meta_title || "I LoveNT",
      description: json?.data?.meta_description || "This is my awesome website",
      keywords: json?.data?.meta_keywords || "login, react, nextjs, website",
    };

  } catch (error) {
    return {
      title: "I LoveNT",
      description: "This is my awesome website",
    };
  }
}
export default function RootLayout({ children }) {
 
  return (
    <>
      {children}
    </>
  );
}
