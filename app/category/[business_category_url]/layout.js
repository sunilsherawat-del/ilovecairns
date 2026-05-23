export async function generateMetadata({ params }) {
  const { business_category_url } = await params;

  const res = await fetch(
    `https://api.ilovenorthernterritory.com.au/api/front/category/${business_category_url}`
  );

  const data = await res.json();

  return {
    title: data.data?.business_category_name || "Business Category Page",
    description: data.data?.business_category_name || "Business Category page",
  };
}
export default function RootLayout({ children }) {

    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    );
}
